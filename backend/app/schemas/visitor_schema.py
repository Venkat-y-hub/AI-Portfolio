from pydantic import BaseModel, ConfigDict
from typing import Optional
from datetime import datetime

class VisitorBase(BaseModel):
    ip_address: Optional[str] = None
    user_agent: Optional[str] = None
    page_visited: str

class VisitorCreate(VisitorBase):
    pass

class VisitorResponse(VisitorBase):
    id: int
    timestamp: datetime

    model_config = ConfigDict(from_attributes=True)
