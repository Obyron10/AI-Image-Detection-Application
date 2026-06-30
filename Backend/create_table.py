from database import engine, Base
import metadata  # IMPORTANT: ensures ImageRecord is registered

print("Creating tables...")

Base.metadata.create_all(bind=engine)

print("Done.")