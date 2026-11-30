from datetime import datetime
import os

from flask import Flask, jsonify, request
from flask_cors import CORS
from pymongo import MongoClient
import requests

from predictions import get_prediction

app = Flask(__name__)
CORS(app)

@app.route("/", methods=["GET"])
def home():
    return jsonify({"status": "Smart Crop Backend is Running"})

# Use a local MongoDB database unless MONGO_URI is provided.
mongo_uri = os.getenv("MONGO_URI", "mongodb://localhost:27017")
mongo_client = None
predictions_collection = None

try:
    mongo_client = MongoClient(mongo_uri, serverSelectionTimeoutMS=1500)
    mongo_client.admin.command("ping")
    database = mongo_client["smart_crop_db"]
    predictions_collection = database["predictions"]
except Exception:
    print("MongoDB is unavailable. Prediction API will run without history storage.")

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json(silent=True) or {}
    required_fields = ["N", "P", "K", "temperature", "humidity", "ph", "rainfall"]

    missing = [field for field in required_fields if field not in data]
    if missing:
        return jsonify({"error": f"Missing fields: {', '.join(missing)}"}), 400

    try:
        features = {field: float(data[field]) for field in required_fields}
    except (TypeError, ValueError):
        return jsonify({"error": "All values must be numbers"}), 400

    result = get_prediction(features)

    record = {
        **features,
        "crop": result["crop"],
        "confidence": result["confidence"],
        "date": datetime.utcnow(),
    }
    if predictions_collection is not None:
        try:
            predictions_collection.insert_one(record)
        except Exception:
            pass

    return jsonify(result)

@app.route("/history", methods=["GET"])
def history():
    if predictions_collection is None:
        return jsonify([])

    records = list(predictions_collection.find().sort("date", -1).limit(100))
    for record in records:
        record["_id"] = str(record["_id"])
        if isinstance(record.get("date"), datetime):
            record["date"] = record["date"].isoformat()
    return jsonify(records)

@app.route("/weather", methods=["GET"])
def weather():
    city = request.args.get("city", "").strip()
    api_key = os.getenv("OPENWEATHER_API_KEY")
    if not city:
        return jsonify({"error": "City is required"}), 400
    if not api_key:
        return jsonify({"error": "OPENWEATHER_API_KEY is not configured"}), 500

    response = requests.get(
        "https://api.openweathermap.org/data/2.5/weather",
        params={"q": city, "appid": api_key, "units": "metric"},
        timeout=10,
    )
    if not response.ok:
        return jsonify({"error": "Weather service unavailable"}), response.status_code
    return jsonify(response.json())

if __name__ == "__main__":
    port = int(os.getenv("PORT", 5000))
    app.run(host="0.0.0.0", port=port)