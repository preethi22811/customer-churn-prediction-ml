import sys
import json
import joblib
import pandas as pd
import warnings
import os

warnings.filterwarnings('ignore')

def predict():
    try:
        # Load exactly 1 argument (the JSON string describing the customer)
        if len(sys.argv) < 2:
            raise ValueError("No input data provided. Expecting JSON string.")
        
        input_json = sys.argv[1]
        data = json.loads(input_json)
        
        # Load artifacts
        model_path = os.path.join(os.path.dirname(__file__), 'churn_model.pkl')
        if not os.path.exists(model_path):
            raise FileNotFoundError("Model file churn_model.pkl not found. Run train_model.py first.")
            
        artifacts = joblib.load(model_path)
        model = artifacts['model']
        scaler = artifacts['scaler']
        label_encoders = artifacts['label_encoders']
        target_encoder = artifacts['target_encoder']
        feature_cols = artifacts['features']
        
        # Format input data
        df = pd.DataFrame([data])
        
        # Preprocess input data identically to training
        for col, le in label_encoders.items():
            if col in df.columns:
                # Handle unseen labels carefully: assuming inputs are valid from frontend drop-downs
                # but if an unseen label appears, standard labelencoder will fail. 
                # For safety, transform valid, or handle errors
                try:
                    df[col] = le.transform(df[col])
                except ValueError:
                    # In case an invalid string comes from frontend dropdown
                    df[col] = le.transform([le.classes_[0]]) # default to first class
                    
        num_cols = ['Age', 'Tenure', 'Monthly Charges']
        df[num_cols] = scaler.transform(df[num_cols])
        
        # Ensure column order matches training out of safety
        df = df[feature_cols]
        
        # Predict
        prediction_encoded = model.predict(df)[0]
        prediction_prob = model.predict_proba(df)[0]
        
        # Format prediction output
        churn_prediction = target_encoder.inverse_transform([prediction_encoded])[0]
        probability_score = prediction_prob[list(target_encoder.classes_).index('Yes')]
        
        result = {
            "churnPrediction": churn_prediction,
            "probabilityScore": round(float(probability_score), 4)
        }
        
        # Return valid JSON to stdout
        print(json.dumps(result))

    except Exception as e:
        error_result = {
            "error": str(e)
        }
        print(json.dumps(error_result))
        sys.exit(1)

if __name__ == "__main__":
    predict()
