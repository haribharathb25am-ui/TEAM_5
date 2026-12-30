
import pandas as pd

df = pd.read_csv("dataset/cleaned_student_data.csv")

print("\nDATASET SHAPE:")
print(df.shape)

print("\nAVAILABLE FEATURES:")
for column in df.columns:
    print(column)

print("\nTARGET DISTRIBUTION:")
print(df["synthetic_dropout_label"].value_counts())

print("\nTARGET PERCENTAGES:")
print(
    df["synthetic_dropout_label"]
    .value_counts(normalize=True) * 100
)
