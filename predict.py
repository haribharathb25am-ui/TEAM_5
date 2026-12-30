
import pandas as pd
import joblib
import json
import os

# =====================================
# 1. LOAD TRAINED MODEL
# =====================================

MODEL_PATH = "dropout_model.pkl"
THRESHOLD_PATH = "risk_thresholds.json"

model = joblib.load(MODEL_PATH)

with open(THRESHOLD_PATH, "r") as file:
    config = json.load(file)

threshold = config["threshold"]

print("ML model loaded successfully!")


# =====================================
# 2. STUDENT PREDICTION FUNCTION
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


def predict_student(student_data):

    # Validate required features
    missing = [
        feature for feature in FEATURES
        if feature not in student_data
    ]

    if missing:
        raise ValueError(
            f"Missing student features: {missing}"
        )

    # Prepare input
    student_df = pd.DataFrame([
        {feature: student_data[feature] for feature in FEATURES}
    ])

    # Predict probability
    probability = model.predict_proba(student_df)[0][1]

    # Classify risk
    if probability >= threshold:
        risk_level = "High"
    else:
        risk_level = "Low"

    return {
        "risk_level": risk_level,
        "risk_probability": round(float(probability * 100), 2),
        "model_name": config["best_model"]
    }


# =====================================
# 3. TEST PREDICTION
# =====================================

if __name__ == "__main__":

    student = {
        "attendance_pct": 58,
        "assignment_completion_pct": 50,
        "lms_logins_per_week": 3,
        "class_participation_1_to_5": 2,
        "fee_delay_days": 30,
        "previous_semester_gpa": 5.5,
        "academic_support_attended": "No",
        "commute_minutes": 60,
        "financial_stress_self_report": "High"
    }

    result = predict_student(student)

    print("\nSTUDENT RISK PREDICTION")
    print("-------------------------")

    for key, value in result.items():
        print(f"{key}: {value}")
