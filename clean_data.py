
import pandas as pd

# Load original dataset
file_path = "dataset/engineering_student_dropout_dataset_5000.xlsx"

df = pd.read_excel(file_path, sheet_name="Students")

print("Original dataset:", df.shape)

# 1. Remove duplicate records
df = df.drop_duplicates()

# 2. Remove personal information and identifiers
remove_columns = [
    "father_name",
    "date_of_birth",
    "college_email",
    "phone_demo",
    "father_phone_demo"
]

df = df.drop(
    columns=remove_columns,
    errors="ignore"
)

# 3. Remove columns with excessive missing values
if "scholarship_status" in df.columns:
    df = df.drop(columns=["scholarship_status"])

# 4. Remove precomputed risk indicators
leakage_columns = [
    "rule_based_risk_score_0_to_100",
    "rule_based_risk_level",
    "synthetic_dropout_next_semester"
]

df = df.drop(
    columns=leakage_columns,
    errors="ignore"
)

# 5. Validate important numerical columns
if "attendance_pct" in df.columns:
    df = df[
        df["attendance_pct"].between(0, 100)
    ]

if "previous_semester_gpa" in df.columns:
    df = df[
        df["previous_semester_gpa"].between(0, 10)
    ]

# 6. Save cleaned dataset
df.to_csv(
    "dataset/cleaned_student_data.csv",
    index=False
)

print("\nCLEANING COMPLETED")
print("Cleaned dataset:", df.shape)
print("\nMissing values:")
print(df.isnull().sum())

print("\nCleaned file saved!")
