
import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer

from sklearn.ensemble import RandomForestClassifier
from sklearn.tree import DecisionTreeClassifier
from sklearn.linear_model import LogisticRegression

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

# ==========================================
# 1. LOAD CLEANED DATASET
# ==========================================

print("\nLoading student dataset...")

df = pd.read_csv("dataset/cleaned_student_data.csv")

print("Dataset loaded:", df.shape)


# ==========================================
# 2. TARGET ENCODING
# ==========================================

TARGET = "synthetic_dropout_label"

df = df.dropna(subset=[TARGET])

# Convert text labels into numerical values
df[TARGET] = df[TARGET].astype(str).str.strip().map({
    "Continuing": 0,
    "At Risk / Dropout Outcome": 1
})

# Remove unknown target labels
df = df.dropna(subset=[TARGET])

df[TARGET] = df[TARGET].astype(int)

print("\nTARGET DISTRIBUTION:")
print(df[TARGET].value_counts())


# ==========================================
# 3. FEATURE SELECTION
# ==========================================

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

# Check required features
missing_features = [
    col for col in FEATURES if col not in df.columns
]

if missing_features:
    raise ValueError(
        f"Missing required features: {missing_features}"
    )

X = df[FEATURES].copy()
y = df[TARGET]

print("\nSELECTED FEATURES:")
print(FEATURES)

print("\nFEATURE DATA:")
print(X.head())


# ==========================================
# 4. IDENTIFY DATA TYPES
# ==========================================

numeric_cols = X.select_dtypes(
    include=["number"]
).columns.tolist()

categorical_cols = X.select_dtypes(
    exclude=["number"]
).columns.tolist()

print("\nNUMERICAL FEATURES:", numeric_cols)
print("\nCATEGORICAL FEATURES:", categorical_cols)


# ==========================================
# 5. DATA PREPROCESSING
# ==========================================

numeric_pipeline = Pipeline([
    ("imputer", SimpleImputer(strategy="median"))
])

categorical_pipeline = Pipeline([
    ("imputer", SimpleImputer(strategy="most_frequent")),
    ("encoder", OneHotEncoder(handle_unknown="ignore"))
])

preprocessor = ColumnTransformer([
    ("numeric", numeric_pipeline, numeric_cols),
    ("categorical", categorical_pipeline, categorical_cols)
])


# ==========================================
# 6. TRAIN TEST SPLIT
# ==========================================

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

print("\nTRAINING RECORDS:", len(X_train))
print("TESTING RECORDS:", len(X_test))


# ==========================================
# 7. DEFINE ML ALGORITHMS
# ==========================================

models = {

    "Logistic Regression": LogisticRegression(
        max_iter=1000,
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
        n_estimators=200,
        max_depth=10,
        min_samples_leaf=2,
        class_weight="balanced",
        random_state=42,
        n_jobs=-1
    )
}


# ==========================================
# 8. TRAIN AND EVALUATE MODELS
# ==========================================

results = []
trained_models = {}

for name, classifier in models.items():

    print(f"\nTraining {name}...")

    pipeline = Pipeline([
        ("preprocessor", preprocessor),
        ("classifier", classifier)
    ])

    # Train model
    pipeline.fit(X_train, y_train)

    # Predict
    predictions = pipeline.predict(X_test)

    probabilities = pipeline.predict_proba(
        X_test
    )[:, 1]

    # Evaluation
    accuracy = accuracy_score(
        y_test, predictions
    )

    precision = precision_score(
        y_test, predictions, zero_division=0
    )

    recall = recall_score(
        y_test, predictions, zero_division=0
    )

    f1 = f1_score(
        y_test, predictions, zero_division=0
    )

    roc_auc = roc_auc_score(
        y_test, probabilities
    )

    pr_auc = average_precision_score(
        y_test, probabilities
    )

    results.append({
        "Model": name,
        "Accuracy": accuracy,
        "Precision": precision,
        "Recall": recall,
        "F1 Score": f1,
        "ROC AUC": roc_auc,
        "PR AUC": pr_auc
    })

    trained_models[name] = pipeline

    print(f"{name} completed!")


# ==========================================
# 9. MODEL COMPARISON
# ==========================================

results_df = pd.DataFrame(results)

print("\n====================================")
print("       ML MODEL COMPARISON")
print("====================================")

print(
    results_df.to_string(
        index=False,
        formatters={
            col: "{:.4f}".format
            for col in [
                "Accuracy", "Precision", "Recall",
                "F1 Score", "ROC AUC", "PR AUC"
            ]
        }
    )
)


# ==========================================
# 10. SELECT BEST MODEL
# ==========================================

best_name = results_df.loc[
    results_df["F1 Score"].idxmax(),
    "Model"
]

best_model = trained_models[best_name]

print("\nBEST MODEL:", best_name)


# ==========================================
# 11. BEST MODEL REPORT
# ==========================================

best_predictions = best_model.predict(X_test)

print("\nCLASSIFICATION REPORT:")
print(
    classification_report(
        y_test,
        best_predictions,
        target_names=[
            "Continuing",
            "At Risk / Dropout Outcome"
        ],
        zero_division=0
    )
)

print("\nCONFUSION MATRIX:")
print(
    confusion_matrix(
        y_test,
        best_predictions
    )
)


# ==========================================
# 12. SAVE BEST MODEL
# ==========================================

joblib.dump(
    best_model,
    "dropout_model.pkl"
)

print("\n====================================")
print("       TRAINING COMPLETED")
print("====================================")

print("Best Model:", best_name)
print("Saved File: dropout_model.pkl")

print("\nAll models trained successfully!")
