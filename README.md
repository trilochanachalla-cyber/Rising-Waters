# 🌊 Rising Waters

> **Rising Waters** is a machine learning-powered flood prediction system that estimates flood risk using meteorological data. The project combines a Flask backend, a React + Vite frontend, and a complete ML pipeline for preprocessing, training, evaluation, and prediction.

---

# Table of Contents
- Overview
- Features
- Tech Stack
- Project Structure
- Architecture
- Installation
- Backend Setup
- Frontend Setup
- Machine Learning Pipeline
- API Documentation
- Training Artifacts
- Development Notes
- Common Commands
- Future Improvements
- Contributing
- License
- Contact

---

# Overview

The application predicts whether flood conditions are likely based on environmental parameters including rainfall, humidity, temperature, cloud visibility, and cloud cover.

It includes:

- Flask web application
- REST API
- React + Vite frontend
- Complete ML training pipeline
- Saved trained model artifacts
- Dataset and visualization support

---

# Features

- ✅ Flood prediction using a trained ML model
- ✅ Interactive web interface
- ✅ REST API (`/api/predict`)
- ✅ Data preprocessing pipeline
- ✅ Model training & retraining
- ✅ Hyperparameter tuning support
- ✅ Saved preprocessing and model artifacts
- ✅ Visualization outputs
- ✅ React frontend scaffold

---

# Tech Stack

## Backend
- Python
- Flask
- Pandas
- NumPy
- Scikit-learn
- Joblib

## Frontend
- React 19
- TypeScript
- Vite
- Tailwind CSS
- TanStack Router

---

# Project Structure

```text
.
├── app.py
├── prepare_data.py
├── train_models.py
├── tune_dataset.py
├── floods.save
├── transform.save
├── flood_dataset.xlsx
├── templates/
├── static/
├── public/
├── src/
└── README.md
```

---

# Architecture

Dataset → Data Preparation → Feature Transformation → Model Training → Model Saving → Flask API → React UI / API Clients

---

# Installation

## Clone

```bash
git clone https://github.com/trilochanachalla-cyber/Rising-Waters.git
cd Rising-Waters
```

---

# Backend Setup

## Create Virtual Environment

### Windows

```bash
python -m venv .venv
.venv\Scripts\activate
```

### Linux/macOS

```bash
python -m venv .venv
source .venv/bin/activate
```

## Install Dependencies

```bash
pip install flask pandas numpy scikit-learn joblib
```

(Optional) Generate requirements:

```bash
pip freeze > requirements.txt
```

---

# Machine Learning Pipeline

Prepare data:

```bash
python prepare_data.py
```

Train model:

```bash
python train_models.py
```

Tune model:

```bash
python tune_dataset.py
```

Generated artifacts:

- `floods.save`
- `transform.save`

---

# Run Backend

```bash
python app.py
```

Default URL:

```
http://127.0.0.1:5000
```

---

# Frontend Setup

Using npm:

```bash
npm install
npm run dev
npm run build
npm run preview
```

Using Bun:

```bash
bun install
bun run dev
```

---

# API Documentation

## POST `/api/predict`

Example request

```json
{
  "annual_rainfall":100,
  "cloud_visibility":20,
  "seasonal_rainfall":50,
  "temperature":28,
  "humidity":80,
  "cloud_cover":"High"
}
```

Example response

```json
{
  "prediction":"Flood",
  "prediction_code":0,
  "flood_probability":0.94
}
```

Example curl

```bash
curl -X POST http://127.0.0.1:5000/api/predict \
-H "Content-Type: application/json" \
-d '{"annual_rainfall":100,"cloud_visibility":20,"seasonal_rainfall":50,"temperature":28,"humidity":80,"cloud_cover":"High"}'
```

---

# Training Artifacts

| File | Purpose |
|------|---------|
| floods.save | Trained ML model |
| transform.save | Preprocessing pipeline |
| flood_dataset.xlsx | Dataset |
| descriptive_analysis.txt | Dataset analysis |

---

# Development Notes

- Add `requirements.txt` or `pyproject.toml`
- Configure CORS or Vite proxy when running frontend separately
- Retrain the model after changing preprocessing or features
- Keep frontend inputs synchronized with backend model inputs

---

# Common Commands

```bash
python prepare_data.py
python train_models.py
python app.py
```

```bash
npm install
npm run dev
```

---

# Future Improvements

- Docker support
- CI/CD
- Authentication
- Model monitoring
- Better visual analytics
- Cloud deployment

---

# Contributing

1. Fork the repository.
2. Create a feature branch.
3. Commit changes.
4. Push the branch.
5. Open a Pull Request.

---

# License

No license is currently included. Add a LICENSE file before public distribution.

---

# Contact

**GitHub:** https://github.com/trilochanachalla-cyber

Repository Owner: **trilochanachalla-cyber**
