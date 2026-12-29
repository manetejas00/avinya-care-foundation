// Public catalogue snapshot, limited to fields needed by the exported pages.
// Use the copy overrides before selecting these fields. Never ship the raw seed to browsers.
export type DiagnosticTest = {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  sampleType: string;
  testsIncluded: string[];
  marker: boolean;
};

export const tests: DiagnosticTest[] = [
  {
    "id": "test-prime-health-assessment",
    "name": "Prime Health Assessment Profile",
    "description": "The listed measurements include Complete Hemogram Test (CBC 28 Parameters) and Liver Function Test (LFT 11 Parameters).",
    "category": "Full Body Checkup",
    "price": 1699,
    "sampleType": "Blood & Urine Sample",
    "testsIncluded": [
      "Complete Hemogram Test (CBC 28 Parameters)",
      "Liver Function Test (LFT 11 Parameters)",
      "Kidney Profile & Electrolytes (7 Parameters)",
      "Lipid Profile (Cholesterol, HDL, LDL, Triglycerides)",
      "Fasting Blood Sugar (Glucose)",
      "Thyroid Stimulating Hormone (TSH)",
      "Urine Complete Routine & Microscopic"
    ],
    "marker": false
  },
  {
    "id": "test-tru-wellness-women-1",
    "name": "Tru Wellness Profile (Women) - 1",
    "description": "The listed measurements include Complete Hemogram (CBC 28 Parameters) and Thyroid Profile Total (T3, T4, TSH).",
    "category": "Full Body Checkup",
    "price": 1999,
    "sampleType": "Blood & Urine Sample",
    "testsIncluded": [
      "Complete Hemogram (CBC 28 Parameters)",
      "Thyroid Profile Total (T3, T4, TSH)",
      "Iron Studies & Serum Ferritin",
      "Liver Function Test (LFT Complete)",
      "Renal & Kidney Profile with eGFR",
      "Lipid & Cardiac Risk Profile",
      "Serum Calcium & Phosphorus",
      "Urine Routine & Microscopic"
    ],
    "marker": false
  },
  {
    "id": "test-tru-wellness-men-2",
    "name": "Tru Wellness Profile (Men) - 2",
    "description": "Discuss the purpose of this test with your clinician. A tumour marker result alone cannot confirm or rule out cancer.",
    "category": "Full Body Checkup",
    "price": 1749,
    "sampleType": "Blood & Urine Sample",
    "testsIncluded": [
      "Prostate Specific Antigen (PSA) Total",
      "Complete Blood Count (CBC 28)",
      "Complete Lipid & Cholesterol Profile",
      "Liver Function Test (SGOT, SGPT, Bilirubin)",
      "Renal Function Test (Creatinine, Urea, Uric Acid)",
      "Fasting Blood Glucose",
      "Urine Routine Analysis"
    ],
    "marker": true
  },
  {
    "id": "test-tru-pre-operative-profile",
    "name": "Tru Pre Operative Profile",
    "description": "The listed measurements include CBC with Platelet Count & Hemoglobin and ABO Blood Group & Rh Type.",
    "category": "Full Body Checkup",
    "price": 999,
    "sampleType": "Blood Sample",
    "testsIncluded": [
      "CBC with Platelet Count & Hemoglobin",
      "ABO Blood Group & Rh Type",
      "Prothrombin Time (PT with INR)",
      "Activated Partial Thromboplastin Time (APTT)",
      "Serum Creatinine & Blood Urea",
      "Random Blood Glucose",
      "Viral Screen (HIV, HBsAg, HCV Rapid)"
    ],
    "marker": false
  },
  {
    "id": "test-avinya-whole-body-shield",
    "name": "Avinya Whole Body Oncology & Metabolic Assessment",
    "description": "Discuss the purpose of this test with your clinician. A tumour marker result alone cannot confirm or rule out cancer.",
    "category": "Full Body Checkup",
    "price": 4299,
    "sampleType": "Blood & Urine Sample",
    "testsIncluded": [
      "Complete Liver Function Test (11 Parameters)",
      "Renal & Kidney Profile with eGFR (8 Parameters)",
      "Full Lipid & Cardiac Risk Profile (9 Parameters)",
      "Thyroid Profile Total (T3, T4, TSH)",
      "HbA1c Glycated Hemoglobin & Average Glucose",
      "Vitamin D3 (25-OH) & Vitamin B12 Levels",
      "Tumour markers (CEA & PSA / CA-125)",
      "Urine Complete Routine & Microscopic"
    ],
    "marker": true
  },
  {
    "id": "test-comprehensive-cancer-biomarker",
    "name": "Comprehensive Cancer Biomarker Panel",
    "description": "Discuss the purpose of this test with your clinician. A tumour marker result alone cannot confirm or rule out cancer.",
    "category": "Tumor Markers",
    "price": 3499,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "Carcinoembryonic Antigen (CEA) - Colorectal & GI",
      "CA-125 - Ovarian & Gynecological Marker",
      "PSA Total & Free Ratio - Prostate Health",
      "Alpha-Fetoprotein (AFP) - Liver & Germ Cell",
      "CA 19-9 - Pancreatic & Biliary Tract",
      "Complete Blood Count (CBC 28) with ESR",
      "High-Sensitivity C-Reactive Protein (hs-CRP)"
    ],
    "marker": true
  },
  {
    "id": "test-cancer-psa-prostate",
    "name": "Prostate Specific Antigen (PSA) - Total & Free Ratio",
    "description": "Discuss the purpose of this test with your clinician. A tumour marker result alone cannot confirm or rule out cancer.",
    "category": "Tumor Markers",
    "price": 799,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "Total PSA (Prostate Specific Antigen)",
      "Free PSA Serum Level",
      "Free-to-Total PSA Ratio Percentage"
    ],
    "marker": true
  },
  {
    "id": "test-cancer-ca125-ovarian",
    "name": "CA 125 (Ovarian Cancer Biomarker)",
    "description": "Discuss the purpose of this test with your clinician. A tumour marker result alone cannot confirm or rule out cancer.",
    "category": "Tumor Markers",
    "price": 649,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "Quantitative CA-125 Serum Antigen",
      "Clinical Normal Reference Cut-off Range"
    ],
    "marker": true
  },
  {
    "id": "test-cancer-ca19-9-gi",
    "name": "CA 19.9 (Pancreatic & Gastrointestinal Marker)",
    "description": "Discuss the purpose of this test with your clinician. A tumour marker result alone cannot confirm or rule out cancer.",
    "category": "Tumor Markers",
    "price": 649,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "Serum CA 19-9 Quantitative Level"
    ],
    "marker": true
  },
  {
    "id": "test-cancer-ca15-3-breast",
    "name": "CA 15.3 (Breast Cancer Biomarker)",
    "description": "Discuss the purpose of this test with your clinician. A tumour marker result alone cannot confirm or rule out cancer.",
    "category": "Tumor Markers",
    "price": 649,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "Quantitative Serum CA 15-3 Concentration"
    ],
    "marker": true
  },
  {
    "id": "test-cancer-cea-colorectal",
    "name": "Carcino Embryonic Antigen (CEA)",
    "description": "Discuss the purpose of this test with your clinician. A tumour marker result alone cannot confirm or rule out cancer.",
    "category": "Tumor Markers",
    "price": 499,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "Serum CEA Quantitative Level"
    ],
    "marker": true
  },
  {
    "id": "test-cancer-afp-liver",
    "name": "Alpha Feto Protein (AFP)",
    "description": "Discuss the purpose of this test with your clinician. A tumour marker result alone cannot confirm or rule out cancer.",
    "category": "Tumor Markers",
    "price": 699,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "Quantitative Alpha-Fetoprotein (AFP) Level"
    ],
    "marker": true
  },
  {
    "id": "test-lipid-profile",
    "name": "Lipid Profile (Complete Heart & Cholesterol Panel)",
    "description": "The listed measurements include Total Cholesterol and HDL (High-Density Lipoprotein - Good Cholesterol).",
    "category": "Heart Tests",
    "price": 399,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "Total Cholesterol",
      "HDL (High-Density Lipoprotein - Good Cholesterol)",
      "LDL (Low-Density Lipoprotein - Direct Bad Cholesterol)",
      "Triglycerides",
      "VLDL Cholesterol",
      "Total Cholesterol to HDL Ratio",
      "LDL to HDL Ratio"
    ],
    "marker": false
  },
  {
    "id": "test-cardiac-risk-profile-1",
    "name": "Cardiac Risk Profile - 1",
    "description": "The listed measurements include Complete Lipid Profile (7 Parameters) and High Sensitivity C-Reactive Protein (hs-CRP).",
    "category": "Heart Tests",
    "price": 1499,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "Complete Lipid Profile (7 Parameters)",
      "High Sensitivity C-Reactive Protein (hs-CRP)",
      "Serum Homocysteine",
      "Apolipoprotein A1",
      "Apolipoprotein B",
      "Apo B : Apo A1 Ratio"
    ],
    "marker": false
  },
  {
    "id": "test-cardiac-risk-profile-2",
    "name": "Cardiac Risk Profile - 2 (Comprehensive)",
    "description": "The listed measurements include Complete Lipid Profile (7 Parameters) and Lipoprotein (A) [Lp(a)] - Genetic Risk Marker.",
    "category": "Heart Tests",
    "price": 2699,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "Complete Lipid Profile (7 Parameters)",
      "Lipoprotein (A) [Lp(a)] - Genetic Risk Marker",
      "Apolipoprotein A1 & Apolipoprotein B",
      "High-Sensitivity CRP (hs-CRP)",
      "Serum Homocysteine",
      "CPK-MB (Creatine Kinase Cardiac Isoenzyme)"
    ],
    "marker": false
  },
  {
    "id": "test-hs-crp-cardiac",
    "name": "High Sensitivity C-Reactive Protein (hs-CRP)",
    "description": "The listed measurements include High Sensitivity C-Reactive Protein (hs-CRP) Level and AHA/CDC Cardiac Risk Stratification (Low, Average, High Risk).",
    "category": "Heart Tests",
    "price": 399,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "High Sensitivity C-Reactive Protein (hs-CRP) Level",
      "AHA/CDC Cardiac Risk Stratification (Low, Average, High Risk)"
    ],
    "marker": false
  },
  {
    "id": "test-d-dimer-thrombosis",
    "name": "D-DIMER (Thrombosis & Blood Clotting)",
    "description": "The listed measurements include Quantitative D-Dimer Plasma Concentration (FEU).",
    "category": "Heart Tests",
    "price": 699,
    "sampleType": "Blood / Citrate Plasma",
    "testsIncluded": [
      "Quantitative D-Dimer Plasma Concentration (FEU)"
    ],
    "marker": false
  },
  {
    "id": "test-nt-pro-bnp-cardiac",
    "name": "NT-Pro BNP (Heart Failure Biomarker)",
    "description": "The listed measurements include N-Terminal Pro B-Type Natriuretic Peptide (NT-proBNP).",
    "category": "Heart Tests",
    "price": 1399,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "N-Terminal Pro B-Type Natriuretic Peptide (NT-proBNP)"
    ],
    "marker": false
  },
  {
    "id": "test-hba1c-glycated",
    "name": "HbA1c (Glycated Hemoglobin - 3 Month Sugar Average)",
    "description": "The listed measurements include Glycated Hemoglobin (HbA1c %) and Estimated Average Glucose (eAG in mg/dL).",
    "category": "Diabetes Tests",
    "price": 299,
    "sampleType": "Blood Sample (EDTA Whole Blood)",
    "testsIncluded": [
      "Glycated Hemoglobin (HbA1c %)",
      "Estimated Average Glucose (eAG in mg/dL)",
      "Glycemic Status Interpretation (Normal, Prediabetic, Diabetic)"
    ],
    "marker": false
  },
  {
    "id": "test-blood-glucose-fasting-pp",
    "name": "Blood Glucose Fasting & Post Prandial (PP) Duo",
    "description": "The listed measurements include Fasting Blood Sugar (FBS) and Post Prandial Blood Sugar (PPBS 2 Hours Post Meal).",
    "category": "Diabetes Tests",
    "price": 149,
    "sampleType": "Fluoride Blood Samples",
    "testsIncluded": [
      "Fasting Blood Sugar (FBS)",
      "Post Prandial Blood Sugar (PPBS 2 Hours Post Meal)"
    ],
    "marker": false
  },
  {
    "id": "test-tru-diabetes-basic",
    "name": "Tru Diabetes Profile Basic",
    "description": "The listed measurements include HbA1c with Estimated Average Glucose and Fasting Blood Glucose.",
    "category": "Diabetes Tests",
    "price": 799,
    "sampleType": "Blood & Urine Sample",
    "testsIncluded": [
      "HbA1c with Estimated Average Glucose",
      "Fasting Blood Glucose",
      "Serum Creatinine (Kidney Function)",
      "Complete Lipid Profile (Cholesterol & Triglycerides)",
      "Urine Routine for Microalbumin & Sugar"
    ],
    "marker": false
  },
  {
    "id": "test-tru-diabetic-advance",
    "name": "Tru Diabetic Profile Advance",
    "description": "The listed measurements include HbA1c with eAG and Fasting & Post Prandial Glucose.",
    "category": "Diabetes Tests",
    "price": 2799,
    "sampleType": "Blood & Urine Sample",
    "testsIncluded": [
      "HbA1c with eAG",
      "Fasting & Post Prandial Glucose",
      "Fasting Serum Insulin",
      "HOMA-IR Insulin Resistance Index",
      "Urine Microalbumin to Creatinine Ratio (ACR)",
      "Kidney Profile with eGFR",
      "Complete Lipid Profile (7 Parameters)"
    ],
    "marker": false
  },
  {
    "id": "test-homa-insulin-resistance",
    "name": "HOMA Index Insulin Resistance Test",
    "description": "The listed measurements include Fasting Serum Insulin and Fasting Blood Glucose.",
    "category": "Diabetes Tests",
    "price": 649,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "Fasting Serum Insulin",
      "Fasting Blood Glucose",
      "HOMA-IR (Homeostatic Model Assessment of Insulin Resistance)",
      "HOMA-Beta (% Beta-cell function)"
    ],
    "marker": false
  },
  {
    "id": "test-thyroid-total-tft",
    "name": "Thyroid Profile Total (TFT - T3, T4, TSH)",
    "description": "The listed measurements include Total Triiodothyronine (T3) and Total Thyroxine (T4).",
    "category": "Thyroid & Hormones",
    "price": 249,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "Total Triiodothyronine (T3)",
      "Total Thyroxine (T4)",
      "Thyroid Stimulating Hormone (TSH Ultrasensitive)"
    ],
    "marker": false
  },
  {
    "id": "test-free-tft",
    "name": "Free TFT (Free T3, Free T4, TSH Ultrasensitive)",
    "description": "The listed measurements include Free Triiodothyronine (FT3) and Free Thyroxine (FT4).",
    "category": "Thyroid & Hormones",
    "price": 399,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "Free Triiodothyronine (FT3)",
      "Free Thyroxine (FT4)",
      "Ultrasensitive TSH"
    ],
    "marker": false
  },
  {
    "id": "test-thyroid-auto-antibodies",
    "name": "Thyroid Auto Antibodies (Anti-TG & Anti-TPO)",
    "description": "The listed measurements include Anti-Thyroid Peroxidase Antibody (Anti-TPO) and Anti-Thyroglobulin Antibody (Anti-TG).",
    "category": "Thyroid & Hormones",
    "price": 1199,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "Anti-Thyroid Peroxidase Antibody (Anti-TPO)",
      "Anti-Thyroglobulin Antibody (Anti-TG)"
    ],
    "marker": false
  },
  {
    "id": "test-testosterone-panel",
    "name": "Testosterone Panel (Total & Free)",
    "description": "The listed measurements include Total Testosterone and Free Testosterone.",
    "category": "Thyroid & Hormones",
    "price": 1199,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "Total Testosterone",
      "Free Testosterone",
      "Bioavailable Testosterone Calculation",
      "Sex Hormone Binding Globulin (SHBG) Index"
    ],
    "marker": false
  },
  {
    "id": "test-pcos-profile",
    "name": "PCOS Profile (Polycystic Ovary Syndrome Panel)",
    "description": "The listed measurements include Luteinizing Hormone (LH) and Follicle Stimulating Hormone (FSH).",
    "category": "Women's Health",
    "price": 1399,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "Luteinizing Hormone (LH)",
      "Follicle Stimulating Hormone (FSH)",
      "LH to FSH Ratio Calculation",
      "Total Testosterone",
      "Fasting Serum Insulin",
      "Fasting Blood Glucose",
      "Prolactin (PRL)"
    ],
    "marker": false
  },
  {
    "id": "test-pcod-profile",
    "name": "PCOD Profile (Comprehensive Ovary & Metabolic Evaluation)",
    "description": "The listed measurements include LH, FSH & LH/FSH Ratio and Prolactin.",
    "category": "Women's Health",
    "price": 1999,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "LH, FSH & LH/FSH Ratio",
      "Prolactin",
      "Estradiol (E2)",
      "Total & Free Testosterone",
      "DHEA-Sulphate (DHEAS)",
      "TSH (Thyroid Stimulating Hormone)",
      "Fasting Blood Sugar & Insulin"
    ],
    "marker": false
  },
  {
    "id": "test-amh-ovarian-reserve",
    "name": "Anti Mullerian Hormone (AMH - Ovarian Egg Reserve)",
    "description": "The listed measurements include Quantitative Serum Anti-Mullerian Hormone (AMH) and Age-matched Ovarian Reserve Nomogram Interpretation.",
    "category": "Women's Health",
    "price": 1099,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "Quantitative Serum Anti-Mullerian Hormone (AMH)",
      "Age-matched Ovarian Reserve Nomogram Interpretation"
    ],
    "marker": false
  },
  {
    "id": "test-fsh-lh-prolactin",
    "name": "FSH, LH & Prolactin Hormonal Triad",
    "description": "The listed measurements include Follicle Stimulating Hormone (FSH) and Luteinizing Hormone (LH).",
    "category": "Women's Health",
    "price": 699,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "Follicle Stimulating Hormone (FSH)",
      "Luteinizing Hormone (LH)",
      "Prolactin (PRL)"
    ],
    "marker": false
  },
  {
    "id": "test-double-marker-first-trimester",
    "name": "Double Marker - First Trimester (Maternal Screen)",
    "description": "The listed measurements include Free Beta HCG and PAPP-A (Pregnancy-Associated Plasma Protein A).",
    "category": "Women's Health",
    "price": 1299,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "Free Beta HCG",
      "PAPP-A (Pregnancy-Associated Plasma Protein A)",
      "Trisomy Risk Assessment Calculation with NT Scan correlation"
    ],
    "marker": false
  },
  {
    "id": "test-triple-marker-second-trimester",
    "name": "Triple Marker - Second Trimester (Maternal Screen)",
    "description": "The listed measurements include Alpha-Fetoprotein (AFP Maternal) and Total Beta HCG.",
    "category": "Women's Health",
    "price": 1399,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "Alpha-Fetoprotein (AFP Maternal)",
      "Total Beta HCG",
      "Unconjugated Estriol (uE3)",
      "Computerized Risk Assessment Report"
    ],
    "marker": false
  },
  {
    "id": "test-amenorrhoea-profile",
    "name": "Amenorrhoea Profile",
    "description": "The listed measurements include Beta HCG (Exclude pregnancy) and Prolactin (PRL).",
    "category": "Women's Health",
    "price": 1599,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "Beta HCG (Exclude pregnancy)",
      "Prolactin (PRL)",
      "FSH (Follicle Stimulating Hormone)",
      "LH (Luteinizing Hormone)",
      "TSH (Thyroid Stimulating Hormone)",
      "Estradiol (E2)"
    ],
    "marker": false
  },
  {
    "id": "test-liver-function-lft",
    "name": "LFT - Liver Function Test (Complete 11 Parameters)",
    "description": "The listed measurements include Total Bilirubin and Direct Bilirubin (Conjugated).",
    "category": "Kidney & Liver",
    "price": 499,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "Total Bilirubin",
      "Direct Bilirubin (Conjugated)",
      "Indirect Bilirubin (Unconjugated)",
      "SGOT / AST (Aspartate Aminotransferase)",
      "SGPT / ALT (Alanine Aminotransferase)",
      "Alkaline Phosphatase (ALP)",
      "Gamma Glutamyl Transferase (GGT)",
      "Total Protein",
      "Serum Albumin",
      "Serum Globulin",
      "Albumin / Globulin (A/G) Ratio"
    ],
    "marker": false
  },
  {
    "id": "test-kidney-profile-kft",
    "name": "Kidney Profile & Electrolytes (Renal Care)",
    "description": "The listed measurements include Serum Creatinine and Blood Urea & Blood Urea Nitrogen (BUN).",
    "category": "Kidney & Liver",
    "price": 379,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "Serum Creatinine",
      "Blood Urea & Blood Urea Nitrogen (BUN)",
      "BUN to Creatinine Ratio",
      "Serum Uric Acid",
      "Serum Calcium",
      "Serum Phosphorus",
      "Serum Sodium (Na+)",
      "Serum Potassium (K+)",
      "Serum Chloride (Cl-)"
    ],
    "marker": false
  },
  {
    "id": "test-creatinine-urea-renal",
    "name": "Serum Creatinine & Blood Urea Duo",
    "description": "The listed measurements include Serum Creatinine and Blood Urea.",
    "category": "Kidney & Liver",
    "price": 299,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "Serum Creatinine",
      "Blood Urea",
      "BUN / Creatinine Ratio",
      "Estimated Glomerular Filtration Rate (eGFR)"
    ],
    "marker": false
  },
  {
    "id": "test-microalbumin-creatinine-acr",
    "name": "Microalbumin Creatinine Ratio - ACR Urine",
    "description": "The listed measurements include Urine Microalbumin Concentration and Urine Creatinine.",
    "category": "Kidney & Liver",
    "price": 499,
    "sampleType": "Spot Urine Sample",
    "testsIncluded": [
      "Urine Microalbumin Concentration",
      "Urine Creatinine",
      "Albumin-to-Creatinine Ratio (ACR)"
    ],
    "marker": false
  },
  {
    "id": "test-urine-routine-complete",
    "name": "Urine Complete Routine & Microscopic (Urinalysis)",
    "description": "The listed measurements include Physical: Color, Transparency, Specific Gravity, pH and Chemical: Protein, Sugar, Ketones, Bilirubin, Urobilinogen, Blood, Nitrite.",
    "category": "Kidney & Liver",
    "price": 99,
    "sampleType": "Urine Sample",
    "testsIncluded": [
      "Physical: Color, Transparency, Specific Gravity, pH",
      "Chemical: Protein, Sugar, Ketones, Bilirubin, Urobilinogen, Blood, Nitrite",
      "Microscopic: Pus Cells (WBC), RBC, Epithelial Cells, Casts, Crystals, Bacteria"
    ],
    "marker": false
  },
  {
    "id": "test-cbc-hemogram-28",
    "name": "CBC - Complete Hemogram Test (28 Parameters)",
    "description": "The listed measurements include Hemoglobin (Hb) and Total RBC Count & Packed Cell Volume (PCV).",
    "category": "Blood & Fevers",
    "price": 199,
    "sampleType": "EDTA Whole Blood Sample",
    "testsIncluded": [
      "Hemoglobin (Hb)",
      "Total RBC Count & Packed Cell Volume (PCV)",
      "RBC Indices (MCV, MCH, MCHC, RDW)",
      "Total Leukocyte Count (TLC / WBC)",
      "Differential Count (Neutrophils, Lymphocytes, Monocytes, Eosinophils, Basophils)",
      "Absolute Neutrophil, Lymphocyte, Monocyte & Eosinophil Counts",
      "Platelet Count & Mean Platelet Volume (MPV)",
      "Erythrocyte Sedimentation Rate (ESR)"
    ],
    "marker": false
  },
  {
    "id": "test-iron-studies-profile",
    "name": "Iron Studies Profile (Iron, TIBC, Transferrin Saturation)",
    "description": "The listed measurements include Serum Iron and Total Iron Binding Capacity (TIBC).",
    "category": "Blood & Fevers",
    "price": 399,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "Serum Iron",
      "Total Iron Binding Capacity (TIBC)",
      "Unsaturated Iron Binding Capacity (UIBC)",
      "Transferrin Saturation Percentage"
    ],
    "marker": false
  },
  {
    "id": "test-anemia-profile-basic",
    "name": "Anemia Profile Basic (Iron Deficiency Anemia)",
    "description": "The listed measurements include Complete Hemogram (CBC 28 Parameters with ESR) and Serum Ferritin (Stored Iron Reserve).",
    "category": "Blood & Fevers",
    "price": 999,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "Complete Hemogram (CBC 28 Parameters with ESR)",
      "Serum Ferritin (Stored Iron Reserve)",
      "Serum Iron",
      "Total Iron Binding Capacity (TIBC)",
      "Transferrin Saturation Percentage"
    ],
    "marker": false
  },
  {
    "id": "test-vitamin-plus-d3-b12",
    "name": "Vitamin Plus (Vitamin B12 & D3 Vital Duo)",
    "description": "The listed measurements include 25-Hydroxy Vitamin D (Total D2 + D3) and Vitamin B12 (Active Cyanocobalamin).",
    "category": "Blood & Fevers",
    "price": 599,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "25-Hydroxy Vitamin D (Total D2 + D3)",
      "Vitamin B12 (Active Cyanocobalamin)"
    ],
    "marker": false
  },
  {
    "id": "test-vitamin-d3-25oh",
    "name": "25 OH Vitamin D (Total D2 + D3)",
    "description": "The listed measurements include 25-OH Vitamin D Total Level and Deficiency, Insufficiency & Sufficiency Classification.",
    "category": "Blood & Fevers",
    "price": 699,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "25-OH Vitamin D Total Level",
      "Deficiency, Insufficiency & Sufficiency Classification"
    ],
    "marker": false
  },
  {
    "id": "test-vitamin-b12",
    "name": "Vitamin B12 (Active Cobalamin)",
    "description": "The listed measurements include Quantitative Vitamin B12 Concentration and Deficiency Range Interpretation.",
    "category": "Blood & Fevers",
    "price": 499,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "Quantitative Vitamin B12 Concentration",
      "Deficiency Range Interpretation"
    ],
    "marker": false
  },
  {
    "id": "test-tropical-fever-pcr",
    "name": "Tropical Fever Profile by PCR",
    "description": "The listed measurements include Dengue Virus Real-time PCR (All 4 Serotypes) and Chikungunya Virus PCR.",
    "category": "Blood & Fevers",
    "price": 4499,
    "sampleType": "Blood Sample (EDTA)",
    "testsIncluded": [
      "Dengue Virus Real-time PCR (All 4 Serotypes)",
      "Chikungunya Virus PCR",
      "Plasmodium species PCR (Malaria Pan & Falciparum)",
      "Salmonella enterica PCR (Typhoid)",
      "Leptospira interrogans PCR"
    ],
    "marker": false
  },
  {
    "id": "test-dengue-ns1-antigen",
    "name": "Dengue NS-1 Antigen Rapid & Platelet Check",
    "description": "The listed measurements include Dengue NS-1 Antigen Rapid Chromatographic Assay and Automated Blood Platelet Count.",
    "category": "Blood & Fevers",
    "price": 399,
    "sampleType": "Blood Sample",
    "testsIncluded": [
      "Dengue NS-1 Antigen Rapid Chromatographic Assay",
      "Automated Blood Platelet Count",
      "Hematocrit (PCV) Level"
    ],
    "marker": false
  },
  {
    "id": "test-malarial-antigen-smear",
    "name": "Malarial Antigen Detection & Peripheral Smear (MP)",
    "description": "The listed measurements include Malarial Antigen Rapid (Pf & Pv) and Peripheral Blood Smear (PBS) for Malarial Parasite.",
    "category": "Blood & Fevers",
    "price": 499,
    "sampleType": "EDTA Blood Sample",
    "testsIncluded": [
      "Malarial Antigen Rapid (Pf & Pv)",
      "Peripheral Blood Smear (PBS) for Malarial Parasite",
      "Parasite Density Index"
    ],
    "marker": false
  },
  {
    "id": "test-typhoid-typhi-dot",
    "name": "Typhoid Fever Profile (Typhi Dot & Widal Test)",
    "description": "The listed measurements include Typhi Dot IgM (Acute Typhoid Indicator) and Typhi Dot IgG.",
    "category": "Blood & Fevers",
    "price": 499,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "Typhi Dot IgM (Acute Typhoid Indicator)",
      "Typhi Dot IgG",
      "Widal Slide & Tube Test (TO, TH, AH, BH Titer)"
    ],
    "marker": false
  },
  {
    "id": "test-senior-vitality-shield",
    "name": "Senior Citizen Vitality & Bone Density Panel",
    "description": "Discuss the purpose of this test with your clinician. A tumour marker result alone cannot confirm or rule out cancer.",
    "category": "Senior Citizen Health",
    "price": 2999,
    "sampleType": "Blood & Urine Sample",
    "testsIncluded": [
      "Serum Calcium, Phosphorus & Uric Acid",
      "Vitamin D3 (25-OH) & Vitamin B12",
      "High-Sensitivity CRP & ESR (Chronic Inflammation)",
      "Electrolyte Panel (Sodium, Potassium, Chloride)",
      "Complete Kidney & Liver Function",
      "Lipid Profile & Glycemic Screen",
      "PSA for Men / CA-125 for Women"
    ],
    "marker": true
  },
  {
    "id": "test-rheumatoid-factor-joint",
    "name": "Rheumatoid Factor (RF) & Anti-CCP Joint Profile",
    "description": "The listed measurements include Rheumatoid Factor (RF Quantitative) and Anti-Cyclic Citrullinated Peptide (Anti-CCP).",
    "category": "Senior Citizen Health",
    "price": 999,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "Rheumatoid Factor (RF Quantitative)",
      "Anti-Cyclic Citrullinated Peptide (Anti-CCP)",
      "Serum Uric Acid (Gout Check)",
      "High Sensitivity CRP (Joint Inflammation)"
    ],
    "marker": false
  },
  {
    "id": "test-ana-screening-ifa",
    "name": "Anti Nuclear Antibodies (ANA Screening by IFA)",
    "description": "The listed measurements include ANA Screening by Indirect Immunofluorescence (IFA) and Antibody Titer & Nuclear Pattern Analysis (Homogeneous, Speckled, Nucleolar).",
    "category": "Senior Citizen Health",
    "price": 499,
    "sampleType": "Blood / Serum Sample",
    "testsIncluded": [
      "ANA Screening by Indirect Immunofluorescence (IFA)",
      "Antibody Titer & Nuclear Pattern Analysis (Homogeneous, Speckled, Nucleolar)"
    ],
    "marker": false
  }
];
