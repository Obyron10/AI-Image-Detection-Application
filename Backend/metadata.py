import uuid
from datetime import datetime

from sqlalchemy import Column, String, Float, DateTime
from sqlalchemy.orm import Session

from database import Base


class ImageRecord(Base):
    __tablename__ = "images"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String, nullable=False, index=True)
    blob_name = Column(String, nullable=False)
    label = Column(String, nullable=False)
    confidence = Column(Float, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)


def save_metadata(db: Session, user_id: str, blob_name: str, label: str, confidence: float) -> str:
    record = ImageRecord(
        user_id=user_id,
        blob_name=blob_name,
        label=label,
        confidence=confidence,
    )

    db.add(record)
    db.commit()
    db.refresh(record)

    return record.id


def list_images(db: Session, user_id: str):
    return (
        db.query(ImageRecord)
        .filter(ImageRecord.user_id == user_id)
        .order_by(ImageRecord.created_at.desc())
        .all()
    )


def get_image_by_id(db: Session, image_id: str, user_id: str):
    return (
        db.query(ImageRecord)
        .filter(ImageRecord.id == image_id, ImageRecord.user_id == user_id)
        .first()
    )


def delete_metadata(db: Session, image_id: str, user_id: str):
    record = (
        db.query(ImageRecord)
        .filter(ImageRecord.id == image_id, ImageRecord.user_id == user_id)
        .first()
    )

    if record:
        db.delete(record)
        db.commit()