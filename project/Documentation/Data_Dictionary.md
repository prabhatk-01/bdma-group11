# Prepared data dictionary

IDs are text keys. Dates retain source clock values as UTC. Money is in INR. A blank reason is allowed for an on-time delivery. Unobserved average order values are unknown, not zero. Missing IDs, nonpositive item quantities and ratings outside 1–5 fail validation.

## customer_feedback (5,000 records)

Field | Stored type | Missing or null | Meaning and unit
---|---|---:|---
`feedback_id` | text | 0 | Feedback id
`order_id` | text | 0 | Order id
`customer_id` | text | 0 | Customer id
`rating` | integer | 0 | Customer rating from 1 to 5
`feedback_text` | text | 0 | Feedback text
`feedback_category` | text | 0 | Feedback category
`sentiment` | text | 0 | Sentiment
`feedback_date` | date | 0 | Feedback date
## customers (2,500 records)

Field | Stored type | Missing or null | Meaning and unit
---|---|---:|---
`customer_id` | text | 0 | Customer id
`area` | text | 0 | Area
`pincode` | text | 0 | Postal code
`registration_date` | date | 0 | Registration date
`customer_segment` | text | 0 | Customer segment
`total_orders` | integer | 0 | Profile lifetime order count
`avg_order_value` | decimal | 0 | Profile average order value, INR
`observed_order_count` | integer | 0 | Orders in study period
`observed_avg_order_value` | decimal | 328 | Average recorded order total in study period, INR
## delivery_performance (5,000 records)

Field | Stored type | Missing or null | Meaning and unit
---|---|---:|---
`order_id` | text | 0 | Order id
`delivery_partner_id` | text | 0 | Delivery partner id
`promised_time` | date | 0 | Promised time
`actual_time` | date | 0 | Actual time
`delivery_time_minutes` | decimal | 0 | Actual arrival minus promised time in minutes, including early arrivals
`distance_km` | decimal | 0 | Distance km
`delivery_status` | text | 0 | On Time, Slightly Delayed or Significantly Delayed
`reasons_if_delayed` | text | 1902 | Reasons if delayed
`delay_reason_clean` | text | 3470 | Recorded reason for late deliveries only
## inventory (75,172 records)

Field | Stored type | Missing or null | Meaning and unit
---|---|---:|---
`product_id` | text | 0 | Product id
`date` | date | 0 | Record date
`stock_received` | integer | 0 | Units received
`damaged_stock` | integer | 0 | Units recorded damaged
`damage_exceeds_receipts` | boolean | 0 | Damage exceeds receipts
## inventory_new (18,105 records)

Field | Stored type | Missing or null | Meaning and unit
---|---|---:|---
`product_id` | text | 0 | Product id
`date` | text | 0 | Month label
`stock_received` | integer | 0 | Units received
`damaged_stock` | integer | 0 | Units recorded damaged
`month_start` | date | 0 | Month start
`repeated_pattern` | boolean | 0 | Repeated pattern
`repeat_occurrence` | integer | 0 | Occurrence number within identical rows
`damage_exceeds_receipts` | boolean | 0 | Damage exceeds receipts
## marketing_performance (5,400 records)

Field | Stored type | Missing or null | Meaning and unit
---|---|---:|---
`campaign_id` | text | 0 | Campaign id
`campaign_name` | text | 0 | Campaign name
`date` | date | 0 | Record date
`target_audience` | text | 0 | Target audience
`channel` | text | 0 | Channel
`impressions` | integer | 0 | Impressions
`clicks` | integer | 0 | Clicks
`conversions` | integer | 0 | Conversions
`spend` | decimal | 0 | Spend, INR
`revenue_generated` | decimal | 0 | Revenue generated, INR
`roas` | decimal | 0 | Campaign revenue divided by spend, times
`roas_reported` | decimal | 0 | Original return on ad spend, times
`roas_mismatch` | boolean | 0 | Reported ratio differs at one decimal
## order_items (5,000 records)

Field | Stored type | Missing or null | Meaning and unit
---|---|---:|---
`order_id` | text | 0 | Order id
`product_id` | text | 0 | Product id
`quantity` | integer | 0 | Units on recorded item line
`unit_price` | decimal | 0 | Unit price, INR
`line_total` | decimal | 0 | Quantity × unit price, INR
## orders (5,000 records)

Field | Stored type | Missing or null | Meaning and unit
---|---|---:|---
`order_id` | text | 0 | Order id
`customer_id` | text | 0 | Customer id
`order_date` | date | 0 | Order date
`promised_delivery_time` | date | 0 | Promised delivery time
`actual_delivery_time` | date | 0 | Actual delivery time
`delivery_status` | text | 0 | On Time, Slightly Delayed or Significantly Delayed
`order_total` | decimal | 0 | Order total, INR
`payment_method` | text | 0 | Payment method
`delivery_partner_id` | text | 0 | Delivery partner id
`store_id` | text | 0 | Store id
`observed_item_total` | decimal | 0 | Sum of available lines per order, INR
`order_total_matches_items` | boolean | 0 | Order and line totals agree within INR 0.01
`order_before_registration` | boolean | 0 | Order before registration
## products (268 records)

Field | Stored type | Missing or null | Meaning and unit
---|---|---:|---
`product_id` | text | 0 | Product id
`product_name` | text | 0 | Product name
`category` | text | 0 | Category
`brand` | text | 0 | Brand
`price` | decimal | 0 | Price, INR
`mrp` | decimal | 0 | Maximum retail price, INR
`margin_percentage` | decimal | 0 | Margin percentage
`shelf_life_days` | integer | 0 | Shelf life days
`min_stock_level` | integer | 0 | Min stock level
`max_stock_level` | integer | 0 | Max stock level
