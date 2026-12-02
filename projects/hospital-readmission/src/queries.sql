-- Healthcare readmission analysis — SQL companion to analysis.py
-- Table: encounters (UCI Diabetes 130-US Hospitals, diabetic_data.csv loaded as-is)
-- Cohort rule used throughout: first encounter per patient only.

-- 1) Overall 30-day readmission rate
SELECT
    COUNT(*)                                                        AS patients,
    SUM(CASE WHEN readmitted = '<30' THEN 1 ELSE 0 END)            AS readmit30,
    ROUND(100.0 * SUM(CASE WHEN readmitted = '<30' THEN 1 ELSE 0 END) / COUNT(*), 1)
                                                                    AS readmit30_pct
FROM encounters
WHERE encounter_id IN (SELECT MIN(encounter_id) FROM encounters GROUP BY patient_nbr);

-- 2) Readmission rate by discharge disposition (top cohorts)
SELECT
    discharge_disposition_id,
    COUNT(*)                                                        AS patients,
    ROUND(100.0 * SUM(CASE WHEN readmitted = '<30' THEN 1 ELSE 0 END) / COUNT(*), 1)
                                                                    AS readmit30_pct
FROM encounters
WHERE encounter_id IN (SELECT MIN(encounter_id) FROM encounters GROUP BY patient_nbr)
GROUP BY discharge_disposition_id
HAVING COUNT(*) >= 500
ORDER BY readmit30_pct DESC;

-- 3) Readmission rate by number of prior inpatient visits
--    (the strongest single risk gradient in the cohort analysis)
SELECT
    number_inpatient,
    COUNT(*)                                                        AS patients,
    ROUND(100.0 * SUM(CASE WHEN readmitted = '<30' THEN 1 ELSE 0 END) / COUNT(*), 1)
                                                                    AS readmit30_pct
FROM encounters
WHERE encounter_id IN (SELECT MIN(encounter_id) FROM encounters GROUP BY patient_nbr)
GROUP BY number_inpatient
ORDER BY number_inpatient;
