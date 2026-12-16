# InfluenceIQ – Influencer Scoring & Brand Collaboration Manager

## 1. Project Overview

**Project Name:** InfluenceIQ
**Platform:** Salesforce
**Technology Used:** Salesforce Apex, Lightning Web Components (LWC), SOQL, Custom Objects, Custom Metadata Types, Chart.js

InfluenceIQ is a Salesforce-based application designed to help brands identify suitable social media influencers for their marketing campaigns.

The system centralizes influencer information, calculates influencer scores using different performance metrics, displays influencer rankings, and recommends suitable influencers for brand campaigns.

## 2. Problem Statement

Brands often face difficulties when selecting influencers because their information is stored across different platforms. Manual evaluation takes time and may lead to inconsistent decisions.

InfluenceIQ solves this problem by:

- Centralizing influencer information.
- Automating influencer score calculations.
- Tracking social media performance.
- Displaying influencer rankings.
- Recommending influencers based on campaign requirements.
- Providing reports and dashboards for better decision-making.

## 3. Project Objectives

- Create custom objects to manage influencer and campaign information.
- Develop a weighted influencer scoring algorithm.
- Automate score recalculation.
- Build an interactive influencer leaderboard.
- Integrate Chart.js for data visualization.
- Recommend the top five influencers for a campaign.
- Test Apex classes and maintain the required code coverage.

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| Salesforce Developer Edition | Main development platform |
| Apex | Backend business logic |
| SOQL | Retrieve Salesforce records |
| Lightning Web Components | User interface |
| HTML | Component structure |
| CSS | Component styling |
| JavaScript | Frontend functionality |
| Chart.js | Charts and visualizations |
| Custom Metadata Types | Store scoring weights |
| VS Code | Development and documentation |

## 5. Data Model

The project uses the following custom objects:

### 5.1 Influencer
Stores the basic information about influencers.

Examples of information:
- Influencer Name
- Niche
- City
- Overall Score
- Expected Fee

### 5.2 Social Profile
Stores influencers' social media account information.

Examples:
- Social Media Platform
- Profile URL
- Followers
- Engagement Rate

### 5.3 Metric Snapshot
Stores influencer performance metrics over time.

Examples:
- Follower Count
- Engagement Rate
- Follower Growth
- Snapshot Date

### 5.4 Brand Campaign
Stores brand campaign details.

Examples:
- Campaign Name
- Campaign Niche
- Campaign Budget
- Campaign City

### 5.5 Collaboration
Stores information about influencer and brand campaign collaborations.

Examples:
- Influencer
- Campaign
- Collaboration Status
- Campaign Performance
- ROI

### 5.6 Score Weight
A Custom Metadata Type used to store the weights for different influencer scoring criteria.

## 6. Influencer Scoring Algorithm

Influencers are evaluated using four main criteria:

1. Engagement Rate
2. Follower Growth
3. Audience Fit
4. Past Campaign ROI

The overall score is calculated using a weighted scoring formula.

**General formula:**

Overall Score =

(Engagement Score × Engagement Weight) +

(Follower Growth Score × Growth Weight) +

(Audience Fit Score × Audience Weight) +

(Past Campaign ROI Score × ROI Weight)

The weights are stored in Custom Metadata so that the scoring configuration can be adjusted without changing the Apex code.

**Note:** Insert the actual weights and normalization method used in your implementation before submitting the final documentation.

## 7. Nightly Score Recalculation

The system supports automated influencer score recalculation.

The process uses:

- Schedulable Apex to schedule the job.
- Queueable Apex to process the recalculation asynchronously.
- Apex scoring logic to calculate updated influencer scores.

The purpose is to keep influencer scores updated based on the latest available performance metrics.

## 8. Influencer Leaderboard

The Influencer Leaderboard is developed using Lightning Web Components.

### Features

- Displays influencer records.
- Searches influencers by name.
- Filters influencers by niche.
- Filters influencers by city.
- Supports sorting.
- Displays influencer scores.
- Uses Chart.js for visual representation.

**Component Name:** `influencerLeaderboard`

## 9. Chart.js Integration

Chart.js is integrated into the Lightning Web Component using a Salesforce Static Resource.

It is used to visualize influencer performance and make comparisons easier.

**Static Resource Name:** `ChartJs`

## 10. Campaign Recommendation Engine

The recommendation engine helps brands identify suitable influencers for their campaigns.

### Recommendation Criteria

- Campaign niche alignment.
- Campaign budget constraints.
- Influencer overall score.

### Recommendation Process

1. Select a brand campaign.
2. Retrieve its niche and budget.
3. Find influencers who match the campaign niche.
4. Check whether their expected fee is within the campaign budget.
5. Rank eligible influencers according to their overall scores.
6. Display the top five recommendations.

**Apex Controller:** `CampaignRecommendationController`
**Lightning Web Component:** `campaignRecommendation`

Update these names if your final implementation uses different names.

## 11. Reports and Dashboards

Salesforce reports and dashboards help users understand influencer and campaign performance.

Examples of useful information include:

- Influencer performance.
- Influencer scores.
- Campaign information.
- Collaboration performance.
- Campaign ROI.

Add screenshots of your completed Salesforce dashboard here if required.

## 12. Testing

Apex test classes are used to verify the functionality of the application.

Testing should cover:

- Influencer scoring calculations.
- Score recalculation logic.
- Leaderboard data retrieval.
- Campaign recommendation logic.
- Empty or invalid input handling.
- Expected results for different test scenarios.

The project requirement is at least **75% overall Apex code coverage**.

**Important:** Update this section with your actual test execution results and coverage percentage after running all relevant tests.

## 13. Installation and Setup Instructions

### Prerequisites

- Salesforce Developer Edition account.
- Visual Studio Code.
- Salesforce CLI.
- Salesforce Extension Pack.
- Node.js and npm for the Chart.js development setup.

### Setup Steps

1. Create or open a Salesforce Developer Edition organization.
2. Open the project in Visual Studio Code.
3. Authorize your Salesforce organization.
4. Deploy the custom objects and fields.
5. Configure the Score Weight Custom Metadata records.
6. Deploy the Apex classes and triggers used by the project.
7. Deploy the Lightning Web Components.
8. Upload Chart.js as a Salesforce Static Resource.
9. Configure the Salesforce Lightning App and navigation tabs.
10. Add the required components to the Lightning pages.
11. Import the sample data.
12. Run the Apex test classes.
13. Verify the leaderboard, charts, and recommendation engine.

## 14. User Guide

### Step 1: Open InfluenceIQ
Open the InfluenceIQ application in Salesforce.

### Step 2: Manage Influencers
Open the Influencer tab to view and manage influencer records.

### Step 3: View Social Profiles
Open the Social Profile tab to view social media account details.

### Step 4: View Performance Metrics
Open Metric Snapshot records to review influencer performance.

### Step 5: View Leaderboard
Open the Influencer Leaderboard to search, filter, sort, and compare influencers.

### Step 6: View Campaign Recommendations
Open the Campaign Recommendation component, select a campaign, and click the recommendation button to view suitable influencers.

### Step 7: View Reports and Dashboards
Open the dashboard to review influencer and campaign performance.

## 15. Future Enhancements

- Integration with live social media APIs.
- More advanced audience analysis.
- Improved campaign performance prediction.
- Additional recommendation filters.
- Automated campaign performance notifications.

## 16. Conclusion

InfluenceIQ provides a centralized Salesforce solution for influencer management, performance scoring, leaderboard visualization, and brand campaign recommendations.

By combining Apex automation, Lightning Web Components, Custom Metadata, and Chart.js, the application helps make influencer selection and campaign management more organized and data-driven.

---

**Project:** InfluenceIQ – Influencer Scoring & Brand Collaboration Manager
**Platform:** Salesforce
**Documentation:** README.md