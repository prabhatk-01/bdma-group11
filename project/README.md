# Blinkit – Integrated Business Performance Analysis

## DBMS Group Project | MongoDB Aggregation Pipelines and Dashboard Development

- **Institution:** FORE School of Management, Gurugram Campus
- **Section:** K
- **Group Number:** 11
- **Subject:** Database Management Systems (DBMS)
- **Database:** `blinkit_group_project`
- **Platform:** MongoDB Atlas and MongoDB Charts

[View Project Report](Group11_DBMS_Project_Report.docx) | [View Project Presentation](Group11_DBMS_Project_PPT.pptx) | [View Live Dashboard](https://charts.mongodb.com/charts-project-0-iawbqof/public/dashboards/e2e563b7-e259-4377-b278-a7b886ea5d22)

## 1. Project overview

This project uses a Blinkit-themed academic dataset to analyse business performance across five departments using MongoDB Atlas, aggregation pipelines and interactive dashboards.

The objective is to understand how customer demand, marketing activities, inventory management, delivery operations and customer satisfaction are connected.

The project combines individual departmental analysis with a common business problem to support better operational planning and management decisions.

A total of 121,445 documents across nine MongoDB collections were prepared and analysed. The integrated business analysis covers 5,000 customer orders.

### Project objectives

- Create and manage a MongoDB database using multiple related collections.
- Clean and validate business data before analysis.
- Establish relationships between collections.
- Analyse business problems across five departments.
- Use MongoDB aggregation pipelines for integrated business analysis.
- Develop an interactive dashboard using MongoDB Charts.
- Provide business recommendations based on the findings.

## 2. Group members and responsibilities

| Roll Number | Member Name | Department |
|---|---|---|
| 075002 | Aditya Bhardwaj | Sales |
| 075029 | Khushboo Gupta | Marketing |
| 075050 | Utkarsh Umesh Ghodge | Customer Relationship Management |
| 075055 | Shrey Gulati | Inventory and Supply Chain |
| 075059 | Prabhat Kumar Parashar | Delivery Operations |

Each member analysed an individual departmental business problem. The findings were then combined to study a common business problem and develop an integrated dashboard.

## 3. Dataset and database structure

The dataset contains information related to customers, products, orders, inventory, marketing campaigns, delivery performance and customer feedback.

The order data covers the period from 16 March 2023 to 4 November 2024.

| Collection | Records | Purpose |
|---|---:|---|
| `customers` | 2,500 | Customer profiles and purchasing behaviour |
| `orders` | 5,000 | Order details, dates and transaction values |
| `order_items` | 5,000 | Product quantities and item prices |
| `products` | 268 | Product details, categories and prices |
| `delivery_performance` | 5,000 | Delivery status, time, distance and delays |
| `customer_feedback` | 5,000 | Customer ratings and feedback |
| `inventory` | 75,172 | Daily stock receipts and damaged inventory |
| `inventory_new` | 18,105 | Additional monthly inventory records |
| `marketing_performance` | 5,400 | Campaign expenditure, revenue and conversions |
| **Total Documents** | **121,445** | **9 Collections** |

### Collection relationships

| Common Field | Related Collections |
|---|---|
| `customer_id` | Customers, Orders and Customer Feedback |
| `order_id` | Orders, Order Items, Delivery Performance and Customer Feedback |
| `product_id` | Products, Order Items and Inventory |
| Month and Year | Aggregated Orders, Marketing and Inventory Performance |

MongoDB aggregation pipelines were used to connect related collections and calculate business performance indicators.

Inventory and marketing data were aggregated separately before combining them with monthly order results to avoid duplicate counting.

- [Cleaned JSON Dataset](Dataset/Cleaned_JSON/)
- [Data Dictionary](Documentation/Data_Dictionary.md)
- [Database Overview](Screenshots/01_Cleaned_Database_Overview.png)

**Dataset note:** This project uses a simulated academic dataset. The findings represent the supplied dataset and should not be treated as verified operational results of Blinkit.

## 4. Data preparation and validation

The original CSV files were converted into JSON format for MongoDB import. Date fields were prepared using MongoDB Extended JSON, and numerical fields were checked before performing business analysis.

Several validation checks were performed to improve data consistency and identify potential issues.

| Validation Area | Action Performed | Result |
|---|---|---|
| Duplicate IDs | Checked primary identifiers in relevant collections | No duplicate primary IDs found in the checked collections |
| Collection relationships | Verified references between related collections | All eight relationship checks passed |
| Order and delivery matching | Matched orders with delivery records | 5,000 matched orders |
| Customer feedback | Checked ratings and related order IDs | 5,000 matched feedback records |
| Delivery delay | Compared promised and actual delivery times | Recorded delay calculations verified |
| Order item values | Calculated item totals using quantity and unit price | Differences flagged for analysis |
| Customer registration | Compared registration dates with order dates | Inconsistent dates flagged |
| Marketing performance | Recalculated ROAS using revenue and expenditure | Recalculated values used for analysis |
| Inventory records | Checked damaged stock and repeated records | Unusual records flagged for review |
| Record preservation | Compared source and prepared record counts | All 121,445 records retained |

Records with uncertain corrections were preserved and flagged to avoid losing potentially useful information.

The daily inventory collection was used for the main inventory analysis. The additional monthly inventory collection was maintained separately to avoid double counting.

[View Detailed Data Cleaning and Validation Log](Documentation/Data_Cleaning_and_Validation_Log.md)

## 5. Individual departmental business problems

The project covers five departmental business problems. Each department contributes a different perspective to the integrated business analysis.

| Department | Business Problem | Main Finding |
|---|---|---|
| Sales | How can Blinkit identify sales trends and manage customer demand? | August 2023 recorded the highest monthly demand with 285 orders. |
| Marketing | How can marketing expenditure be evaluated effectively? | The overall return on advertising spend was 1.97x. |
| CRM | How can Blinkit identify valuable customers and improve customer retention? | 600 out of 2,500 customers were classified as inactive. |
| Inventory | How can Blinkit reduce inventory damage and improve stock management? | The daily inventory dataset recorded 80,268 damaged units. |
| Delivery Operations | How can Blinkit improve delivery performance and reduce delays? | 30.60% of deliveries were delayed, with an average delay of 14.49 minutes among delayed orders. |

The individual departmental dashboards and findings are included in the group project report and presentation. Detailed individual assignment work is maintained in the respective members' repositories.

## 6. Common business problem

**How can Blinkit manage high customer demand without affecting delivery performance and customer satisfaction?**

### Stakeholders

- Business Management
- Sales Manager
- Marketing Manager
- Inventory Manager
- Delivery Operations Manager
- Customer Relationship Manager

### Business objective

The objective is to understand whether changes in customer demand are associated with delivery delays, customer satisfaction, inventory requirements and marketing expenditure.

The analysis combines information from multiple departments to identify areas where operational improvements may be required.

### MongoDB aggregation analysis

Five common aggregation pipelines were developed to address the integrated business problem.

| Query | Analysis | Purpose |
|---|---|---|
| 1 | Monthly Demand vs Delivery Delay | Identify whether higher order demand is associated with delivery delays |
| 2 | Delivery Performance vs Customer Satisfaction | Compare customer ratings across delivery statuses |
| 3 | Demand vs Inventory | Compare monthly units sold with stock received |
| 4 | Marketing Spend vs Customer Demand | Analyse changes in marketing expenditure and order volume |
| 5 | Integrated Business Performance | Combine departmental performance indicators for monthly comparison |

### MongoDB operations used

- `$lookup` – Connecting related collections
- `$group` – Grouping records and calculating results
- `$project` – Selecting and calculating required fields
- `$match` – Filtering relevant records
- `$sort` – Arranging results
- `$sum` – Calculating totals
- `$avg` – Calculating averages
- `$cond` – Applying conditional calculations

[View MongoDB Aggregation Pipelines](MongoDB_Queries/) | [Detailed Analysis Guide](Documentation/Analysis_Guide.md) | [Query Results](Documentation/Results/)

## 7. Business analysis and key findings

### 7.1 Customer demand and delivery performance

Monthly order demand was compared with delivery delay rates to understand whether higher demand consistently resulted in operational difficulties.

| Metric | August 2023 | November 2023 |
|---|---:|---:|
| Total Orders | 285 | 265 |
| Delayed Orders | 83 | 97 |
| Delivery Delay Rate | 29.12% | 36.60% |
| Average Customer Rating | 3.25 | 3.40 |

**Key findings**

- August 2023 recorded the highest monthly order demand.
- November 2023 recorded the highest delivery delay rate.
- November had 20 fewer orders but 14 more delayed deliveries than August.
- The delivery delay rate increased by 7.48 percentage points between these two months.

**Recommendation:** Review delivery partner availability, dispatch planning and route conditions during periods with frequent delays. Order volume alone should not determine delivery capacity.

### 7.2 Delivery performance and customer satisfaction

Customer ratings were compared across three delivery status categories.

| Delivery Status | Orders | Average Customer Rating |
|---|---:|---:|
| On Time | 3,470 | 3.33 |
| Slightly Delayed | 1,037 | 3.39 |
| Significantly Delayed | 493 | 3.33 |
| **Overall** | **5,000** | **3.34** |

**Key findings**

- Average customer ratings remained between 3.33 and 3.39.
- On-time and significantly delayed deliveries recorded the same average rating.
- The dataset does not show a consistent decline in average ratings as delivery delays increase.

**Recommendation:** Analyse customer complaints and feedback alongside delivery performance to identify other factors affecting customer satisfaction.

### 7.3 Demand and inventory management

Monthly inventory receipts were compared with recorded product sales to understand stock movement and inventory requirements.

| Metric | April 2023 | May 2023 |
|---|---:|---:|
| Units Sold | 483 | 560 |
| Stock Received | 7,705 | 7,752 |
| Damaged Units | 3,900 | 4,138 |

**Key findings**

- Recorded units sold increased from 483 to 560.
- Stock receipts increased by 47 units during the same period.
- The complete daily inventory dataset recorded 147,526 units received and 80,268 damaged units.
- Recorded damaged units were equivalent to 54.41% of total receipts.

**Recommendation:** Review inventory handling, storage conditions, product expiry and replenishment practices. Opening stock and available balances should be checked before estimating excess inventory or financial losses.

### 7.4 Marketing expenditure and customer demand

Marketing expenditure was compared with monthly customer orders and campaign performance.

| Metric | April 2023 | May 2023 |
|---|---:|---:|
| Marketing Spend (INR) | 830,706.70 | 859,887.38 |
| Total Orders | 238 | 276 |
| Campaign Conversions | 15,224 | 15,051 |
| ROAS | 1.94x | 1.97x |

**Key findings**

- Marketing expenditure increased by approximately 3.5%.
- Customer orders increased by approximately 16%.
- Campaign conversions decreased by 173.
- The overall dataset recorded a return of INR 1.97 for every rupee spent on advertising.

**Recommendation:** Evaluate marketing campaigns using expenditure, revenue, conversions and ROAS together. Campaign-level order tracking would help determine which campaigns generate additional orders.

### 7.5 Integrated business performance

The combined analysis brings together monthly information from all five departments.

| Performance Indicator | August 2023 | November 2023 |
|---|---:|---:|
| Total Orders | 285 | 265 |
| Units Sold | 580 | 549 |
| Delivery Delay Rate | 29.12% | 36.60% |
| Average Customer Rating | 3.25 | 3.40 |
| Stock Received | 7,940 | 7,442 |
| Marketing Spend (INR) | 823,819.51 | 787,118.65 |
| ROAS | 1.94x | 2.03x |

The comparison shows that November recorded higher customer ratings and advertising returns despite a higher delivery delay rate.

This highlights the importance of monitoring multiple departmental indicators together when evaluating overall business performance.

## 8. Integrated Business Dashboard

### Dashboard objective

The integrated dashboard was developed using MongoDB Atlas Charts to provide a common view of business performance across Sales, Marketing, CRM, Inventory and Delivery Operations.

It helps management monitor important performance indicators, compare monthly trends and identify areas requiring further investigation.

### Live dashboard

[Click here to view the Interactive MongoDB Dashboard](https://charts.mongodb.com/charts-project-0-iawbqof/public/dashboards/e2e563b7-e259-4377-b278-a7b886ea5d22)

### Dashboard preview

![Blinkit Integrated Business Performance Dashboard](Screenshots/22_Final_Integrated_Business_Dashboard.png)

### Key Performance Indicators

| KPI | Value |
|---|---:|
| Total Orders | 5,000 |
| Delivery Delay Rate | 30.60% |
| Average Customer Rating | 3.34 / 5 |
| Overall Return on Advertising Spend | 1.97x |

### Dashboard components

The dashboard contains four KPI cards, five analytical charts and one integrated business performance table.

| No. | Dashboard Component | Visualisation |
|---|---|---|
| 1 | Total Orders | KPI Card |
| 2 | Delivery Delay Rate | KPI Card |
| 3 | Average Customer Rating | KPI Card |
| 4 | Overall ROAS | KPI Card |
| 5 | Monthly Demand vs Delivery Delay | Combination Chart |
| 6 | Delivery Performance vs Customer Satisfaction | Column Chart |
| 7 | Monthly Demand vs Inventory | Grouped Column Chart |
| 8 | Marketing Spend vs Customer Demand | Combination Chart |
| 9 | Monthly Delivery Delay vs Customer Rating | Combination Chart |
| 10 | Integrated Business Performance | Data Table |

### Key dashboard insights

1. Out of 5,000 orders, 1,530 were delayed.
2. Higher customer demand did not always result in a higher delivery delay rate.
3. Customer ratings remained relatively similar across delivery statuses.
4. Marketing performance varied across months.
5. Inventory damage requires further investigation.
6. Departmental performance indicators can move in different directions during the same period.

**Methodology note:** Monthly analysis uses stored UTC order dates. The inventory dashboard screenshot covers March–July 2023, while the complete daily inventory reference analysis covers 21 months. July receipts differ between the dashboard screenshot and the complete daily file, so coverage should be checked before making purchasing decisions.

[View All Dashboard and Practical Screenshots](Screenshots/)

## 9. Business recommendations

Based on the individual and integrated business analysis, the following recommendations are proposed.

| Department | Recommendation | Performance Indicator |
|---|---|---|
| Sales | Review monthly sales trends and coordinate demand forecasts with inventory planning. | Order volume and units sold |
| Marketing | Allocate campaign budgets based on advertising returns and conversions. | ROAS and conversion rate |
| CRM | Develop targeted retention campaigns for inactive customers and review customer complaints. | Repeat purchases and customer ratings |
| Inventory | Investigate damaged stock and improve storage and handling practices. | Damaged units and available stock |
| Delivery Operations | Review dispatch planning and delivery partner availability during high-delay periods. | Delivery delay rate and average delay |
| Management | Conduct regular reviews of integrated departmental performance. | Combined business KPIs |

### Proposed implementation

- Share upcoming promotional plans with the inventory and operations teams.
- Check stock availability before launching major campaigns.
- Identify delivery periods with frequent delays.
- Test improved dispatch planning during selected time periods.
- Monitor customer ratings and complaints after operational changes.
- Review the integrated dashboard regularly to evaluate improvements.

## 10. Practical work and project files

| Resource | Description |
|---|---|
| [Project Report](Group11_DBMS_Project_Report.docx) | Complete group project report with analysis, screenshots, findings and recommendations |
| [Project Presentation](Group11_DBMS_Project_PPT.pptx) | Departmental analysis, integrated dashboard and key business insights |
| [Cleaned Dataset](Dataset/Cleaned_JSON/) | Prepared JSON files for MongoDB import |
| [Data Dictionary](Documentation/Data_Dictionary.md) | Collection fields, data types and descriptions |
| [Data Cleaning and Validation Log](Documentation/Data_Cleaning_and_Validation_Log.md) | Cleaning activities, validation results and identified issues |
| [MongoDB Queries](MongoDB_Queries/) | Five common aggregation pipelines |
| [Dashboard View Creation Script](MongoDB_Queries/create_blinkit_dashboard_views.js) | MongoDB views used for dashboard development |
| [Analysis Guide](Documentation/Analysis_Guide.md) | Query methodology, chart settings and interpretation |
| [Reference Results](Documentation/Results/) | CSV outputs for business analysis |
| [Practical Screenshots](Screenshots/) | Database, queries, views, KPIs, charts and final dashboard |

### Screenshot sequence

| Screenshots | Work Covered |
|---|---|
| 01 | Cleaned database and collections overview |
| 02–06 | Five common business aggregation queries |
| 07–10 | Four key performance indicators |
| 11–12 | Monthly demand and delivery analysis |
| 13–14 | Delivery performance and customer satisfaction |
| 15–16 | Demand and inventory analysis |
| 17–18 | Marketing expenditure and demand analysis |
| 19–21 | Integrated business analysis, chart and performance table |
| 22 | Final integrated business dashboard |

**Total Practical Screenshots:** 22

## 11. How to reproduce the analysis

1. Create a database named `blinkit_group_project` in MongoDB Atlas.

2. Create the nine collections listed in the database structure section.

3. Import the corresponding JSON files from [Cleaned_JSON](Dataset/Cleaned_JSON/) into their respective empty collections using MongoDB Compass or a compatible import tool.

4. Verify that the database contains 121,445 documents across nine collections.

5. Open the `orders` collection in MongoDB Atlas Data Explorer and select Aggregations.

6. Open the [MongoDB Queries](MongoDB_Queries/) folder and execute each JSON aggregation pipeline separately using TEXT mode.

7. Compare the query outputs with the reference results and practical screenshots.

8. To recreate the dashboard views, open MongoDB Shell (`mongosh`) from the project directory with the required permissions and execute:

```javascript
load("MongoDB_Queries/create_blinkit_dashboard_views.js")
```

9. Use the generated MongoDB views as data sources in MongoDB Charts and configure the visualisations using the [Analysis Guide](Documentation/Analysis_Guide.md).

The five business aggregation pipelines are read-only. The optional JavaScript file creates missing dashboard views and leaves existing view definitions unchanged.

## 12. Tools and technologies used

| Tool | Purpose |
|---|---|
| MongoDB Atlas | Cloud database management |
| MongoDB Compass | Data import and database exploration |
| MongoDB Query Language (MQL) | Data retrieval and filtering |
| MongoDB Aggregation Pipelines | Business analysis and calculations |
| MongoDB Views | Preparation of dashboard data sources |
| MongoDB Charts | Interactive dashboard development |
| JavaScript | MongoDB view creation |
| Python | Independent verification of reference results |
| CSV and JSON | Data preparation and storage |
| GitHub | Project documentation and file management |
| Microsoft Word | Project report preparation |
| Microsoft PowerPoint | Project presentation |

## 13. Limitations and AI disclosure

### Limitations

- The dataset is simulated and intended for academic analysis.
- The original source timezone is unknown. Time-based analysis uses stored UTC timestamps.
- Recorded order totals differ from observed order item totals for most orders.
- The inventory dataset does not provide complete opening and closing stock balances.
- Marketing campaigns cannot be directly linked to individual customer orders.
- Traffic is the only recorded reason for delayed deliveries.
- Actual delivery partner availability and shift schedules are unavailable.
- March 2023 and November 2024 contain partial order periods.
- The findings describe observed relationships and do not establish causation.

### AI disclosure

ChatGPT was used to assist with data preparation, MongoDB query development, result verification, interpretation and project documentation.

The practical database work and dashboard development were performed using MongoDB Atlas and MongoDB Charts. Screenshots were collected to document the implementation and results.

## 14. Conclusion

The integrated business analysis of 5,000 orders shows that 69.40% of deliveries were completed on time, while 30.60% were delayed. The average customer rating was 3.34 out of 5, and the overall return on advertising spend was 1.97x.

The analysis shows that customer demand alone does not explain delivery delays. November 2023 experienced a higher delay rate than August 2023 despite receiving fewer orders.

The findings highlight the importance of coordinating sales forecasting, marketing expenditure, inventory planning, delivery operations and customer relationship management.

Blinkit could use these findings to identify priority areas for operational improvement, test better dispatch planning and evaluate marketing and inventory decisions more effectively.

This project demonstrates the practical application of MongoDB in database management, data cleaning, collection relationships, aggregation pipelines, business analysis and interactive dashboard development.

## 15. Project summary

| Component | Details |
|---|---:|
| Group Members | 5 |
| Departments Analysed | 5 |
| MongoDB Collections | 9 |
| Total Source Documents | 121,445 |
| Prepared Documents | 121,445 |
| Unique Orders | 5,000 |
| Customers | 2,500 |
| Products | 268 |
| Individual Departmental Business Problems | 5 |
| Common Business Problem | 1 |
| Common Business Aggregation Pipelines | 5 |
| KPI Cards | 4 |
| Analytical Charts | 5 |
| Integrated Performance Table | 1 |
| Total Dashboard Components | 10 |
| Practical Screenshots | 22 |
| Integrated Dashboard | 1 |
| Group Project Report | 1 |
| Group Project Presentation | 1 |
