---
title: Occupation and mental health history
summary: A chi-squared study of survey responses, asking whether reported mental health history differs by occupation.
question: Is a respondent's occupation associated with their reported mental health history?
kind: Statistical analysis
period: May 2024
context: "[VERIFY / ADD] course or independent project"
role: Co-author with Karthik Ganesan.
methods:
  - Responses of "Yes" and "Maybe" combined, then compared with "No"
  - Pearson's chi-squared test across five occupation groups
  - Interactive plots by occupation
tools: [R, tidyverse, plotly]
data: A public survey dataset from Kaggle with 292,364 rows, collected in 2014.
reproducibility: The report is public and includes its R Markdown source. The data file is not in the repository.
limitations:
  - With this many rows, almost any difference is statistically significant. The association itself is weak (Cramér's V of about 0.07).
  - Counting "Maybe" as "Yes" affects the result, and the report does not test the alternative.
  - An association in survey data does not show that occupation affects mental health.
links:
  - { label: Read the report, url: "https://paritabrahmbhatt.github.io/Mental-Health-Analysis/" }
  - { label: Repository, url: "https://github.com/paritabrahmbhatt/Mental-Health-Analysis" }
image: ../../assets/projects/mental-health.png
imageAlt: "Bar chart from the report: survey responses of Maybe, No and Yes on mental health history, for five occupation groups."
order: 2
---

## Result

The test rejects independence between occupation and reported history (chi-squared 1,368 on 4 degrees of freedom, p < 0.001).
