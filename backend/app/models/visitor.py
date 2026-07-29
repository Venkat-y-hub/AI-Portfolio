from sqlalchemy import Column, Integer, String, DateTime
from datetime import datetime
from ..database.database import Base

class VisitorLog(Base):
    __tablename__ = "visitor_logs"

    id = Column(Integer, primary_key=True, index=True)
    ip_address = Column(String(50), nullable=True)
    user_agent = Column(String(255), nullable=True)
    page_visited = Column(String(100), nullable=False)
    timestamp = Column(DateTime, default=datetime.utcnow)
