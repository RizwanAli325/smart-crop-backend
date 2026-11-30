import os

import pandas as pd
from sklearn.ensemble import RandomForestClassifier


FEATURE_NAMES = ["N", "P", "K", "temperature", "humidity", "ph", "rainfall"]
MODEL = None


def train_synthetic_model():
    """Provide a small fallback model when the CSV dataset is not installed."""
    rows = [
        [90, 42, 43, 20.9, 82.0, 6.5, 202.0, "Rice"],
        [50, 45, 40, 22.0, 60.0, 6.8, 80.0, "Wheat"],
        [37, 41, 40, 24.0, 65.0, 6.3, 85.0, "Maize"],
        [25, 38, 30, 28.0, 78.0, 6.2, 120.0, "Cotton"],
        [20, 25, 30, 26.0, 70.0, 6.5, 100.0, "Sugarcane"],
    ]
    data = pd.DataFrame(rows, columns=FEATURE_NAMES + ["crop"])
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(data[FEATURE_NAMES], data["crop"])
    return model


def load_model():
    """Train from Crop_recommendation.csv if available, otherwise use fallback data."""
    global MODEL
    if MODEL is not None:
        return MODEL

    dataset_path = os.path.join(os.path.dirname(__file__), "Crop_recommendation.csv")
    if os.path.exists(dataset_path):
        data = pd.read_csv(dataset_path)
        model = RandomForestClassifier(n_estimators=100, random_state=42)
        model.fit(data[FEATURE_NAMES], data["label"])
    else:
        model = train_synthetic_model()

    MODEL = model
    return MODEL


def predict_crop(features):
    """Predict a crop name and confidence percentage using a Random Forest."""
    model = load_model()
    values = [[
        features["N"],
        features["P"],
        features["K"],
        features["temperature"],
        features["humidity"],
        features["ph"],
        features["rainfall"],
    ]]

    predicted_index = model.predict(values)[0]
    probabilities = model.predict_proba(values)[0]
    confidence = round(float(max(probabilities)) * 100)
    return str(predicted_index).title(), confidence
