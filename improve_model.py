
import pandas as pd
import joblib
import json

from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer

from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier

from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    roc_auc_score,
    average_precision_score
)

print("\n========== MODEL IMPROVEMENT ==========")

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

X = df[FEATURES].copy()
y = df[TARGET]

# 3. Split into train, validation and test
X_train, X_test, y_train, y_test = train_test_split(
    X, y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

X_train, X_val, y_train, y_val = train_test_split(
    X_train, y_train,
    test_size=0.20,
    random_state=42,
    stratify=y_train
)

# 4. Preprocessing
numeric_cols = X.select_dtypes(
    include=["number"]
).columns.tolist()

categorical_cols = X.select_dtypes(
    exclude=["number"]
).columns.tolist()

preprocessor = ColumnTransformer([
    ("numeric", SimpleImputer(strategy="median"), numeric_cols),
    ("categorical", Pipeline([
        ("imputer", SimpleImputer(strategy="most_frequent")),
        ("encoder", OneHotEncoder(handle_unknown="ignore"))
    ]), categorical_cols)
])

# 5. Candidate models
models = {
    "Logistic Regression": LogisticRegression(
        max_iter=2000,
        class_weight="balanced",
        random_state=42
    ),

    "Decision Tree": DecisionTreeClassifier(
        max_depth=8,
        min_samples_leaf=5,
        class_weight="balanced",
        random_state=42
    ),

    "Random Forest": RandomForestClassifier(
        n_estimators=300,
        max_depth=10,
        min_samples_leaf=2,
        class_weight="balanced",
        random_state=42,
        n_jobs=-1
    )
}

thresholds = [
    0.30, 0.35, 0.40, 0.45,
    0.50, 0.55, 0.60, 0.65, 0.70
]

results = []
best_f1 = -1
best_model = None
best_name = None
best_threshold = None

# 6. Train and tune on validation data
for name, classifier in models.items():

    print(f"\nTraining {name}...")

    pipeline = Pipeline([
        ("preprocessor", preprocessor),
        ("classifier", classifier)
    ])

    pipeline.fit(X_train, y_train)

    val_probabilities = pipeline.predict_proba(X_val)[:, 1]

    for threshold in thresholds:

        val_predictions = (
            val_probabilities >= threshold
        ).astype(int)

        precision = precision_score(
            y_val, val_predictions, zero_division=0
        )

        recall = recall_score(
            y_val, val_predictions, zero_division=0
        )

        f1 = f1_score(
            y_val, val_predictions, zero_division=0
        )

        results.append({
            "Model": name,
            "Threshold": threshold,
            "Precision": precision,
            "Recall": recall,
            "F1 Score": f1
        })

        if f1 > best_f1:
            best_f1 = f1
            best_model = pipeline
            best_name = name
            best_threshold = threshold

# 7. Display validation comparison
results_df = pd.DataFrame(results)

print("\nVALIDATION RESULTS")
print(
    results_df.sort_values(
        "F1 Score", ascending=False
    ).head(15).to_string(index=False)
)

print("\nBEST MODEL:", best_name)
print("BEST THRESHOLD:", best_threshold)
print("VALIDATION F1:", round(best_f1, 4))

# 8. Evaluate once on untouched test data
test_probabilities = best_model.predict_proba(X_test)[:, 1]

test_predictions = (
    test_probabilities >= best_threshold
).astype(int)

print("\nFINAL TEST RESULTS")
print("--------------------------")

print(
    "Accuracy:",
    round(accuracy_score(y_test, test_predictions), 4)
)

print(
    "Precision:",
    round(precision_score(
        y_test, test_predictions, zero_division=0
    ), 4)
)

print(
    "Recall:",
    round(recall_score(
        y_test, test_predictions, zero_division=0
    ), 4)
)

print(
    "F1 Score:",
    round(f1_score(
        y_test, test_predictions, zero_division=0
    ), 4)
)

print(
    "ROC AUC:",
    round(roc_auc_score(y_test, test_probabilities), 4)
)

print(
    "PR AUC:",
    round(average_precision_score(
        y_test, test_probabilities
    ), 4)
)

# 9. Save improved model and threshold
joblib.dump(best_model, "dropout_model.pkl")

with open("risk_thresholds.json", "w") as file:
    json.dump({
        "best_model": best_name,
        "threshold": best_threshold
    }, file, indent=4)

print("\nIMPROVED MODEL SAVED!")
print("1. dropout_model.pkl")
print("2. risk_thresholds.json")
