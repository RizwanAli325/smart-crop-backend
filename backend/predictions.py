from ml_service import predict_crop


def get_prediction(features):
    """Convert model output into the JSON values used by the mobile app."""
    crop, confidence = predict_crop(features)
    return {
        "crop": crop,
        "confidence": confidence,
    }
