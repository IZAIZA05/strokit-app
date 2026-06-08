# mapping_form_to_features.py
import json
import os

def load_feature_names():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    with open(os.path.join(base_dir, 'feature_names.json'), 'r') as f:
        return json.load(f)

FEATURE_NAMES = load_feature_names()

def map_form_to_features(form_data, feature_names=None):
    if feature_names is None:
        feature_names = FEATURE_NAMES
    
    gender_encoded = 1 if form_data.get('gender') == 'Male' else 0
    hypertension_encoded = 1 if form_data.get('hypertension') == 'yes' else 0
    heart_disease_encoded = 1 if form_data.get('heartDisease') == 'yes' else 0
    ever_married_encoded = 1 if form_data.get('everMarried') == 'Married' else 0
    residence_encoded = 1 if form_data.get('residenceType') == 'Urban' else 0
    
    work_type = form_data.get('workType', '')
    work_type_Private = 1 if work_type == 'Private' else 0
    work_type_Self_employed = 1 if work_type == 'Self-employed' else 0
    work_type_Govt_job = 1 if work_type == 'Govt_job' else 0
    work_type_children = 1 if work_type == 'children' else 0
    work_type_Never_worked = 1 if work_type == 'Never_worked' else 0
    
    smoking = form_data.get('smokingStatus', '')
    smoking_never_smoked = 1 if smoking == 'never smoked' else 0
    smoking_formerly_smoked = 1 if smoking == 'formerly smoked' else 0
    smoking_smokes = 1 if smoking == 'smokes' else 0
    smoking_Unknown = 1 if smoking == 'Unknown' else 0
    
    age = float(form_data.get('age', 0))
    avg_glucose_level = float(form_data.get('avgGlucoseLevel', 0))
    bmi = float(form_data.get('bmi', 0))
    
    feature_dict = {
        'gender': gender_encoded,
        'age': age,
        'hypertension': hypertension_encoded,
        'heart_disease': heart_disease_encoded,
        'ever_married': ever_married_encoded,
        'work_type_Private': work_type_Private,
        'work_type_Self-employed': work_type_Self_employed,
        'work_type_Govt_job': work_type_Govt_job,
        'work_type_children': work_type_children,
        'work_type_Never_worked': work_type_Never_worked,
        'Residence_type': residence_encoded,
        'avg_glucose_level': avg_glucose_level,
        'bmi': bmi,
        'smoking_status_formerly smoked': smoking_formerly_smoked,
        'smoking_status_never smoked': smoking_never_smoked,
        'smoking_status_smokes': smoking_smokes,
        'smoking_status_Unknown': smoking_Unknown
    }
    
    return [feature_dict.get(fname, 0) for fname in feature_names]