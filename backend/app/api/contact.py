from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database.database import get_db
from ..models.contact import ContactMessage
from ..schemas.contact_schema import ContactCreate, ContactResponse
from ..services.email_service import EmailService

router = APIRouter(prefix="/contact", tags=["contact"])

@router.post("/", response_model=ContactResponse)
def submit_contact_form(contact: ContactCreate, db: Session = Depends(get_db)):
    db_message = ContactMessage(
        name=contact.name,
        email=contact.email,
        message=contact.message
    )
    db.add(db_message)
    db.commit()
    db.refresh(db_message)

    # Trigger email notification
    EmailService.send_notification(
        name=contact.name,
        email=contact.email,
        message=contact.message
    )

    return db_message
