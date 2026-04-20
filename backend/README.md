# Advanced Retina AI Backend

## Features
- CNN Model Simulation (ResNet/EfficientNet ready)
- Grad-CAM Heatmap Placeholder
- Bounding Box Detection
- Severity Scoring System

## Run
pip install -r requirements.txt
python app.py

## API
POST /predict

## Response
{
  "result": "Moderate",
  "confidence": 93.4,
  "severity_score": 2,
  "heatmap": "...",
  "bounding_boxes": [...]
}
