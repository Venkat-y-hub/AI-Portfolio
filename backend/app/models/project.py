from sqlalchemy import Column, Integer, String, Text, DateTime
from datetime import datetime
from ..database.database import Base

class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(100), nullable=False)
    description = Column(Text, nullable=False)
    image_url = Column(String(255), nullable=True)
    technologies = Column(String(255), nullable=False)  # Comma-separated values (e.g. "React, FastAPI, SQLite")
    github_url = Column(String(255), nullable=True)
    live_url = Column(String(255), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
