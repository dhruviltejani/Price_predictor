import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder

from sklearn.metrics import mean_absolute_error
from sklearn.metrics import r2_score

from sklearn.ensemble import RandomForestRegressor
from xgboost import XGBRegressor

# ============================================
# LOAD DATASET
# ============================================

df = pd.read_csv("dataset/mumbai.csv")

print("\nDataset Loaded Successfully")
print(df.head())

# ============================================
# FEATURES & TARGET
# ============================================

X = df.drop("price", axis=1)

y = df["price"]

# ============================================
# CATEGORICAL COLUMNS
# ============================================

categorical_cols = [
    "locality",
    "parking",
    "furnishing"
]

# ============================================
# PREPROCESSOR
# ============================================

preprocessor = ColumnTransformer(
    transformers=[
        (
            "cat",
            OneHotEncoder(handle_unknown="ignore"),
            categorical_cols
        )
    ],
    remainder="passthrough"
)

# ============================================
# TRAIN TEST SPLIT
# ============================================

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)


print("\nTotal Rows:", len(df))
print("Training Rows:", len(X_train))
print("Testing Rows:", len(X_test))

# ====================================================
# RANDOM FOREST MODEL
# ====================================================

rf_pipeline = Pipeline([
    ("preprocessor", preprocessor),

    ("model", RandomForestRegressor(
        n_estimators=300,
        max_depth=20,
        random_state=42
    ))
])

print("\nTraining Random Forest...")

rf_pipeline.fit(X_train, y_train)

rf_predictions = rf_pipeline.predict(X_test)

print("\n========== RANDOM FOREST ==========")

print(
    "MAE:",
    round(mean_absolute_error(y_test, rf_predictions), 2)
)

print(
    "R2 Score:",
    round(r2_score(y_test, rf_predictions), 4)
)

# Save RF Model
joblib.dump(rf_pipeline, "mumbai_rf.pkl")

print("\nRandom Forest Model Saved")

# ====================================================
# XGBOOST MODEL
# ====================================================

xgb_pipeline = Pipeline([
    ("preprocessor", preprocessor),

    ("model", XGBRegressor(
        n_estimators=500,
        learning_rate=0.05,
        max_depth=8,
        subsample=0.8,
        colsample_bytree=0.8,
        random_state=42
    ))
])

print("\nTraining XGBoost...")

xgb_pipeline.fit(X_train, y_train)

xgb_predictions = xgb_pipeline.predict(X_test)

print("\n========== XGBOOST ==========")

print(
    "MAE:",
    round(mean_absolute_error(y_test, xgb_predictions), 2)
)

print(
    "R2 Score:",
    round(r2_score(y_test, xgb_predictions), 4)
)

# Save XGBoost Model
joblib.dump(xgb_pipeline, "mumbai_xgb.pkl")

print("\nXGBoost Model Saved")

print("\nTraining Completed Successfully")