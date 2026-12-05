/*
 * Loads a local merchants CSV (header = local_merchants column names, empty field = NULL) into public.local_merchants.
 *   node scripts/load_local_merchants.js <file.csv>
 * Upsert on place_id in 5,000-row batches, one transaction. Re-running updates rows and bumps updated_at.
 */
const fs = require('fs'), { Client } = require('pg'), { parse } = require('fast-csv');
fs.readFileSync('.env', 'utf8').split(/\r?\n/).forEach(l => { const m = l.match(/^(\w+)=(.*)$/); if (m) process.env[m[1]] = m[2]; });
const COLS = ['place_id', 'name', 'category', 'area', 'address', 'pincode', 'city', 'latitude', 'longitude', 'phone', 'website', 'rating', 'review_count',
  'open_hours', 'thumbnail_url', 'accepts_credit_card', 'accepts_debit_card', 'accepts_upi', 'accepts_nfc', 'cash_only'];

(async () => {
  const rows = [];
  await new Promise((ok, bad) => fs.createReadStream(process.argv[2]).pipe(parse({ headers: true }))
    .on('headers', h => { const miss = COLS.filter(c => !h.includes(c)); if (miss.length) bad(new Error('missing columns: ' + miss)); })
    .on('data', r => rows.push(Object.fromEntries(COLS.map(c => [c, r[c] === '' ? null : r[c]]))))
    .on('error', bad).on('end', ok));
  console.log('csv rows', rows.length);
  const c = new Client({ host: process.env.PGPOOL || 'aws-0-ap-northeast-2.pooler.supabase.com', port: 5432, user: 'postgres.kuetejqcmlwfspigbjef', ssl: { rejectUnauthorized: false } });
  await c.connect();
  await c.query('begin');
  try {
    for (let i = 0; i < rows.length; i += 5000) {
      await c.query(`insert into local_merchants (${COLS}) select ${COLS} from jsonb_populate_recordset(null::local_merchants, $1::jsonb)
        on conflict (place_id) do update set ${COLS.slice(1).map(k => k + '=excluded.' + k)}, updated_at = now()`, [JSON.stringify(rows.slice(i, i + 5000))]);
    }
    await c.query('commit');
    console.log('APPLIED', (await c.query('select count(*) n from local_merchants')).rows[0].n, 'rows in table');
  } catch (e) { await c.query('rollback'); console.error('ROLLED BACK', e.message); process.exitCode = 1; }
  await c.end();
})();
