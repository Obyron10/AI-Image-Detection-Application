from fastapi import FastAPI, UploadFile, File, Depends
from sqlalchemy.orm import Session
from PIL import Image
from fastapi.middleware.cors import CORSMiddleware

import firebase_init
from auth import get_current_user
from database import Base, engine, get_db
from storage import save_image, get_image_url, delete_image
from metadata import save_metadata, list_images, delete_metadata
from model import evaluate_pil_image

app = FastAPI()

Base.metadata.create_all(bind=engine)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/upload")
async def upload_image(
    file: UploadFile = File(...),
    user=Depends(get_current_user),
    db: Session = Depends(get_db),
):
    image = Image.open(file.file).convert("RGB")
    result = evaluate_pil_image(image)

    file.file.seek(0)
    file_bytes = await file.read()

    blob_name = save_image(
        file_bytes=file_bytes,
        content_type=file.content_type,
        user_id=user.id,
    )

    image_id = save_metadata(
        db=db,
        user_id=user.id,
        blob_name=blob_name,
        label=result["label"],
        confidence=result["confidence"],
    )

    return {
        "id": image_id,
        "image_url": get_image_url(blob_name),
        "result": result,
    }


@app.get("/images")
def get_images(
    user=Depends(get_current_user),
    db: Session = Depends(get_db),
):
    records = list_images(db, user.id)

    return [
        {
            "id": r.id,
            "image_url": get_image_url(r.blob_name),
            "label": r.label,
            "confidence": r.confidence,
            "created_at": r.created_at,
        }
        for r in records
    ]


@app.delete("/images/{image_id}")
def remove_image(
    image_id: str,
    user=Depends(get_current_user),
    db: Session = Depends(get_db),
):
    records = list_images(db, user.id)

    for r in records:
        if r.id == image_id:
            delete_image(r.blob_name)
            delete_metadata(db, image_id, user.id)
            break

    return {"status": "deleted"}


@app.get("/protected")
def protected_route(user=Depends(get_current_user)):
    return {"uid": user.id}