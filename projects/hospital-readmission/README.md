# 30-Day Hospital Readmission Analysis

**Question:** Which patients are most likely to be readmitted within 30 days of
discharge, and can we flag them before they leave the hospital?

**Data:** UCI *Diabetes 130-US Hospitals* dataset — 101,766 de-identified
inpatient encounters from 130 U.S. hospitals (1999–2008). Public, de-identified,
no PHI. Analysis cohort: first encounter per patient → **71,518 patients**.

**Tools:** Python (pandas, scikit-learn), SQL (queries.sql), Excel/Tableau-ready
summary tables.

## Key findings

- **Overall 30-day readmission rate: 8.8%.**
- **Prior utilization is the strongest risk gradient.** Readmission rises
  monotonically with prior inpatient visits: 0 visits → 8.0%, 1 → 12.5%,
  2 → 18.1%, 3 → 22.7%. A patient with any prior admission is a different
  risk class, not a slightly worse one.
- **Discharge disposition matters.** Patients discharged to a rehab facility
  readmitted at 26.3% and to another inpatient institution at 20.6%, vs 6.9%
  for patients discharged home and 9.5% with home-health services — sicker,
  more complex discharges need the closest follow-up.
- **Readmitted patients stay longer and take more medications**
  (median stay 4 vs 3 days; mean 16.6 vs 15.6 medications), consistent with
  higher case complexity rather than a single-diagnosis effect: readmission
  rates by primary diagnosis chapter are comparatively flat (8–11%).

## Model

Logistic regression and random forest trained to flag high-risk patients at
discharge (features: utilization history, length of stay, medication count,
procedures, discharge disposition, diagnosis chapter, insulin regimen, A1C).

| Model | AUC | Recall @0.5 | Precision @0.5 |
|---|---|---|---|
| Logistic regression | 0.620 | 0.502 | 0.124 |
| Random forest | 0.647 | 0.334 | 0.175 |

Top predictors (random forest): lab procedures, medication count, discharge
disposition, length of stay, diagnosis count. Performance is modest — typical
for claims-style data without clinical detail — so the model is positioned as
a **triage aid** (catch ~half of readmissions for follow-up calls), not a
decision-maker. Recall is prioritized over precision because a missed
readmission costs far more than an extra follow-up call.

## Files

- `analysis.py` — cleaning, cohort cuts, modeling (run: `python analysis.py`)
- `queries.sql` — the same headline cuts in SQL
- `results.txt` — full output of the current run
- `data/` — source CSVs from UCI

## Limitations

Data are from 1999–2008 and diabetes-focused; coding and practice patterns have
changed. Synthetic/public-use style data: no cost fields, limited clinical
granularity. Findings are directional, for methods demonstration.
