---
title: Forecasting methane production at a wastewater treatment plant
summary: Ten machine learning and deep learning models compared on plant data, with the best three combined in an ensemble.
question: Can a plant's methane production be predicted when the dataset is small?
kind: Machine learning
period: Nov 2023 – May 2024
context: Department of Environmental Engineering and Earth Sciences, Clemson University
role: "[VERIFY / ADD] your part, and who else worked on it"
methods:
  - Pearson and Spearman correlation to screen input variables
  - Ten predictive models, spanning machine learning and deep learning
  - An ensemble of the three best performers
  - Comparison on root mean square error (RMSE)
  - Eight Tableau dashboards showing how operating variables affect gas production
tools: [Python, scikit-learn, Keras, TensorFlow, SciPy, Tableau]
data: Two years of operating data from a wastewater treatment plant in Greenville, South Carolina.
reproducibility: "[VERIFY / ADD] whether code or data can be shared, and on what terms"
limitations:
  - Two years of data proved too small for firm conclusions, and model comparisons are sensitive to how the data are split.
  - The results come from one plant and have not been shown to carry over to others.
  - "[VERIFY / ADD] number of observations, validation method and test RMSE against a simple baseline"
steps:
  - Two years of plant data
  - Correlation screening
  - Ten models compared
  - Ensemble of the best three
order: 5
---
