from pydantic import BaseModel
from typing import Optional

class User(BaseModel):
    id: Optional[int] = None
    name: str
    city: str
    rating: float
    availability_hours_per_week: int
    created_at: Optional[str] = None
    
class Skill(BaseModel):
    id: Optional[int] = None
    name: str
    category: str
    
class Offer(BaseModel):
    id: Optional[int] = None
    user_id: int
    skill_id: int
    level: int
    description: str
    is_active: bool
    created_at: Optional[str] = None
    
class Request(BaseModel):
    id: Optional[int] = None
    user_id: int
    skill_id: int
    min_level: int
    urgency: str
    created_at: Optional[str] = None
    
class SwapProposal(BaseModel):
    offer_id: int
    request_id: int
    message: str
    status: str
    proposed_hours: int
    
