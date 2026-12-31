---
title: "Who survived the Titanic: exploratory analysis"
summary: "Missing data, encoding and correlation on the Titanic passenger list, as groundwork for a survival model."
question: "Which passenger attributes are most closely related to survival?"
kind: "Machine learning"
period: "Apr 2023 – May 2023"
context: "[VERIFY / ADD] course or independent project"
role: "Author of the notebook."
methods:
  - "Missing values mapped, then filled or dropped"
  - "Categories encoded as numbers"
  - "Correlation matrix of passenger attributes"
tools: [Python, pandas, seaborn, scikit-learn]
data: "The Titanic training and test files from Kaggle."
reproducibility: "The notebook is public. The data files must be downloaded from Kaggle."
limitations:
  - "The public notebook covers exploration only. It does not train or evaluate a model."
  - "Correlation with survival does not explain why some passengers survived."
links:
  - { label: Open the notebooks, url: "https://github.com/paritabrahmbhatt/Machine-Learning" }
image: ../../assets/projects/titanic.png
imageAlt: "Correlation heatmap of passenger attributes. Survival is most strongly related to sex, at minus 0.54, then class, at minus 0.34."
order: 7
---
