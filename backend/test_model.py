# test_model.py
import pickle
import json
import numpy as np
from mapping_form_to_features import map_form_to_features

# Load model
with open('xgboost_smote_model.pkl', 'rb') as f:
    model = pickle.load(f)

with open('feature_names.json', 'r') as f:
    feature_names = json.load(f)

with open('optimal_threshold.json', 'r') as f:
    threshold = json.load(f)['threshold']

# Test data
test_form = {
    'gender': 'Male',
    'age': 55,
    'hypertension': 'no',
    'heartDisease': 'yes',
    'everMarried': 'Married',
    'workType': 'Private',
    'residenceType': 'Urban',
    'avgGlucoseLevel': 120.5,
    'bmi': 28.3,
    'smokingStatus': 'smokes'
}

input_vector = map_form_to_features(test_form, feature_names)
X = np.array([input_vector])
prob = model.predict_proba(X)[0][1]
pred = 1 if prob >= threshold else 0

print(f"Probabilitas: {prob:.4f} ({prob*100:.1f}%)")
print(f"Prediksi: {'BERISIKO STROKE' if pred == 1 else 'TIDAK BERISIKO'}")
print("✅ Test berhasil!")
