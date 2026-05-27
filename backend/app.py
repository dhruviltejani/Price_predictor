from flask import Flask, request, jsonify
from flask_cors import CORS

import pandas as pd
import joblib

app = Flask(__name__)

CORS(app)

# ==========================================
# LOAD TRAINED MODEL
# ==========================================

model = joblib.load("mumbai_rf.pkl")

# ==========================================
# PREDICTION API
# ==========================================

@app.route("/predict", methods=["POST"])
def predict():

    data = request.json

    print("\nReceived Data:")
    print(data)

    # Create DataFrame
    input_data = pd.DataFrame([{
        "locality": data["locality"],
        "area": float(data["area"]),
        "bedrooms": int(data["bedrooms"]),
        "bathrooms": int(data["bathrooms"]),
        "balcony": int(data["balcony"]),
        "parking": data["parking"],
        "furnishing": data["furnishing"],
        "age": int(data["age"])
    }])

    # Predict
    prediction = model.predict(input_data)[0]

    return jsonify({
        "predicted_price": round(prediction)
    })

# ==========================================
# RUN SERVER
# ==========================================

if __name__ == "__main__":
    app.run(debug=True)