# app.py
import sys
import os
import json
import numpy as np
import psycopg2
from psycopg2 import Error
from datetime import datetime
from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle

app = Flask(__name__)

# CORS - Izinkan akses dari Vercel frontend
CORS(app, origins=[
    "http://localhost:5173",
    "http://localhost:5174", 
    "https://strokit-frontend.vercel.app",
    "https://strokit.vercel.app"
])

# ============================================
# KONFIGURASI DATABASE (NeonDB PostgreSQL)
# ============================================

def get_db_connection():
    """Membuat koneksi ke database PostgreSQL (NeonDB)"""
    try:
        # Ambil dari environment variable (Render)
        database_url = os.environ.get('DATABASE_URL')
        
        if database_url:
            # Gunakan URL connection string
            connection = psycopg2.connect(database_url)
        else:
            # Fallback untuk local development
            connection = psycopg2.connect(
                host=os.environ.get('DB_HOST', 'localhost'),
                database=os.environ.get('DB_NAME', 'strokit_db'),
                user=os.environ.get('DB_USER', 'postgres'),
                password=os.environ.get('DB_PASSWORD', ''),
                port=os.environ.get('DB_PORT', '5432')
            )
        return connection
    except Error as e:
        print(f"❌ Error connecting to database: {e}")
        return None

# ============================================
# LOAD MODEL
# ============================================

model = None
feature_names = None
threshold = None
map_function = None

def load_model():
    global model, feature_names, threshold, map_function
    base_dir = os.path.dirname(os.path.abspath(__file__))
    
    print("📦 Loading model...")
    with open(os.path.join(base_dir, 'xgboost_smote_model.pkl'), 'rb') as f:
        model = pickle.load(f)
    
    print("📋 Loading feature names...")
    with open(os.path.join(base_dir, 'feature_names.json'), 'r') as f:
        feature_names = json.load(f)
    
    print("🎯 Loading threshold...")
    with open(os.path.join(base_dir, 'optimal_threshold.json'), 'r') as f:
        threshold = json.load(f)['threshold']
    
    print("🔧 Loading mapping function...")
    from mapping_form_to_features import map_form_to_features
    map_function = map_form_to_features
    
    print(f"✅ Model loaded successfully!")
    print(f"   Features: {len(feature_names)}")
    print(f"   Threshold: {threshold}")
    
    return True

# ============================================
# LOAD MODEL SAAT SERVER START (WAJIB UNTUK RENDER)
# ============================================
load_model()

# ============================================
# ENDPOINT PREDIKSI
# ============================================

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy',
        'model_loaded': model is not None,
        'features_count': len(feature_names) if feature_names else 0
    })

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        print(f"📥 Received data: {data}")
        
        if not data:
            return jsonify({'error': 'No data provided', 'success': False}), 400
        
        input_vector = map_function(data, feature_names)
        X = np.array([input_vector])
        
        prob = model.predict_proba(X)[0][1]
        prediction = 1 if prob >= threshold else 0
        
        prob_float = float(prob)
        prediction_int = int(prediction)
        threshold_float = float(threshold)
        risk_percentage = round(prob_float * 100, 2)
        
        response = {
            'success': True,
            'prediction': prediction_int,
            'risk_percentage': risk_percentage,
            'status': 'Berisiko Stroke' if prediction_int == 1 else 'Tidak Berisiko Stroke',
            'threshold': threshold_float,
            'message': f"Probabilitas risiko stroke: {prob_float*100:.1f}%"
        }
        
        print(f"📤 Response: {response}")
        return jsonify(response)
    
    except Exception as e:
        print(f"❌ Error: {str(e)}")
        return jsonify({'error': str(e), 'success': False}), 500

# ============================================
# ENDPOINT SIMPAN KE DATABASE
# ============================================

@app.route('/save_history', methods=['POST'])
def save_history():
    try:
        data = request.get_json()
        print(f"💾 Saving to database: {data}")
        
        form_data = data.get('form_data', {})
        result = data.get('result', {})
        
        jenis_kelamin = 'Laki-laki' if form_data.get('gender') == 'Male' else 'Perempuan'
        usia = form_data.get('age', 0)
        hipertensi = 'Ya' if form_data.get('hypertension') == 'yes' else 'Tidak'
        penyakit_jantung = 'Ya' if form_data.get('heartDisease') == 'yes' else 'Tidak'
        status_pernikahan = form_data.get('everMarried', '')
        pekerjaan = form_data.get('workType', '')
        tempat_tinggal = 'Perkotaan' if form_data.get('residenceType') == 'Urban' else 'Pedesaan'
        gula_darah = form_data.get('avgGlucoseLevel', 0)
        bmi = form_data.get('bmi', 0)
        status_merokok = form_data.get('smokingStatus', '')
        hasil_prediksi = result.get('status', '')
        probabilitas_risiko = result.get('risk_percentage', 0)
        
        connection = get_db_connection()
        if connection is None:
            return jsonify({'success': False, 'error': 'Database connection failed'}), 500
        
        cursor = connection.cursor()
        
        # PostgreSQL syntax
        insert_query = """
            INSERT INTO riwayat_prediksi (
                jenis_kelamin, usia, hipertensi, penyakit_jantung, 
                status_pernikahan, pekerjaan, tempat_tinggal, 
                gula_darah, bmi, status_merokok, hasil_prediksi, probabilitas_risiko
            ) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
        """
        
        values = (
            jenis_kelamin, usia, hipertensi, penyakit_jantung,
            status_pernikahan, pekerjaan, tempat_tinggal,
            gula_darah, bmi, status_merokok, hasil_prediksi, probabilitas_risiko
        )
        
        cursor.execute(insert_query, values)
        connection.commit()
        
        cursor.close()
        connection.close()
        
        print(f"✅ Data saved successfully!")
        
        return jsonify({
            'success': True,
            'message': 'Data berhasil disimpan ke database'
        })
        
    except Exception as e:
        print(f"❌ Error saving to database: {str(e)}")
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/get_history', methods=['GET'])
def get_history():
    try:
        connection = get_db_connection()
        if connection is None:
            return jsonify({'success': False, 'error': 'Database connection failed'}), 500
        
        cursor = connection.cursor()
        cursor.execute("SELECT * FROM riwayat_prediksi ORDER BY id DESC LIMIT 50")
        rows = cursor.fetchall()
        
        # Get column names
        col_names = [desc[0] for desc in cursor.description]
        results = []
        for row in rows:
            results.append(dict(zip(col_names, row)))
        
        cursor.close()
        connection.close()
        
        return jsonify({
            'success': True,
            'data': results
        })
        
    except Exception as e:
        print(f"❌ Error fetching history: {str(e)}")
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/export_pdf', methods=['POST'])
def export_pdf():
    return jsonify({'success': True, 'message': 'PDF export will be available soon'})

# ============================================
# RUN SERVER (Hanya untuk local development)
# ============================================
if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    print(f"\n🚀 Starting Flask server...")
    print(f"   Server running at: http://localhost:{port}")
    print("   Health check: http://localhost:5000/health")
    print("\n" + "="*50)
    app.run(host='0.0.0.0', port=port)