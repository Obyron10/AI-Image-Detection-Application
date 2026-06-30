from google.cloud import storage
import uuid
import os
from config import GCS_BUCKET

client = storage.Client()
bucket = client.bucket(GCS_BUCKET)


def save_image(file_bytes: bytes, content_type: str, user_id: str) -> str:
    blob_name = f"images/{user_id}/{uuid.uuid4()}"
    blob = bucket.blob(blob_name)

    blob.upload_from_string(file_bytes, content_type=content_type)

    return blob_name


def get_image_url(blob_name: str) -> str:
    return bucket.blob(blob_name).public_url


def delete_image(blob_name: str):
    bucket.blob(blob_name).delete()