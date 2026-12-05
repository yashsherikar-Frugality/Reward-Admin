/*
 * Loads a cards CSV (legacy export format) into the strict `cards` table.
 *   node scripts/load_cards_csv.js <file.csv>            dry run: report only
 *   node scripts/load_cards_csv.js <file.csv> --apply    insert (one transaction, upsert on card_id)
 * Legacy column names are mapped through js/schema_catalog.js, the PM lookups in
 * test/Cards_DB +Later changes.xlsx fill apr / salary / reward split / product type / grace days,
 * remaining values are parsed to the PM column type and matched to the PM dropdown lists.
 * A value that still does not fit becomes NULL and is listed in <csv>.rejects.csv (never silently kept).
 */
const fs = require('fs'), path = require('path'), { Client } = require('pg'), X = require('xlsx');
fs.readFileSync('.env', 'utf8').split(/\r?\n/).forEach(l => { const m = l.match(/^(\w+)=(.*)$/); if (m) process.env[m[1]] = m[2]; });
global.window = {}; require(path.join(process.cwd(), 'js/schema_catalog.js'));
const CAT = window.SCHEMA_CATALOG.tables.cards.columns;
const FILE = process.argv[2], APPLY = process.argv.includes('--apply');

const csv = X.read(fs.readFileSync(FILE, 'utf8').replace(/^﻿/, ''), { type: 'string', raw: true });
const rows = X.utils.sheet_to_json(csv.Sheets[csv.SheetNames[0]], { defval: '', raw: true })
  .map(r => Object.fromEntries(Object.entries(r).map(([k, v]) => [k.trim(), typeof v === 'string' ? v.trim() : v])));

// ---- PM lookups (same rules as scripts/clean_cards_pm.js)
const { coerce, fixMoji, fz, asNum } = require('./coerce');
const keys = s => { const n = asNum(s); return n === null ? [fz(s)] : ['#' + n, '~' + n.toFixed(2)]; };
const wb = X.readFile('test/Cards_DB +Later changes.xlsx');
const sheet = n => X.utils.sheet_to_json(wb.Sheets[n], { header: 1, defval: '' }).slice(1).filter(r => r.some(c => c !== ''));
const lookup = (rs, keyOf) => { const m = new Map(); for (const r of rs) for (const k of keyOf(r)) if (!m.has(k) || !k.startsWith('~')) m.set(k, r); return m; };
const find = (m, raw) => { for (const k of keys(raw)) if (m.has(k)) return m.get(k); return null; };
const L = {
  apr: lookup(sheet('apr'), r => keys(r[1])), sal: lookup(sheet('Salary'), r => keys(r[0])),
  rp: lookup(sheet('Card_Rp'), r => [fz(r[0])]), spp: lookup(sheet('card_spend_per_point'), r => keys(r[0])),
  pt: lookup(sheet('Product type').filter(r => r[3] !== '' && r[0] !== 'network'), r => [fz(r[0]) + '|' + fz(r[1]) + '|' + fz(r[2])]),
};
const billing = sheet('BillingDays').filter(r => r[0] !== 'Issuer').map(r => ({ k: fz(String(r[0]).replace(/\(.*?\)/g, '')), min: asNum(r[1]), max: asNum(r[2]) }));
const NET = { americanexpress: 'amex' };
(async () => {
  const c = new Client({ host: process.env.PGPOOL || 'aws-0-ap-northeast-2.pooler.supabase.com', port: 5432, user: 'postgres.kuetejqcmlwfspigbjef', ssl: { rejectUnauthorized: false } });
  await c.connect();
  const lists = {};
  (await c.query("select column_name, value as item from catalog_lists where table_name='cards' order by sort")).rows.forEach(r => (lists[r.column_name] = lists[r.column_name] || []).push(r.item));
  const rejects = [], out = [];
  const reject = (id, col, val, why) => rejects.push({ card_id: id, column: col, value: val, reason: why });

  for (const src of rows) {
    const id = String(src.card_id || '').trim(); if (!id) continue;
    const rec = {};
    // 1. legacy name -> PM column
    for (const [name, d] of Object.entries(CAT)) if (d.from && src[d.from] !== undefined) rec[name] = fixMoji(src[d.from]);
    // 2. PM lookups
    const apr = find(L.apr, src.apr); if (apr) rec.annual_percentage_rate_pct = String(apr[2]);
    const sal = find(L.sal, src.salary); if (sal) rec.salary = asNum(sal[1]) !== null ? asNum(sal[1]) : (/no minimum/i.test(sal[1]) ? 0 : null);
    const rp = L.rp.get(fz(src.card_rp_conversion));
    if (rp) Object.assign(rec, { rp_cashback_value: asNum(rp[1]), rp_mile_value: asNum(rp[2]), rp_mile_name: rp[3] || null, rp_program_value: asNum(rp[4]), rp_program_name: rp[5] || null });
    const sp = find(L.spp, src.card_spend_per_point);
    if (sp) Object.assign(rec, { spend_amount_per_reward_point: asNum(sp[1]), earn_points_domestic: asNum(sp[2]), earn_points_international: asNum(sp[3]), spend_mile_rate: asNum(sp[4]), spend_mile_name: sp[5] || null, spend_program_rate: asNum(sp[6]), spend_program_name: sp[7] || null });
    const nk = fz(src.network);
    const pt = L.pt.get((NET[nk] || nk) + '|' + fz(src.sub_network) + '|' + fz(src.product_type)); if (pt) rec.product_type = pt[3];
    const ik = fz(String(src.issuer).replace(/\(.*?\)/g, '')), b = billing.find(x => x.min !== null && ik.startsWith(x.k));
    if (b) { rec.grace_period_min_days = b.min; rec.grace_period_max_days = b.max; }

    // 3. type + list + spec range checks (scripts/coerce.js)
    rec.card_id = id;
    coerce(rec, CAT, lists, reject, id);
    out.push(rec);
  }

  const byCol = rejects.reduce((o, r) => (o[r.column] = (o[r.column] || 0) + 1, o), {});
  console.log('csv rows', rows.length, 'records', out.length, 'rejected values', rejects.length, JSON.stringify(byCol));
  const ex = {}; rejects.forEach(r => { const k = r.column + '=' + r.value; ex[k] = (ex[k] || 0) + 1; });
  console.log(Object.entries(ex).sort((a, b) => b[1] - a[1]).slice(0, 25).map(([k, n]) => n + 'x ' + k).join('\n'));
  fs.writeFileSync(FILE + '.rejects.csv', 'card_id,column,value,reason\n' + rejects.map(r => [r.card_id, r.column, JSON.stringify(r.value), r.reason].join(',')).join('\n'));
  if (!APPLY) { await c.end(); return; }

  await c.query('begin');
  try {
    // one statement (a row-by-row loop over the pooler takes ~20 min); created_at/updated_at fall back to now()
    const ks = [...new Set(out.flatMap(r => Object.keys(r)))].filter(k => !/^(created_at|updated_at)$/.test(k));
    const n = out.length;
    await c.query(`insert into cards (${ks.join(',')}) select ${ks.join(',')} from jsonb_populate_recordset(null::cards, $1::jsonb) on conflict (card_id) do update set ${ks.filter(k => k !== 'card_id').map(k => k + '=excluded.' + k).join(',')}`, [JSON.stringify(out)]);
    await c.query('commit'); console.log('APPLIED', n, 'cards');
  } catch (e) { await c.query('rollback'); console.error('ROLLED BACK', e.message); process.exitCode = 1; }
  await c.end();
})();
