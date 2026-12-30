
import pandas as pd
import joblib
import matplotlib.pyplot as plt
import seaborn as sns

from sklearn.model_selection import train_test_split
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    roc_auc_score,
    average_precision_score,
    classification_report,
    confusion_matrix
)

# =====================================
# 1. LOAD DATASET AND TRAINED MODEL
# =====================================

print("\nLoading dataset and trained model...")

df = pd.read_csv("dataset/cleaned_student_data.csv")

model = joblib.load("dropout_model.pkl")

TARGET = "synthetic_dropout_label"

df = df.dropna(subset=[TARGET])

df[TARGET] = df[TARGET].astype(str).str.strip().map({
    "Continuing": 0,
    "At Risk / Dropout Outcome": 1
})

df = df.dropna(subset=[TARGET])
df[TARGET] = df[TARGET].astype(int)

# =====================================
# 2. SELECT FEATURES
# =====================================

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

# =====================================
# 3. SPLIT DATA
# =====================================

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

# =====================================
# 4. PREDICTIONS
# =====================================

print("\nEvaluating trained model...")

predictions = model.predict(X_test)

probabilities = model.predict_proba(X_test)[:, 1]

# =====================================
# 5. EVALUATION METRICS
# =====================================

accuracy = accuracy_score(y_test, predictions)

precision = precision_score(
    y_test, predictions, zero_division=0
)

recall = recall_score(
    y_test, predictions, zero_division=0
)

f1 = f1_score(
    y_test, predictions, zero_division=0
)

roc_auc = roc_auc_score(y_test, probabilities)

pr_auc = average_precision_score(y_test, probabilities)

print("\n===================================")
print("       FINAL MODEL EVALUATION")
print("===================================")

print(f"Accuracy  : {accuracy:.4f}")
print(f"Precision : {precision:.4f}")
print(f"Recall    : {recall:.4f}")
print(f"F1 Score  : {f1:.4f}")
print(f"ROC-AUC   : {roc_auc:.4f}")
print(f"PR-AUC    : {pr_auc:.4f}")

# =====================================
# 6. CLASSIFICATION REPORT
# =====================================

print("\nCLASSIFICATION REPORT")

report = classification_report(
    y_test,
    predictions,
    target_names=[
        "Continuing",
        "At Risk / Dropout Outcome"
    ],
    zero_division=0
)

print(report)

with open("classification_report.txt", "w") as file:
    file.write(report)

# =====================================
# 7. CONFUSION MATRIX
# =====================================

cm = confusion_matrix(y_test, predictions)

print("\nCONFUSION MATRIX")
print(cm)

plt.figure(figsize=(7, 5))

sns.heatmap(
    cm,
    annot=True,
    fmt="d",
    cmap="Blues",
    xticklabels=["Continuing", "At Risk"],
    yticklabels=["Continuing", "At Risk"]
)

plt.title("Student Dropout Prediction - Confusion Matrix")
plt.xlabel("Predicted")
plt.ylabel("Actual")

plt.tight_layout()
plt.savefig("confusion_matrix.png", dpi=300)
plt.show()

# =====================================
# 8. SAVE EVALUATION RESULTS
# =====================================

results = pd.DataFrame([{
    "Accuracy": accuracy,
    "Precision": precision,
    "Recall": recall,
    "F1 Score": f1,
    "ROC AUC": roc_auc,
    "PR AUC": pr_auc
}])

results.to_csv(
    "model_evaluation_results.csv",
    index=False
)

print("\n===================================")
print("       EVALUATION COMPLETED")
print("===================================")

print("Saved files:")
print("1. classification_report.txt")
print("2. confusion_matrix.png")
print("3. model_evaluation_results.csv")

