/*
 * Reloads the old Supabase CSV export (allsupabasetablesincsvformat/<table>_rows.csv) into the PM catalog tables.
 *   node scripts/load_backup_tables.js <export folder> <card id map.csv> [table ...]            dry run: report only
 *   node scripts/load_backup_tables.js <export folder> <card id map.csv> [table ...] --apply    replace those tables (one transaction)
 * Old card IDs are translated with the map (old_card_id,new_card_id); rows whose card has no new ID are dropped and reported.
 * Column names go through js/schema_catalog.js "from", values through scripts/coerce.js (type, dropdown list, Spec V3 ranges).
 * Rejected values become NULL and are written to <export folder>/load_rejects.csv.
 */
const fs = require('fs'), path = require('path'), { Client } = require('pg'), X = require('xlsx');
const { coerce } = require('./coerce');
fs.readFileSync('.env', 'utf8').split(/\r?\n/).forEach(l => { const m = l.match(/^(\w+)=(.*)$/); if (m) process.env[m[1]] = m[2]; });
global.window = {}; require(path.join(process.cwd(), 'js/schema_catalog.js'));
const CATALOG = window.SCHEMA_CATALOG.tables;
const args = process.argv.slice(2).filter(a => a !== '--apply'), APPLY = process.argv.includes('--apply');
const [DIR, MAP, ...only] = args;
const readCsv = f => X.utils.sheet_to_json(X.read(fs.readFileSync(f, 'utf8').replace(/^﻿/, ''), { type: 'string', raw: true }).Sheets.Sheet1, { defval: '', raw: true });
const cardMap = new Map(readCsv(MAP).filter(r => r.new_card_id).map(r => [r.old_card_id, r.new_card_id]));
const tables = (only.length ? only : Object.keys(CATALOG)).filter(t => t !== 'cards' && fs.existsSync(path.join(DIR, t + '_rows.csv')));

(async () => {
  const c = new Client({ host: process.env.PGPOOL || 'aws-0-ap-northeast-2.pooler.supabase.com', port: 5432, user: 'postgres.kuetejqcmlwfspigbjef', ssl: { rejectUnauthorized: false } });
  await c.connect();
  const live = new Set((await c.query('select card_id from cards')).rows.map(r => r.card_id));
  const lists = {};
  (await c.query('select table_name, column_name, value from catalog_lists order by sort')).rows
    .forEach(r => ((lists[r.table_name] = lists[r.table_name] || {})[r.column_name] = lists[r.table_name][r.column_name] || []).push(r.value));
  const rejects = [], load = {};
  for (const t of tables) {
    const CAT = CATALOG[t].columns, out = [];
    const reject = (id, col, val, why) => rejects.push({ table: t, card_id: id, column: col, value: val, reason: why });
    for (const src of readCsv(path.join(DIR, t + '_rows.csv'))) {
      const id = cardMap.get(String(src.card_id).trim());
      if (!id || !live.has(id)) { reject(src.card_id, 'card_id', src.card_id, 'no matching card in live cards; row dropped'); continue; }
      const rec = {};
      for (const [name, d] of Object.entries(CAT)) if (src[d.from] !== undefined && !/^(created_at|updated_at|imported_at)$/.test(name)) rec[name] = src[d.from];
      rec.card_id = id;
      out.push(coerce(rec, CAT, lists[t] || {}, reject, id));
    }
    load[t] = out;
  }
  const sum = {}; rejects.forEach(r => { const k = r.table + ' ' + r.column + ': ' + r.reason; sum[k] = (sum[k] || 0) + 1; });
  console.log(tables.map(t => `${t}: ${load[t].length} rows`).join('\n'));
  console.log('\nrejected values', rejects.length); console.log(Object.entries(sum).sort((a, b) => b[1] - a[1]).map(([k, n]) => n + 'x ' + k).join('\n'));
  const esc = v => /[",\n]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v);
  fs.writeFileSync(path.join(DIR, 'load_rejects.csv'), 'table,card_id,column,value,reason\n' + rejects.map(r => [r.table, r.card_id, r.column, r.value, r.reason].map(esc).join(',')).join('\n'));
  if (!APPLY) { await c.end(); return; }

  await c.query('begin');
  try {
    // children before parents on delete (mcc_rules -> offers), parents first on insert
    for (const t of [...tables].reverse()) await c.query(`delete from ${t}`);
    for (const t of tables) {
      if (!load[t].length) continue;
      const ks = [...new Set(load[t].flatMap(r => Object.keys(r)))];
      await c.query(`insert into ${t} (${ks.join(',')}) select ${ks.join(',')} from jsonb_populate_recordset(null::${t}, $1::jsonb)`, [JSON.stringify(load[t])]);
    }
    await c.query('commit'); console.log('\nAPPLIED');
  } catch (e) { await c.query('rollback'); console.error('\nROLLED BACK', e.message); process.exitCode = 1; }
  await c.end();
})();
