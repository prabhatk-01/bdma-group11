# Group 11 analysis guide

The operations manager needs to decide when to review delivery capacity. The shared analysis covers all 5,000 orders. Each JSON file starts from orders and produces the columns of its matching CSV. Screenshot 01 shows the database and 22 shows the final dashboard.

| Query and reference data | Screenshot IDs for query, view and chart | Chart settings and interpretation |
|---|---|---|
| [01 Demand and delivery](../MongoDB_Queries/01_Monthly_Demand_vs_Delivery.json) · [CSV](Results/01_Monthly_Demand_vs_Delivery.csv) | 02, 11, 12 | Sort month ascending. Plot total_orders as columns and delay_rate on the right axis in percent. August 2023 led demand with 285 orders. |
| [02 Delivery and satisfaction](../MongoDB_Queries/02_Delivery_vs_Customer_Satisfaction.json) · [CSV](Results/02_Delivery_vs_Customer_Satisfaction.csv) | 03, 13, 14 | Compare average_rating by delivery_status. On-time and significantly delayed orders both averaged 3.33. Slightly delayed orders averaged 3.39. |
| [03 Demand and inventory](../MongoDB_Queries/03_Demand_vs_Inventory.json) · [CSV](Results/03_Demand_vs_Inventory.csv) | 04, 15, 16 | Group stock_received and units_sold by month. May 2023 had 7,752 receipts and 560 recorded units sold. Opening balances and basket completeness are unknown. The difference cannot measure excess stock. |
| [04 Marketing and demand](../MongoDB_Queries/04_Marketing_vs_Demand.json) · [CSV](Results/04_Marketing_vs_Demand.csv) | 05, 17, 18 | Compare marketing_spend in INR with total_orders on a second axis. April to May 2023 spend rose 3.5% while orders rose 16.0%. Month alone cannot establish campaign attribution. |
| [05 Integrated analysis](../MongoDB_Queries/05_Integrated_Business_Analysis.json) · [CSV](Results/05_Integrated_Business_Analysis.csv) | 06, 19, 20, 21 | Plot delay_rate and average_rating on separate scales by month. Display all fields in the table. November 2023 had 97 delays in 265 orders. Review dispatch and feedback together. |

## How the joins protect the counts

- Match orders to delivery_performance by order_id. Count a delivery only when one record matches and the status is recognised. Both delayed statuses count as late. Divide late deliveries by matched orders and multiply by 100.
- Match customer_feedback on order_id and check customer_id before averaging ratings within each order. Each of the 5,000 orders has one rating in the prepared data. Average rated orders only.
- Sum order_items.quantity inside each order before grouping by UTC order month. This avoids multiplying delivery counts by item lines. The daily inventory and marketing summaries each contribute at most one row per month. Missing receipts are unknown. Q03 excludes months without inventory records.
- The catalogue links to items and both inventory files through product_id. Profiles link to orders through customer_id. The shared calculations use six collections directly. Products and customers support individual analysis and validation. Keep inventory_new separate to avoid counting the same receipts twice.

## Dashboard checks

Screenshots 07–10 show order count, delay rate, rating and return on advertising spend. Count 5,000 orders, calculate 100 × 1,530 / 5,000, and average the 5,000 ratings. Divide total campaign revenue (INR 32,193,407.37) by total spend (INR 16,319,838.24). Do not average monthly ratios. Use the full unrounded values before rounding to two decimals.

The monthly CSVs have 21 rows each. Q02 has three rows. The chart in screenshot 16 covers fewer months than the reference data and shows 6,029 receipts for July 2023 versus 7,702 in the full file. Check July coverage before using that chart for procurement. Do not treat an absent month as zero.

## Decision to test

Sales and Marketing should share upcoming promotion dates with Inventory. Check usable stock before the campaign. Operations can test earlier dispatch in one high-delay window for four weeks and compare with a similar unchanged window. CRM should track ratings and complaints. Expand only if the delay rate falls without a drop in ratings. This is a proposed test.
