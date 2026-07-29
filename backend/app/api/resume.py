from fastapi import APIRouter
from fastapi.responses import FileResponse
import os

router = APIRouter(prefix="/resume", tags=["resume"])

# Path to assets/resume/resume.pdf in project root E:/AI-Portfolio
RESUME_PATH = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", "assets", "resume", "resume.pdf"))

@router.get("/download")
def download_resume():
    if os.path.exists(RESUME_PATH):
        return FileResponse(
            path=RESUME_PATH,
            filename="Venkat_Y_Resume.pdf",
            media_type="application/pdf"
        )
    return {"error": "Resume file not found on server"}
