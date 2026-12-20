# Assumptions and Decisions

## 1. Inputs
- Supplied input: `practice-data.csv` (24 records, 5 fields), described by `data-dictionary.csv`.
- Test results are recorded in `validation-template.csv`.
- The original files are kept unchanged in `input/`. All processing uses the working copy in `work/`.
- All data is fictional practice data. No real people, companies or credentials are used.
- No extra synthetic data was needed for the schema. Any synthetic rows created later for validation tests will be labeled "synthetic" in the README.

## 2. Observations from the data
- Fields: `listing_id`, `provider`, `category`, `price`, `status`.
- Records: 24, with no empty cells in any column.
- `listing_id` values run from `LISTING-0001` to `LISTING-0024`, are unique, and all follow the pattern `LISTING-` plus 4 digits.
- Distinct `provider` values (3): Provider A (4 records), Provider B (10), Provider C (10).
- Distinct `category` values (4): Electronics (13 records), Home (7), Office (3), Accessories (1).
- Distinct `status` values (3), all lowercase: open (11 records), pending (9), closed (4).
- `price` values are all whole numbers. The lowest is 42 and the highest is 472. No zero, negative or non-numeric prices were found.
- The price 435 appears twice (LISTING-0004 and LISTING-0020), which shows that duplicate prices are normal.
- `provider`, `category`, `price` and `status` repeat across records, while `listing_id` never repeats.
- No invalid or missing values were found in the supplied file, so rejected rows will come from the validation test cases, not from the practice data itself.

## 3. Assumptions about the fields
- `listing_id` is an identifier, not a number. It is stored as text with the format `LISTING-` followed by exactly 4 digits, and it must be unique.
- `provider` is required, non-empty text. Surrounding spaces are trimmed.
- `category` is required and limited to the 4 observed values: Electronics, Home, Office, Accessories.
- `price` is a required number and cannot be negative. The data dictionary gives no currency or unit, so no currency is assumed and price is stored as a plain number.
- `status` is required and limited to the 3 observed values: open, pending, closed (lowercase).
- Duplicate values in `provider`, `category`, `price` and `status` are allowed.

## 4. Decisions
- **Collection:** one collection, `listings`, because the brief asks only for collections and validation rules for listings. Provider and category are fields, not separate collections, to match the supplied data and keep the design simple.
- **Schema tool:** Mongoose, so all rules (`required`, `unique`, `match`, `enum`, `min`, `trim`) are defined in one place.
- **Enums:** `status` and `category` use fixed lists because the data has few distinct values. `provider` is free text because new providers can appear.
- **Price:** the minimum is 0. No maximum is set because the data gives no upper limit.
- **Invalid rows:** a row that breaks a rule is rejected and written to `output/rejected-listings.csv` with the reason. It is never silently corrected.
- **Missing values:** empty values are never replaced with defaults or guesses.
- **Valid rows:** written unchanged to `output/valid-listings.csv`.
- **Module system:** ES modules (`import` / `export`).

## 5. Limitations
- Only 24 records were used, so the rules reflect a small sample.
- The allowed `category` values come only from the sample. Accessories appears only once, and other real categories may exist that are not covered.
- The allowed `status` values (open, pending, closed) come only from the sample and may not cover every real status.
- Currency and price limits are unknown, so only "not negative" is enforced.
- Validation runs against the schema without a live MongoDB connection, so database behavior such as the unique index is not tested.
- No Express API or React interface is included, since the brief covers the data model only.