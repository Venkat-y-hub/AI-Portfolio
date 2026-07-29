import os
import uuid
from fastapi import UploadFile

# Upload directory is in project root: E:/Ai_portfolio/AI-Portfolio/backend/uploads
UPLOAD_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "uploads"))

class UploadService:
    @staticmethod
    def save_file(file: UploadFile) -> str:
        os.makedirs(UPLOAD_DIR, exist_ok=True)
        # Generate a unique filename using UUID
        file_extension = os.path.splitext(file.filename or "")[1]
        unique_filename = f"{uuid.uuid4()}{file_extension}"
        file_path = os.path.join(UPLOAD_DIR, unique_filename)

        with open(file_path, "wb") as f:
            f.write(file.file.read())
            
        # Return path relative to server root
        return f"/uploads/{unique_filename}"
