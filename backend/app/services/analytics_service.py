from sqlalchemy.orm import Session
from typing import Optional
from ..models.visitor import VisitorLog
from ..schemas.visitor_schema import VisitorCreate

class AnalyticsService:
    @staticmethod
    def log_visit(db: Session, visitor: VisitorCreate, ip_address: Optional[str], user_agent: Optional[str]) -> VisitorLog:
        db_log = VisitorLog(
            ip_address=ip_address,
            user_agent=user_agent,
            page_visited=visitor.page_visited
        )
        db.add(db_log)
        db.commit()
        db.refresh(db_log)
        return db_log

    @staticmethod
    def get_stats(db: Session) -> dict:
        total_visits = db.query(VisitorLog).count()
        return {"total_visits": total_visits}
