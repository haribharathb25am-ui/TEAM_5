
import pandas as pd
import joblib
import matplotlib.pyplot as plt
import seaborn as sns

from sklearn.model_selection import train_test_split
from sklearn.inspection import permutation_importance

print("\n===== FEATURE EXPLAINABILITY =====")

# 1. Load dataset
df = pd.read_csv("dataset/cleaned_student_data.csv")

TARGET = "synthetic_dropout_label"

df = df.dropna(subset=[TARGET])

df[TARGET] = df[TARGET].astype(str).str.strip().map({
    "Continuing": 0,
    "At Risk / Dropout Outcome": 1
})

df = df.dropna(subset=[TARGET])
df[TARGET] = df[TARGET].astype(int)

# 2. Select features
FEATURES = [
    "attendance_pct",
    "assignment_completion_pct",
    "lms_logins_per_week",
    "class_participation_1_to_5",
    "fee_delay_days",
    "previous_semester_gpa",
    "academic_support_attended",
    "commute_minutes",
    "financial_stress_self_report"
]

X = df[FEATURES]
y = df[TARGET]

# 3. Load trained model
model = joblib.load("dropout_model.pkl")

# 4. Create test data
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

# 5. Calculate permutation importance
print("\nCalculating feature importance...")

importance = permutation_importance(
    model,
    X_test,
    y_test,
    scoring="f1",
    n_repeats=10,
    random_state=42,
    n_jobs=-1
)

# 6. Create importance table
importance_df = pd.DataFrame({
    "Feature": FEATURES,
    "Importance": importance.importances_mean,
    "Std": importance.importances_std
})

importance_df = importance_df.sort_values(
    by="Importance",
    ascending=False
)

print("\nFEATURE IMPORTANCE RESULTS")
print(importance_df.to_string(index=False))

# 7. Save results
importance_df.to_csv(
    "feature_importance.csv",
    index=False
)

# 8. Visualize results
plt.figure(figsize=(10, 6))

sns.barplot(
    data=importance_df,
    x="Importance",
    y="Feature"
)

plt.title("Student Dropout Model - Feature Importance")
plt.xlabel("Mean decrease in F1-score")
plt.ylabel("Student Factors")

plt.tight_layout()

plt.savefig(
    "feature_importance.png",
    dpi=300
)

plt.show()

print("\nFEATURE EXPLAINABILITY COMPLETED!")
print("Saved:")
print("1. feature_importance.csv")
print("2. feature_importance.png")
