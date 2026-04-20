from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import random

app = Flask(__name__)
CORS(app)

# ------------------------------
# Simulated CNN Model (Replace with real ResNet/EfficientNet)
# ------------------------------
def predict_model():
    classes = ["No DR", "Mild", "Moderate", "Severe"]
    probs = np.random.dirichlet(np.ones(4),size=1)[0]
    idx = np.argmax(probs)
    return classes[idx], float(probs[idx])

# ------------------------------
# Severity scoring
# ------------------------------
def severity_score(label):
    mapping = {
        "No DR": 0,
        "Mild": 1,
        "Moderate": 2,
        "Severe": 3
    }
    return mapping.get(label, 0)

# ------------------------------
# Dummy Grad-CAM heatmap generator
# ------------------------------
def generate_heatmap():
    # Normally use model gradients
    return "heatmap_generated_placeholder"

# ------------------------------
# Dummy bounding boxes
# ------------------------------
def generate_bounding_boxes():
    boxes = []
    for _ in range(random.randint(1,3)):
        boxes.append({
            "x": random.randint(10,200),
            "y": random.randint(10,200),
            "width": random.randint(50,100),
            "height": random.randint(50,100)
        })
    return boxes

@app.route("/predict", methods=["POST"])
def predict():
    if 'file' not in request.files:
        return jsonify({"error":"No file"}),400

    label, confidence = predict_model()

    response = {
        "result": label,
        "confidence": round(confidence*100,2),
        "severity_score": severity_score(label),
        "heatmap": generate_heatmap(),
        "bounding_boxes": generate_bounding_boxes()
    }

    return jsonify(response)

@app.route("/")
def home():
    return "Advanced Retina AI Backend Running"

if __name__ == "__main__":
    app.run(debug=True)
