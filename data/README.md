# Sample Portfolio Data

This folder contains sample data files for testing the RevOps Portfolio Dashboard.

## Sample File

**sample_portfolio_data.xlsx** - A sample Excel file with 10 client records that you can use to test the dashboard upload functionality.

## Excel File Format

The Excel file should contain the following columns:

| Column Name | Type | Description | Example |
|------------|------|-------------|---------|
| client_id | String | Unique identifier for the client | client_001 |
| client_name | String | Name of the client company | TechCorp Solutions |
| industry | String | Industry sector | SaaS, AI/ML, Fintech |
| mrr | Number | Monthly Recurring Revenue | 85000 |
| pipeline_value | Number | Total value of sales pipeline | 250000 |
| leads_count | Number | Number of leads | 150 |
| conversions_count | Number | Number of conversions | 12 |
| conversion_rate | Number | Conversion rate as percentage | 8.0 |
| cac | Number | Customer Acquisition Cost | 750 |
| growth_rate | Number | Growth rate as percentage | 18.5 or -6.8 |
| status | String | Client health status | healthy, at-risk, or critical |

## Status Values

- **healthy**: Client is performing well
- **at-risk**: Client needs attention
- **critical**: Client requires immediate action

## How to Use

1. Download the `sample_portfolio_data.xlsx` file
2. Modify it with your own data if needed
3. Upload it using the "Upload Excel" button in the dashboard
4. The dashboard will automatically update with your data and generate insights

## Notes

- All numeric fields should be numbers (not text)
- Growth rate can be positive or negative
- Status must be one of: healthy, at-risk, critical
- The dashboard will generate historical trend data and deals automatically based on the uploaded metrics
