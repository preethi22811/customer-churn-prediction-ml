import pandas as pd
import numpy as np
import os
import joblib
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report
import warnings
warnings.filterwarnings('ignore')

# Function to generate a synthetic dataset if it doesn't exist
def generate_synthetic_data(filepath, num_samples=2000):
    np.random.seed(42)
    # Define features
    ages = np.random.randint(18, 80, num_samples)
    tenures = np.random.randint(0, 72, num_samples) # months
    monthly_charges = np.random.uniform(20.0, 120.0, num_samples)
    
    contract_types = np.random.choice(['Month-to-month', 'One year', 'Two year'], num_samples, p=[0.55, 0.25, 0.2])
    internet_services = np.random.choice(['DSL', 'Fiber optic', 'No'], num_samples, p=[0.35, 0.44, 0.21])
    payment_methods = np.random.choice(['Electronic check', 'Mailed check', 'Bank transfer (automatic)', 'Credit card (automatic)'], num_samples)

    # Simple logic to define churn:
    # High churn logic: Month-to-month contract, low tenure, high monthly charges, Fiber optic
    churn_prob = np.zeros(num_samples)
    
    for i in range(num_samples):
        prob = 0.1
        if contract_types[i] == 'Month-to-month':
            prob += 0.3
        if tenures[i] < 12:
            prob += 0.2
        if internet_services[i] == 'Fiber optic':
            prob += 0.15
        if monthly_charges[i] > 70:
            prob += 0.15
        
        # Max probability cap
        prob = min(0.95, prob)
        churn_prob[i] = prob

    churn = ['Yes' if np.random.random() < p else 'No' for p in churn_prob]
    
    df = pd.DataFrame({
        'Age': ages,
        'Tenure': tenures,
        'Monthly Charges': monthly_charges,
        'Contract Type': contract_types,
        'Internet Service': internet_services,
        'Payment Method': payment_methods,
        'Churn': churn
    })
    
    os.makedirs(os.path.dirname(filepath), exist_ok=True)
    df.to_csv(filepath, index=False)
    print(f"Synthetic dataset created at {filepath} with {num_samples} records.")
    return df

if __name__ == "__main__":
    dataset_path = '../dataset/customer_churn.csv'
    
    print("Loading data...")
    if not os.path.exists(dataset_path):
        print("Dataset not found. Generating synthetic data...")
        df = generate_synthetic_data(dataset_path)
    else:
        df = pd.read_csv(dataset_path)

    print("Preprocessing data...")
    
    # Separate features and target
    X = df.drop('Churn', axis=1)
    y = df['Churn']
    
    # We will use encoders and scalers
    # Label encoding for target
    le_target = LabelEncoder()
    y_encoded = le_target.fit_transform(y)
    
    # Categorical columns
    cat_cols = ['Contract Type', 'Internet Service', 'Payment Method']
    num_cols = ['Age', 'Tenure', 'Monthly Charges']
    
    # Label Encoders dictionary for categorical features
    label_encoders = {}
    for col in cat_cols:
        le = LabelEncoder()
        X[col] = le.fit_transform(X[col])
        label_encoders[col] = le
        
    # Scale numerical features
    scaler = StandardScaler()
    X[num_cols] = scaler.fit_transform(X[num_cols])
    
    print("Training model...")
    # Train Test Split
    X_train, X_test, y_train, y_test = train_test_split(X, y_encoded, test_size=0.2, random_state=42)
    
    # Model
    model = RandomForestClassifier(n_estimators=100, random_state=42, class_weight='balanced')
    model.fit(X_train, y_train)
    
    # Evaluate
    y_pred = model.predict(X_test)
    print(f"Accuracy: {accuracy_score(y_test, y_pred):.4f}")
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred, target_names=le_target.classes_))
    
    # Save the artifacts
    print("Saving model and preprocessors to churn_model.pkl...")
    artifacts = {
        'model': model,
        'scaler': scaler,
        'label_encoders': label_encoders,
        'target_encoder': le_target,
        'features': X.columns.tolist()
    }
    
    joblib.dump(artifacts, 'churn_model.pkl')
    print("Successfully saved churn_model.pkl!")
