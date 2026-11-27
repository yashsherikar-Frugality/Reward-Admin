/*
 * Adds the dropdown values that exist in real card data but not in the PM list, so the data loads whole.
 * Reads the rejects report written by load_cards_csv.js, and for every rejected value of a column that has a
 * dropdown list (cards): extends the CHECK constraint, catalog_lists and js/schema_catalog.js.
 *   node scripts/extend_cards_lists.js <file.csv.rejects.csv>            dry run
 *   node scripts/extend_cards_lists.js <file.csv.rejects.csv> --apply
 * Values are added exactly as written in the data (trimmed). Not for numeric/date columns.
 */
const fs = require('fs'), { Client } = require('pg'), X = require('xlsx');
fs.readFileSync('.env', 'utf8').split(/\r?\n/).forEach(l => { const m = l.match(/^(\w+)=(.*)$/); if (m) process.env[m[1]] = m[2]; });
const APPLY = process.argv.includes('--apply');
const rej = X.utils.sheet_to_json(X.read(fs.readFileSync(process.argv[2], 'utf8'), { type: 'string', raw: true }).Sheets.Sheet1, { defval: '' });
const q = s => String(s).replace(/'/g, "''");

(async () => {
  const c = new Client({ host: process.env.PGPOOL || 'aws-0-ap-northeast-2.pooler.supabase.com', port: 5432, user: 'postgres.kuetejqcmlwfspigbjef', ssl: { rejectUnauthorized: false } });
  await c.connect();
  const lists = {};
  (await c.query("select column_name col, value, sort from catalog_lists where table_name='cards' order by sort")).rows.forEach(r => (lists[r.col] = lists[r.col] || []).push(r.value));
  const add = {};
  for (const r of rej) {
    const col = r.column, v = String(r.value).replace(/^"|"$/g, '').replace(/""/g, '"').trim();
    if (!lists[col] || r.reason !== 'not in dropdown list' || !v || /^(n\/?a|na|tbc|null)$/i.test(v)) continue;
    if (!lists[col].includes(v)) (add[col] = add[col] || new Set()).add(v);
  }
  for (const [col, s] of Object.entries(add)) console.log(col, '+', [...s].join(' | '));
  if (!APPLY) return c.end();

  await c.query('begin');
  try {
    for (const [col, s] of Object.entries(add)) {
      const all = [...lists[col], ...s];
      const con = (await c.query("select conname from pg_constraint where conrelid='cards'::regclass and contype='c' and conname = $1", ['chk_cards_' + col])).rows;
      for (const k of con) await c.query(`alter table cards drop constraint ${k.conname}`);
      await c.query(`alter table cards add constraint chk_cards_${col} check (${col} is null or ${col} = any(array[${all.map(v => `'${q(v)}'`).join(',')}]))`);
      let n = lists[col].length;
      for (const v of s) await c.query("insert into catalog_lists values ('cards',$1,$2,$3)", [col, v, n++]);
    }
    await c.query('commit');
  } catch (e) { await c.query('rollback'); console.error('ROLLED BACK', e.message); process.exitCode = 1; await c.end(); return; }
  await c.end();

  // app dropdowns
  const f = 'js/schema_catalog.js', src = fs.readFileSync(f, 'utf8');
  const j = JSON.parse(src.slice(src.indexOf('=') + 1).replace(/;\s*$/, ''));
  for (const [col, s] of Object.entries(add)) { const l = j.lists.find(x => x.t === 'cards' && x.col === col); if (l) l.items.push(...s); }
  fs.writeFileSync(f, src.slice(0, src.indexOf('=') + 1) + ' ' + JSON.stringify(j, null, 1) + ';\n');
  console.log('APPLIED');
})();
