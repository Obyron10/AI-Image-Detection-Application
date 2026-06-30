import firebase_admin
from firebase_admin import credentials
import os
import json


firebase_json = os.getenv("FIREBASE_CREDENTIALS")
if not firebase_json:
    raise ValueError("FIREBASE_CREDENTIALS is not set")

cred = credentials.Certificate(json.loads(firebase_json))
firebase_admin.initialize_app(cred)