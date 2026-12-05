/* Your site content. Edit it in admin.html, then download the new content.js and upload it to GitHub. */
const SITE={
 "theme": "charcoal",
 "photo": "",
 "text": {
  "heroTitle": "I turn raw data into *decisions* people can act on.",
  "heroLead": "I'm Danish, a data analyst with an actuarial science background. I build Power BI dashboards, run Python analysis and track KPIs. I'm a Kaggle Expert and have completed two data science internships.",
  "aboutLead": "I studied actuarial science, where probability and statistics were part of every course. I then moved into data science and now build dashboards and models that turn operational data into decisions. I am a Kaggle Expert and have completed two data science internships.",
  "contactLead": "I’m open to data analyst and data science roles. Email is the fastest way to reach me."
 },
 "contact": {
  "email": "danishjmeo@gmail.com",
  "whatsapp": "+92 312 0077224",
  "linkedin": "https://www.linkedin.com/in/danish-javaid-4271a8231",
  "github": "https://github.com/danishmeo9",
  "kaggle": "https://www.kaggle.com/danishjmeo"
 },
 "awards": [
  {
   "title": "Kaggle Expert",
   "desc": "Expert rank on Kaggle."
  },
  {
   "title": "Certified Data Scientist",
   "desc": "NED Academy."
  },
  {
   "title": "Two data science internships",
   "desc": "Kangaroo Ventures (2025) and VisaBridge (2026)."
  }
 ],
 "projects": [
  {
   "cat": "ml",
   "title": "PakWheels Used-Car Price Prediction",
   "img": "images/pakwheels.svg",
   "metric": "R² 0.96",
   "desc": "Predicts Pakistani used-car prices to within about 13% of the median price, with SHAP showing what drives value.",
   "tags": [
    "Python",
    "XGBoost",
    "scikit-learn",
    "SHAP",
    "Regression"
   ],
   "link": "https://github.com/danishmeo9/My_DS_Projects_are_here/blob/main/pak_wheel_project.ipynb",
   "problem": "Price a used car fairly from its specs, giving buyers and sellers a data-backed reference.",
   "data": "10,589 PakWheels listings × 17 columns.",
   "approach": "Fixed 60 sentinel mileage values (999,995 km) and 4 engines under 400 cc, imputed missing values by group, engineered car age, log-transformed the target, split 80/20, encoded 359 features, tuned XGBoost (3-fold CV, 20 candidates) and explained it with SHAP.",
   "results": "Random Forest: MAE 443,968 PKR (12.95% of the 3,427,500 PKR median price), R² 0.96. Tuned XGBoost: MAE 465,406 PKR (13.58%), R² 0.96. Linear regression 529,912; default XGBoost 532,685; decision tree 670,125. Top SHAP drivers: car age, engine size and automatic transmission.",
   "takeaway": "Sellers can price by age, engine and transmission; platforms can flag listings priced far from the predicted value.",
   "note": ""
  },
  {
   "cat": "ml",
   "title": "Telecom Customer Churn Prediction",
   "img": "images/churn.svg",
   "metric": "AUC 0.929",
   "desc": "Flags likely churners in a telecom customer base at AUC 0.929 and compares three models.",
   "tags": [
    "Python",
    "scikit-learn",
    "Classification",
    "GridSearchCV"
   ],
   "link": "",
   "problem": "Reduce customer churn by finding who is likely to leave.",
   "data": "Telecom churn data: 7,043 × 38, reduced to 6,589 × 35 after dropping customers who had just joined and ID/reason columns. Churn rate 28.37%.",
   "approach": "Median/mode imputation, label encoding, stratified 80/20 split, scikit-learn Pipelines, GridSearchCV tuned on AUC and balanced class weights.",
   "results": "Gradient Boosting AUC 0.929 (churn precision 0.80, recall 0.66, F1 0.72). Random Forest AUC 0.924 (accuracy 0.865). Logistic Regression AUC 0.908 with recall 0.861 at precision 0.615.",
   "takeaway": "Boosting ranks customers best; logistic regression catches more leavers at lower precision, so the right model depends on what a retention offer costs.",
   "note": ""
  },
  {
   "cat": "powerbi",
   "title": "Blinkit Grocery Sales Dashboard",
   "img": "images/blinkit.svg",
   "metric": "$1.20M sales",
   "desc": "Interactive Power BI dashboard on $1.20M in grocery sales across 9K items.",
   "tags": [
    "Power BI",
    "KPIs",
    "Slicers",
    "Dashboard"
   ],
   "link": "https://lnkd.in/p/d8KP2XHT",
   "problem": "See what drives sales across outlets, items and fat content.",
   "data": "About 9K grocery items; average rating 3.92.",
   "approach": "KPI cards for total sales, average sales and average rating; slicers for outlet location, size and item type; charts by item type, fat content, outlet tier and outlet type, plus the yearly trend.",
   "results": "Supermarket Type1 holds $787.5K of sales. Tier 3 outlets lead ($472K, against $393K for Tier 2 and $336K for Tier 1). Low-fat items sell $776K against $425K for regular. Fruits and vegetables and snack foods are the top item types (about $0.18M each). Sales peaked at $205K in 2018, against roughly $130K in other years.",
   "takeaway": "Focus on Type1 and Tier 3 outlets, and look into what caused the 2018 spike.",
   "note": "Built while learning Power BI, following a tutorial."
  },
  {
   "cat": "python",
   "title": "Apple App Store Data Analysis",
   "img": "images/apple.svg",
   "metric": "1.23M apps",
   "desc": "Profiles market structure, pricing and ratings across more than 1.2 million iOS apps.",
   "tags": [
    "Python",
    "Pandas",
    "Seaborn",
    "Plotly",
    "EDA"
   ],
   "link": "https://github.com/danishmeo9/My_DS_Projects_are_here/blob/main/EDA_Apple_store.ipynb",
   "problem": "Understand what the iOS App Store contains: categories, pricing, ratings and release history.",
   "data": "1,230,376 apps × 21 columns (Kaggle).",
   "approach": "Reviewed missing values, dropped the developer website column (643,988 missing), median-imputed numeric gaps, parsed dates, then analysed genres, developers, pricing and ratings.",
   "results": "Games is the largest genre (193,749 apps). 1,127,384 apps are free and 102,992 are paid. 980,971 apps are rated 4 or above. Releases span 2008-09-24 to 2022-04-09, and the median rating is 0 because so many apps are unrated.",
   "takeaway": "A free-dominated market with a long tail of unrated apps, so a zero rating should be read as \"no rating\", not \"bad\".",
   "note": ""
  },
  {
   "cat": "ml",
   "title": "Heart Disease Risk Prediction",
   "img": "images/heart.svg",
   "metric": "86% accuracy",
   "desc": "Classifies heart disease presence from clinical data with 86% test accuracy.",
   "tags": [
    "Python",
    "scikit-learn",
    "XGBoost",
    "Plotly",
    "Classification"
   ],
   "link": "https://github.com/danishmeo9/My_DS_Projects_are_here/blob/main/Heart%20Disease%20Prediction%20Using%20Machine%20Learning%20(EDA%20%2B%20Python)",
   "problem": "Identify patients at risk of heart disease early from routine clinical measurements.",
   "data": "UCI Heart Disease data: 920 patients × 16 columns from four hospital sites.",
   "approach": "EDA, mean/mode and iterative imputation, removed one zero-blood-pressure row, replaced zero cholesterol with the mean, engineered six features, set a binary target (disease present) and tuned with RandomizedSearchCV (5-fold).",
   "results": "Test accuracy: Logistic Regression 86.4%, XGBoost 82.6%, Random Forest 80.4%. Asymptomatic chest pain is the most common type (496 patients); the data has 726 male and 194 female patients.",
   "takeaway": "A simple, interpretable model could support screening under clinician oversight. Recall and AUC are the next metrics to report.",
   "note": ""
  },
  {
   "cat": "ml",
   "title": "AAPL Stock Price Forecasting (ARIMA)",
   "img": "images/aapl.svg",
   "metric": "MAPE 15.1%",
   "desc": "Tests ARIMA on five years of Apple stock prices and reports honestly where it falls short.",
   "tags": [
    "Python",
    "statsmodels",
    "ARIMA",
    "Time series"
   ],
   "link": "",
   "problem": "Forecast Apple's closing price.",
   "data": "Five years of daily prices for 505 stocks (619,040 rows); AAPL has 1,304 trading days, 2013-02-08 to 2018-02-07.",
   "approach": "ADF stationarity tests (p = 0.855, stationary after differencing), decomposition, grid-searched ARIMA(2,1,3) and a chronological split of 1,043 training and 261 test days.",
   "results": "RMSE 27.36 (17.57% of the mean price), MAE 24.38, MAPE 15.12%. The model missed its own target of under 5% error.",
   "takeaway": "ARIMA alone isn't enough for trading decisions. A naive baseline, rolling evaluation and a second model are the next steps.",
   "note": ""
  },
  {
   "cat": "ml",
   "title": "Kangaroo Ventures Internship (2025)",
   "img": "images/kangaroo.svg",
   "metric": "5 projects",
   "desc": "Five Python projects: churn prediction, sales forecasting, sentiment analysis, segmentation and A/B testing.",
   "tags": [
    "Python",
    "Classification",
    "Clustering",
    "NLP",
    "A/B testing"
   ],
   "link": "",
   "problem": "",
   "data": "",
   "approach": "Churn prediction, retail sales forecasting (time series), sentiment analysis of product reviews, customer segmentation (clustering) and A/B test analysis for a website feature.",
   "results": "Completed all five tasks, May to June 2025. Certificate issued June 4, 2025.",
   "takeaway": "",
   "note": ""
  },
  {
   "cat": "ml",
   "title": "VisaBridge Internship (2026)",
   "img": "images/visabridge.svg",
   "metric": "5 projects",
   "desc": "Five real-data projects, including time series forecasting and churn prediction, completed through SkilledScore.",
   "tags": [
    "Python",
    "Forecasting",
    "Churn",
    "Modelling"
   ],
   "link": "",
   "problem": "",
   "data": "",
   "approach": "Data cleaning, modelling and business-focused insights in Python.",
   "results": "Completed all five projects. Certificate issued October 4, 2026.",
   "takeaway": "",
   "note": ""
  }
 ],
 "version": 2
};
