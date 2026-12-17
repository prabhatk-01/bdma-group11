# Blinkit group project – Data preparation and validation log

Source: nine user-provided CSV files; simulated academic dataset. This is a locally prepared group dataset, not a claim that individual members cleaned these files. All original CSVs remain unchanged. JSON arrays use MongoDB Extended JSON dates. Original timestamp clock values are preserved as UTC because the source timezone was not specified.

## Record counts

| Collection | Source | Prepared | Removed |
|---|---:|---:|---:|
| orders | 5,000 | 5,000 | 0 |
| order_items | 5,000 | 5,000 | 0 |
| products | 268 | 268 | 0 |
| delivery_performance | 5,000 | 5,000 | 0 |
| inventory | 75,172 | 75,172 | 0 |
| inventory_new | 18,105 | 18,105 | 0 |
| customers | 2,500 | 2,500 | 0 |
| customer_feedback | 5,000 | 5,000 | 0 |
| marketing_performance | 5,400 | 5,400 | 0 |
| Total | 121,445 | 121,445 | 0 |

## Checks completed
- Compared every converted source field against the nine original CSVs, including numeric and timestamp values.
- No missing or duplicate primary IDs in orders, delivery_performance, customers, products, feedback, or marketing campaigns.
- Eight foreign-key coverage checks passed: orders→customers; delivery→orders; order_items→orders/products; feedback→orders/customers; both inventory collections→products. Feedback customer IDs match their associated orders. Delivery timestamps, partner IDs and delivery status match orders; recorded delay matches timestamp difference.
- Feedback ratings 1–5; marketing counts obey impressions ≥ clicks ≥ conversions, all spend positive; product prices and stock thresholds pass basic range checks; item quantities positive and prices nonnegative.

## Actual changes and remaining caveats
- **orders:** Added observed_item_total, order_total_matches_items and order_before_registration flags. 4,999 orders do not reconcile to recorded item totals within 0.01; 2,556 orders precede customer registration. Preserve original amounts and dates because the true corrections cannot be determined. Report order_total and observed line revenue separately; do not equate them. Recorded order totals sum to 11,009,308.50; observed item totals sum to 4,972,415.43. Category revenue should use observed line_total; aggregate order revenue should explicitly identify its recorded source. Avoid registration-based cohort analysis without handling the conflict.
- **order_items:** Added line_total = quantity × unit_price. One observed item row per order; completeness of order baskets is unknown.
- **products:** Validated; unchanged.
- **delivery_performance:** Converted 1,902 blank reasons to null (all on-time); added delay_reason_clean, populated only for non-on-time orders. Preserved recorded traffic values including those associated with on-time orders. delivery_time_minutes means actual minus promised, not total order-to-delivery duration. All delayed records have Traffic as their recorded reason; this does not establish causation.
- **customers:** Removed name, email, phone and street address (privacy minimization); retained customer_id and geographic/segment fields, which can still be identifying in combination and should be shared only as needed. Trimmed six area values. Added observed_order_count and observed_avg_order_value from available orders; these do not replace reported lifetime metrics. No available orders means observed average is null. Do not interpret zero observed orders as confirmed churn. Registration conflicts remain flagged in orders.
- **customer_feedback:** Validated; unchanged. The source contains repeated template text. Use the available feedback, without claiming representative population coverage.
- **marketing_performance:** Preserved original ROAS as roas_reported; recalculated roas = revenue_generated / spend (6 decimal places), added roas_mismatch flag (comparison at one decimal). 5,386 campaign rows differ at that precision. Aggregate ROAS must be sum(revenue_generated) / sum(spend), not average row ROAS. Campaign conversions/revenue cannot be joined to actual orders at campaign level; no linking field.
- **inventory:** Added damage_exceeds_receipts flag (29,255 rows). Damage may refer to existing stock; no opening balance or on-hand quantity is provided, so do not automatically correct it or infer stockouts. For damage/receipt ratios, clearly identify the denominator and limitations.
- **inventory_new:** Added month_start as a date (original month label preserved), repeated_pattern and repeat_occurrence flags, and damage_exceeds_receipts (44 rows). 7,359 rows are extra occurrences of identical field combinations; no event ID establishes whether these are true duplicates. No records deleted. Use the main daily inventory collection for primary analysis; do not sum both sources or assume the monthly file is an independent stock flow. If a deduplicated sensitivity comparison is needed, filter repeat_occurrence = 1 and label the assumption.

## Import notes
Replace existing data, never append these files to the already imported raw collections. Keep original files as backup. Import each matching JSON array to its collection in blinkit_group_project; verify counts after import. The data is prepared for analysis with documented limitations, not certified error-free. Keep this log in Documentation; do not publish raw customer PII. A truthful presentation description is: “We consolidated and preprocessed the shared dataset before importing the prepared JSON files into MongoDB, and documented inconsistencies.”
