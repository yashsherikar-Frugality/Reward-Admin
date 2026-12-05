/*
 * Shared value checks for the CSV loaders (load_cards_csv.js, load_backup_tables.js).
 * A value is parsed to the PM column type (js/schema_catalog.js), matched to the PM dropdown list
 * (catalog_lists) and checked against the Data Capture Spec V3 ranges. A value that does not fit
 * becomes NULL and is passed to reject(), so nothing is silently kept or guessed.
 */
const MOJI = [['Ã¢â€šÂ¹', '₹'], ['â‚¹', '₹'], ['â€”', '—'], ['â€“', '–'], ['â€™', '’'], ['â‚¬', '€'], ['Ã©', 'é']];
const fixMoji = s => typeof s === 'string' ? MOJI.reduce((t, [a, b]) => t.split(a).join(b), s) : s;
const fz = s => fixMoji(String(s == null ? '' : s)).toLowerCase().replace(/[^a-z0-9.]/g, '');
const asNum = s => { const t = String(s == null ? '' : s).replace(/[,%\s₹]/g, ''); return t !== '' && !isNaN(Number(t)) ? Number(t) : null; };
const blank = v => v == null || /^(|null|nan|n\/a|na|-|—|tbc)$/i.test(String(v).trim());
// obvious synonyms of a PM dropdown value (anything else is reported, not guessed)
const PERIOD = { yearly: 'Annual', onetime: 'One-time', calendaryear12months: 'Annual', previouscalendarmonth: 'Monthly',
  calendarquarter3months: 'Quarterly', precedingcalendarquarter: 'Quarterly', previouscalendarquarter: 'Quarterly', previouscalendarquarter3months: 'Quarterly', precedingquarter: 'Quarterly' };
const STATUS = { functional: 'Active' };
const CHANNEL = { issuertravelportal: 'Website Portal', partnerwebsite: 'Third-party Partner', cobrandapp: 'Mobile App' };
const ALIAS = { card_status: STATUS, status: STATUS, network: { amex: 'American Express' }, fee_joining_type: { free: 'Zero', ltf: 'Zero', paid: 'Fixed' },
  fee_waiver_period: { ...PERIOD, membershipyear: 'Annual' }, frequency: PERIOD, spend_lookback_period: PERIOD,
  fee_type: { joiningfee: 'Joining', annualfee: 'Annual', annualrenewalfee: 'Annual', renewalfee: 'Renewal', cashadvancefee: 'Cash Advance',
    latepaymentfee: 'Late Payment', overlimitfee: 'Overlimit', addonfee: 'Add-on' },
  lounge_type: { airport: 'Airport Lounge', railway: 'Railway Lounge' }, access_type: { primarycardholder: 'Cardholder only', primarycardmember: 'Cardholder only' },
  domestic_international: { domesticinternational: 'Both', domesicinternational: 'Both' }, booking_channel: CHANNEL, category: { movies: 'Entertainment', onlineshopping: 'Shopping' } };

// Spec V3 ranges: amounts >= 0, percentages 0-100, MCC exactly 4 digits, credit score 0-900
function range(col, n) {
  if (col === 'mcc') return n >= 0 && n <= 9999 ? null : 'MCC must be 4 digits';
  if (col === 'credit_score') return n >= 0 && n <= 900 ? null : 'credit score must be 0-900';
  if (/(_pct|percent)/.test(col)) return n >= 0 && n <= 100 ? null : 'percent must be 0-100';
  return n >= 0 ? null : 'must be >= 0';
}

// coerces rec in place; columns not present in rec are left alone
function coerce(rec, CAT, lists, reject, id) {
  for (const [col, d] of Object.entries(CAT)) {
    let v = rec[col];
    if (v === undefined || col === 'card_id') continue;
    if (typeof v === 'string') v = v.trim();
    const t = d.type;
    if (blank(v) && !(t.startsWith('varchar') || t === 'text')) { rec[col] = null; continue; }
    if (col === 'salary' && /no minimum/i.test(String(v))) { rec[col] = 0; continue; }
    if (/^(numeric|integer)/.test(t)) {
      const n = typeof v === 'number' ? v : asNum(v);
      const bad = n === null || (t === 'integer' && !Number.isInteger(n)) ? 'not ' + t : range(col, n);
      if (bad) { reject(id, col, v, bad); rec[col] = null; } else rec[col] = n;
    } else if (t === 'boolean') {
      const s = String(v).toLowerCase();
      rec[col] = /^(true|yes|1)\b|^y$/.test(s) ? true : /^(false|no|0)\b|^n$/.test(s) ? false : (reject(id, col, v, 'not boolean'), null);
    } else if (t === 'date') {
      const m = String(v).match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/) || String(v).match(/^(\d{4})-(\d{2})-(\d{2})/);
      if (!m) { reject(id, col, v, 'not a date'); rec[col] = null; }
      else rec[col] = m[1].length === 4 ? `${m[1]}-${m[2]}-${m[3]}` : `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
    } else if (t.startsWith('timestamptz') || t === 'uuid' || t === 'jsonb') { rec[col] = blank(v) ? null : v;
    } else {   // text
      if (blank(v)) { rec[col] = String(v) === '' || lists[col] ? null : v; continue; }
      if (lists[col]) {
        const al = (ALIAS[col] || {})[fz(v)], hit = lists[col].find(i => fz(i) === fz(al || v));
        if (hit) rec[col] = hit; else { reject(id, col, v, 'not in dropdown list'); rec[col] = null; }
      } else {
        const len = (t.match(/varchar\((\d+)\)/) || [])[1];
        if (len && String(v).length > +len) { reject(id, col, String(v).slice(0, 60), 'longer than ' + len); rec[col] = null; }
        else if (/(link|url)$/.test(col) && !/^https?:\/\//i.test(v)) { reject(id, col, v, 'not a URL'); rec[col] = null; }
        else rec[col] = v;
      }
    }
  }
  // min <= max pairs (spec: age_min <= age_max, effective_from <= effective_to)
  for (const [a, b] of [['age_min', 'age_max'], ['grace_period_min_days', 'grace_period_max_days'], ['min_transaction_amount', 'max_transaction_amount'],
                        ['min_fuel_txn_amount', 'max_fuel_txn_amount'], ['start_date', 'end_date']])
    if (rec[a] != null && rec[b] != null && rec[a] > rec[b]) { reject(id, a + '/' + b, rec[a] + ' > ' + rec[b], 'min greater than max'); rec[a] = rec[b] = null; }
  return rec;
}

module.exports = { coerce, fixMoji, fz, asNum, blank };

if (require.main === module) {   // self-check: node scripts/coerce.js
  const assert = require('assert'), rej = [];
  const CAT = { fee: { type: 'numeric(12,2)' }, discount_percent: { type: 'numeric(5,2)' }, mcc: { type: 'integer' }, network: { type: 'varchar(255)' },
    card_web_link: { type: 'varchar(500)' }, start_date: { type: 'date' }, end_date: { type: 'date' }, ok: { type: 'boolean' } };
  const r = coerce({ fee: '₹1,000', discount_percent: '150', mcc: '12345', network: 'amex', card_web_link: 'www.x.com', start_date: '2026-05-01', end_date: '01-04-2026', ok: 'No (automatic)' },
    CAT, { network: ['American Express', 'Visa'] }, (...a) => rej.push(a), 'X');
  assert.deepStrictEqual(r, { fee: 1000, discount_percent: null, mcc: null, network: 'American Express', card_web_link: null, start_date: null, end_date: null, ok: false });
  assert.strictEqual(rej.length, 4);
  assert.strictEqual(coerce({ fee: '-5' }, CAT, {}, () => {}, 'X').fee, null);
  console.log('coerce ok');
}
