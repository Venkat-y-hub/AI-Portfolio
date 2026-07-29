from fastapi import APIRouter, Depends, Request
from sqlalchemy.orm import Session
from ..database.database import get_db
from ..schemas.visitor_schema import VisitorCreate, VisitorResponse
from ..services.analytics_service import AnalyticsService

router = APIRouter(prefix="/analytics", tags=["analytics"])

@router.post("/log", response_model=VisitorResponse)
def log_page_visit(visitor: VisitorCreate, request: Request, db: Session = Depends(get_db)):
    ip_address = request.client.host if request.client else None
    user_agent = request.headers.get("user-agent")
    
    return AnalyticsService.log_visit(
        db=db,
        visitor=visitor,
        ip_address=ip_address,
        user_agent=user_agent
    )

@router.get("/stats")
def get_stats(db: Session = Depends(get_db)):
    return AnalyticsService.get_stats(db)
