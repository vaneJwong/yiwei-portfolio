#!/usr/bin/env python3
"""
Healthcare readmission analysis — UCI Diabetes 130-US Hospitals dataset
(101,766 de-identified inpatient encounters, 1999-2008, 130 US hospitals).

Questions a healthcare data analyst would answer:
1. What is the 30-day readmission rate, and how does it vary by cohort?
2. Which encounter/patient factors are associated with readmission?
3. Can a simple model flag high-risk patients at discharge (recall-first)?
"""
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import roc_auc_score, recall_score, precision_score, classification_report

RNG = 42
df = pd.read_csv("data/diabetic_data.csv", na_values="?")
print(f"rows (encounters): {len(df):,} | unique patients: {df['patient_nbr'].nunique():,}")

# ---- cleaning ----
# Keep first encounter per patient (standard approach for this dataset)
df = df.sort_values("encounter_id").drop_duplicates("patient_nbr", keep="first").copy()
print(f"first-encounter cohort: {len(df):,}")

# Target: readmitted within 30 days
df["readmit30"] = (df["readmitted"] == "<30").astype(int)
base_rate = df["readmit30"].mean()
print(f"\n30-day readmission rate: {base_rate:.1%}")

# ---- cohort cuts ----
def rate_by(col, top=None):
    g = df.groupby(col)["readmit30"].agg(["mean", "count"]).sort_values("count", ascending=False)
    if top:
        g = g.head(top)
    return g

print("\nBy admission type:")
print(rate_by("admission_type_id").round(3))
print("\nBy discharge disposition (top 8):")
print(rate_by("discharge_disposition_id", top=8).round(3))
print("\nBy primary diagnosis group:")
def icd9_chapter(code):
    if not isinstance(code, str) or code[:1] in ("V", "E"):
        return "Other"
    try:
        n = int(float(code))
    except ValueError:
        return "Other"
    if n == 250: return "Diabetes"
    if 390 <= n <= 449: return "Circulatory"
    if 460 <= n <= 519: return "Respiratory"
    if 520 <= n <= 579: return "Digestive"
    if 580 <= n <= 629: return "Genitourinary"
    if 140 <= n <= 239: return "Neoplasms"
    if 710 <= n <= 739: return "Musculoskeletal"
    if 800 <= n <= 999: return "Injury"
    return "Other"
df["diag_name"] = df["diag_1"].map(icd9_chapter)
print(rate_by("diag_name").round(3))

print("\nBy number of prior inpatient visits (inpatient col):")
print(rate_by("number_inpatient").round(3))
print("\nBy insulin regimen:")
print(rate_by("insulin").round(3))
print(f"\nMedian length of stay (days): readmitted={df.loc[df.readmit30==1,'time_in_hospital'].median()}, "
      f"not={df.loc[df.readmit30==0,'time_in_hospital'].median()}")
print(f"Mean procedures: readmitted={df.loc[df.readmit30==1,'num_procedures'].mean():.2f}, "
      f"not={df.loc[df.readmit30==0,'num_procedures'].mean():.2f}")
print(f"Mean meds: readmitted={df.loc[df.readmit30==1,'num_medications'].mean():.1f}, "
      f"not={df.loc[df.readmit30==0,'num_medications'].mean():.1f}")

# ---- model: flag high-risk patients at discharge ----
features = ["time_in_hospital", "num_lab_procedures", "num_procedures", "num_medications",
            "number_outpatient", "number_emergency", "number_inpatient", "number_diagnoses",
            "admission_type_id", "discharge_disposition_id", "admission_source_id"]
X = pd.get_dummies(df[features + ["diag_name", "insulin", "A1Cresult"]].copy(),
                   columns=["diag_name", "insulin", "A1Cresult"], dummy_na=False)
y = df["readmit30"]
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.25, random_state=RNG, stratify=y)

for name, model in [
    ("Logistic regression", LogisticRegression(max_iter=1000, class_weight="balanced")),
    ("Random forest", RandomForestClassifier(n_estimators=300, min_samples_leaf=20,
                                             class_weight="balanced_subsample", random_state=RNG, n_jobs=-1)),
]:
    model.fit(Xtr, ytr)
    p = model.predict_proba(Xte)[:, 1]
    pred = (p >= 0.5).astype(int)
    print(f"\n{name}: AUC={roc_auc_score(yte, p):.3f} | recall={recall_score(yte, pred):.3f} | "
          f"precision={precision_score(yte, pred):.3f}")

# Feature importance from the forest
rf = RandomForestClassifier(n_estimators=300, min_samples_leaf=20,
                            class_weight="balanced_subsample", random_state=RNG, n_jobs=-1).fit(Xtr, ytr)
imp = pd.Series(rf.feature_importances_, index=X.columns).sort_values(ascending=False).head(8)
print("\nTop predictors (random forest):")
print(imp.round(3))
