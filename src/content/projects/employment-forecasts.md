---
title: "Seasonal employment forecasts for South Carolina"
summary: "Regression forecasts of seasonal employment, built on state records that were checked first."
question: "How does employment in the state move with the seasons, and what can be expected next?"
kind: "Statistical analysis"
period: "May 2024 – Jul 2024"
context: "South Carolina Department of Employment and Workforce"
role: "Built the forecasts and the data checks, and presented results to analysts."
methods:
  - "Automated SQL validation and R audit scripts"
  - "Linear regression and beta regression"
tools: [R, SQL]
data: "More than 3 million state employment records used in policy reporting."
reproducibility: "The records are not public. The checks were documented so other analysts could rerun them."
limitations:
  - "[VERIFY / ADD] forecast horizon and error against a simple seasonal baseline"
links: []
steps:
  - 3 million+ state records
  - SQL and R data checks
  - Linear and beta regression
  - Seasonal forecast
order: 4
---
