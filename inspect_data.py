
import pandas as pd

file_path = "dataset/engineering_student_dropout_dataset_5000.xlsx"

# Read Excel workbook
excel = pd.ExcelFile(file_path)

print("\nAVAILABLE SHEETS:")
print(excel.sheet_names)

# Load Students sheet
df = pd.read_excel(file_path, sheet_name="Students")

print("\nDATASET PREVIEW:")
print(df.head())

print("\nDATASET SHAPE:")
print(df.shape)

print("\nCOLUMN NAMES:")
print(df.columns.tolist())

print("\nMISSING VALUES:")
print(df.isnull().sum())

print("\nDATA TYPES:")
print(df.dtypes)

print("\nDROPOUT DISTRIBUTION:")
print(df["synthetic_dropout_next_semester"].value_counts())
