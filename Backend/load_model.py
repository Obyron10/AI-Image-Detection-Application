import os
import torch
from google.cloud import storage

from config import GCS_BUCKET, MODEL_BLOB_NAME, LOCAL_MODEL_PATH
from model_arch import dino_model

model = None


def download_model_if_needed():
    if os.path.exists(LOCAL_MODEL_PATH):
        return

    client = storage.Client()
    bucket = client.bucket(GCS_BUCKET)
    blob = bucket.blob(MODEL_BLOB_NAME)

    if not blob.exists():
        raise FileNotFoundError(
            f"Model blob '{MODEL_BLOB_NAME}' not found in bucket '{GCS_BUCKET}'"
        )

    blob.download_to_filename(LOCAL_MODEL_PATH)
    print(f"Model downloaded from GCS to {LOCAL_MODEL_PATH}")


def load_model():
    global model

    if model is not None:
        return model

    download_model_if_needed()

    loaded_model = dino_model
    state_dict = torch.load(LOCAL_MODEL_PATH, map_location=torch.device("cpu"))
    loaded_model.load_state_dict(state_dict)
    loaded_model.eval()

    model = loaded_model
    print("Model loaded")

    return model