---
title: "The World's Billionaires, 2011 to 2022"
summary: Twelve annual Forbes lists cleaned, joined and analyzed in R, with a paired test of wealth growth in the United States.
question: Did the growth of US billionaires' wealth differ between 2021 and 2022?
kind: Statistical analysis
period: Spring 2022
context: Course project, Clemson University
role: Author of the published report.
methods:
  - Twelve yearly files joined to a table of continents
  - Interactive plots by continent, age group and industry
  - A paired t-test on year-over-year growth across 18 US industries
tools: [R, tidyverse, rstatix, plotly, gganimate, Shiny]
data: Forbes lists for 2011 to 2022, downloaded from public sources including Kaggle.
reproducibility: The R Markdown source and data files are public. Column names were edited in Excel before import, so that step is not scripted.
limitations:
  - A drop in growth between two years does not show that COVID-19 caused it. There is no comparison group.
  - Growth rates for 2021 fail the report's own normality check (Shapiro-Wilk p < 0.001), with automotive alone up 209%. A signed-rank test would be a sound check.
  - The 2019 file holds about 500 people, against roughly 1,200 to 2,800 in other years.
links:
  - { label: Read the report, url: "https://paritabrahmbhatt.github.io/World-sBillionaires/" }
  - { label: Source code, url: "https://github.com/paritabrahmbhatt/World-sBillionaires" }
image: ../../assets/projects/billionaires.png
imageAlt: "Bar chart from the report: total net worth of US billionaires by industry in 2020 and 2022, led by technology and finance."
order: 3
---

## Result

Average growth across the 18 industries was 24.5 percentage points higher in 2021 than in 2022 (paired t-test, 95% interval 5.6 to 43.4, p = 0.014).
