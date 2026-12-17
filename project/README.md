# Blinkit integrated business performance

**DBMS group project, Group 11, Section K**  
FORE School of Management, Gurugram Campus

**How can Blinkit manage high customer demand without affecting delivery performance and customer satisfaction?**

Review dispatch during hours with frequent delays before adding riders across all busy periods. In the academic dataset, November 2023 had 20 fewer orders than August but 14 more late deliveries. The highest order count alone would have missed the month with the highest delay rate.

[Open the integrated MongoDB dashboard](https://charts.mongodb.com/charts-project-0-iawbqof/public/dashboards/e2e563b7-e259-4377-b278-a7b886ea5d22) · [22 screenshots](Screenshots/) · [Presentation](Group11_DBMS_MongoDB_Project_Key_Insights.pptx) · [Word report](Group11_DBMS_Project_Report.docx)

## Results for 5,000 orders

- 3,470 arrived on time and 1,530 arrived late (30.60%).
- Customers gave an average rating of 3.34 out of 5.
- Campaigns recorded INR 1.97 in revenue for each rupee spent on advertising.

| Full month | Orders | Late | Late share | Mean rating |
|---|---:|---:|---:|---:|
| August 2023 | 285 | 83 | 29.12% | 3.25 |
| November 2023 | 265 | 97 | 36.60% | 3.40 |

The rates differ by 7.48 percentage points. The average rating was higher in November despite more delays. Review feedback on delayed orders separately before drawing conclusions about customer satisfaction.

## Team and scope

| Roll | Member | Responsibility | Presentation |
|---|---|---|---|
| 075002 | Aditya Bhardwaj | Sales and category demand | Slide 6 |
| 075029 | Khushboo Gupta | Marketing channels and campaigns | Slide 7 |
| 075050 | Utkarsh Umesh Ghodge | Customer value and retention | Slide 8 |
| 075055 | Shrey Gulati | Inventory damage | Slide 9 |
| 075059 | Prabhat Kumar Parashar | Delivery operations | Slide 10 |
| Group 11 | All members | Demand, service and customer satisfaction | Slides 11–14 |

This folder contains the shared analysis. The presentation and report summarise the individual work. Members keep their individual pipelines in their assignment repositories.

## Run the shared analysis

1. Use the authorised copy of the nine prepared JSON arrays from Blinkit_Group_Cleaned_JSON.zip. See the [cleaning log](Documentation/Data_Cleaning_and_Validation_Log.md) for counts and the [dictionary](Documentation/Data_Dictionary.md) for field types. This simulated academic dataset covers orders from 16 March 2023 to 4 November 2024. The original publisher and redistribution licence remain unverified. The group can provide access to the course evaluator subject to permission.
2. In MongoDB Compass, connect to an authorised test cluster. Create blinkit_group_project and import each JSON array into an empty collection named after the file without its extension. Use Extended JSON dates. Check for 121,445 documents across nine collections. Do not append a second copy to populated collections.
3. Open orders in Atlas Data Explorer. In Aggregations, use text mode to run each complete JSON array in [MongoDB_Queries](MongoDB_Queries/) separately, in order 01–05. All five are independent read-only reconstructions of the common comparisons. They use MongoDB 5.0 or later.
4. Compare the output with [reference CSVs](Documentation/Results/) computed independently from prepared JSON. See the [query and chart guide](Documentation/Analysis_Guide.md) for the denominators, screenshot numbers and expected differences.
5. To rebuild the chart sources on a test database, open mongosh from the project folder and run `load("MongoDB_Queries/create_blinkit_dashboard_views.js")` once with view creation rights. It creates missing views and leaves existing definitions unchanged. This optional step does not publish charts.

**Coverage note.** Screenshot 16 shows receipts for March–July 2023. The reference files use all 21 available months in the prepared daily file. Check the import and chart filters before comparing totals. March 2023 and November 2024 contain only partial order periods.

**Tools and assistance.** MongoDB Atlas, Atlas Charts and MongoDB aggregation pipelines supported the analysis. We used ChatGPT for data preparation, query drafting, result checks and documentation. Python provided an independent check of the reference tables.
