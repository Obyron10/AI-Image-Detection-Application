import os

# Google Cloud Storage
GCS_BUCKET = os.getenv("GCS_BUCKET", "imageapp-dev")
MODEL_BLOB_NAME = os.getenv("MODEL_BLOB_NAME", "models/BestDinoModel.pt")
LOCAL_MODEL_PATH = os.getenv("LOCAL_MODEL_PATH", "/tmp/cached_model.pt")

DATABASE_URL = os.getenv("DATABASE_URL")
