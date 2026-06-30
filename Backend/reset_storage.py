# reset_storage_and_db.py

from google.cloud import storage

import firebase_init  # keeps project init behavior consistent if needed
from config import GCS_BUCKET
from database import SessionLocal
from metadata import ImageRecord


def clear_database():
    db = SessionLocal()
    try:
        db.query(ImageRecord).delete()
        db.commit()
        print("Database cleared.")
    finally:
        db.close()


def clear_gcs_images():
    client = storage.Client()
    bucket = client.bucket(GCS_BUCKET)

    blobs = list(bucket.list_blobs(prefix="images/"))
    if not blobs:
        print("No images found in GCS.")
        return

    for blob in blobs:
        blob.delete()

    print(f"Deleted {len(blobs)} image(s) from GCS.")


if __name__ == "__main__":
    clear_database()
    clear_gcs_images()
    print("Reset complete.")