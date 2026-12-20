import fs from 'fs';
import { parse } from 'csv-parse/sync';
import { Listing } from '../models/Listing.js';


const inputPath = process.argv[2] || 'work/practice-data.csv';
const label = process.argv[3] ? `${process.argv[3]}-` : '';
const FIELDS = ['listing_id', 'provider', 'category', 'price', 'status'];


const text = fs.readFileSync(inputPath, 'utf8');
const rows = parse(text, {
  columns: true,
  skip_empty_lines: true,
  relax_column_count: true, 
  bom: true,
});


const valid = [];
const rejected = [];
const seenIds = new Set(); 

for (const [i, row] of rows.entries()) {
  const reasons = [];

  try {
    await new Listing(row).validate(); // no database needed
  } catch (err) {
    if (err.errors) {
      reasons.push(...Object.values(err.errors).map((e) => e.message));
    } else {
      reasons.push(err.message);
    }
  }

  if (row.listing_id) {
    if (seenIds.has(row.listing_id)) reasons.push('duplicate listing_id');
    seenIds.add(row.listing_id);
  }

  if (reasons.length === 0) {
    valid.push(row);
  } else {
    rejected.push({ row_number: i + 2, ...row, reason: reasons.join('; ') }); // +2 = header line + 1-based
  }
}

const esc = (v) => {
  const s = String(v ?? '');
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const toCsv = (header, list) =>
  [header.join(','), ...list.map((r) => header.map((h) => esc(r[h])).join(','))].join('\n') + '\n';

fs.mkdirSync('output', { recursive: true });
fs.writeFileSync(`output/${label}valid-listings.csv`, toCsv(FIELDS, valid));
fs.writeFileSync(
  `output/${label}rejected-listings.csv`,
  toCsv(['row_number', ...FIELDS, 'reason'], rejected)
);


console.log(`Input file: ${inputPath}`);
console.log(`Total: ${rows.length}, Valid: ${valid.length}, Rejected: ${rejected.length}`);
rejected.forEach((r) => console.log(`REJECTED row ${r.row_number} (${r.listing_id || 'no id'}): ${r.reason}`));