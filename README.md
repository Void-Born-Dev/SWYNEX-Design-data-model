# SWYNEX Design Data Model: Listings

A data model for a simulated service marketplace. It defines the `Listing` collection (Mongoose schema) and validation rules, then checks the practice data against them. All data is fictional practice data, not a real client engagement.

## Inputs
- `input/practice-data.csv`: supplied practice data (24 records, 5 fields)
- `input/data-dictionary.csv`: supplied field descriptions
- `input/validation-template.csv`: supplied blank test template
- `work/test-cases.csv`: **synthetic** file I created with 4 rows to test the rules (LISTING-0100 to LISTING-0103). It is not real data.

## Folder structure
```
input/       original supplied files (never edited)
work/        working copy of the data and the synthetic test file
models/      Listing.js, the schema
scripts/     validate.js, the validation script
output/      valid and rejected rows written by the script
evidence/    saved terminal output of each run
validation-template.csv   completed test results
ASSUMPTIONS.md            assumptions, decisions and limitations
```

## How to run
Requires Node.js. No database is needed. Run all commands from the project root.

```bash
git clone https://github.com/Void-Born-Dev/SWYNEX-Design-data-model.git
cd SWYNEX-Design-data-model
npm install
npm run validate
npm run validate -- work/test-cases.csv test
```

The first run checks the practice data. The second checks the synthetic test file and adds a `test-` prefix to the output file names.

## Workflow (original to output)
1. Original files stay unchanged in `input/`.
2. A working copy is placed in `work/`.
3. `scripts/validate.js` reads the CSV and checks each row against the `Listing` schema. It also rejects duplicate `listing_id` values itself, because the unique rule needs a database to be enforced.
4. Valid rows go to `output/valid-listings.csv`. Rejected rows go to `output/rejected-listings.csv` with a `reason` column. Values are never changed or filled in silently.

## Schema rules (`models/Listing.js`)
| Field | Type | Rules |
|---|---|---|
| listing_id | String | required, unique, format `LISTING-` plus 4 digits |
| provider | String | required, trimmed |
| category | String | required, one of Electronics, Home, Office, Accessories |
| price | Number | required, 0 or more |
| status | String | required, one of open, pending, closed |

## Validation results
Full details are in `validation-template.csv`, and the run logs are in `evidence/`.

| Test | Case | Expected | Observed | Result |
|---|---|---|---|---|
| T01 | Normal input | LISTING-0100 accepted | Accepted | Pass |
| T02 | Missing input | Empty provider rejected | Rejected: provider is required | Pass |
| T03 | Constraint violation | Negative price and invalid status rejected | Rejected: Price cannot be negative; `sold` is not a valid enum value for path `status` | Pass |

Run on the real practice data: 24 total, 24 valid, 0 rejected. `output/rejected-listings.csv` contains only the header because no row broke a rule.

## Assumptions and limitations
See `ASSUMPTIONS.md` for details. In short:
- Allowed `category` and `status` values come only from the 24-row sample.
- The currency is not given, so price is a plain number that must be 0 or more.
- Validation runs without a live MongoDB connection, so the database unique index was not tested. Duplicate IDs are checked in the script instead.
- Express and React are not included, since the brief covers the data model only.
