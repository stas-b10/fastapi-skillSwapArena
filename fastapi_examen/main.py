# PROJECT: SkillSwap Arena
# Platformă pentru schimb de abilități între utilizatori.
# Utilizatori oferă o abilitate și caută alta în schimb.
# Fără autentificare.

# Exemplu:
# Oferi: Python (nivel 4)
# Cauți: Engleză (minim nivel 3)
# Disponibil: 3 ore/săptămână

# ============================================
# =======================
# MODELE
# =======================
# User: id, name, city, rating, availability_hours_per_week, created_at
# Skill: id, name (unic), category
# Offer: id, user_id, skill_id, level (1-5), description, is_active, created_at
# Request: id, user_id, skill_id, min_level (1-5), urgency (low/medium/high), created_at
# SwapProposal: id, offer_id, request_id, message, status, proposed_hours, created_at
# =======================
# USERS
# =======================
# POST /users
# GET /users?city=&min_rating=&min_hours=&sort=&order=
# GET /users/{id} → user + offers + requests + avg_level
# PATCH /users/{id}
# DELETE /users/{id}
# =======================
# SKILLS
# =======================
# POST /skills
# GET /skills?category=&search=
# GET /skills/popular → offers_count, requests_count, raport cerere/ofertă
# =======================
# OFFERS
# =======================
# POST /offers
# GET /offers?min_level=&city=&is_active=&min_user_rating=
# GET /offers/{id} → offer + user + skill + matching_requests_count
# PATCH /offers/{id}
# DELETE /offers/{id}
# =======================
# REQUESTS
# =======================
# POST /requests
# GET /requests?skill=&min_level=&urgency=&city=
# GET /requests/{id} → request + user + skill + matching_offers_count
# =======================
# SWAP PROPOSALS
# =======================
# POST /swap-proposals
# GET /swap-proposals?status=&skill=&city=&min_hours=
# PATCH /swap-proposals/{id}
# =======================
# GET-URI COMPLEXE
# =======================
# GET /matching
# - skill identic
# - level >= min_level
# - același oraș
# - user diferit
# Returnează compatibility_score (0-100)
# GET /analytics/market
# - total_users
# - total_offers
# - total_requests
# - top_5_demanded_skills
# - most_unbalanced_skills
# GET /users/{id}/dashboard
# - oferte active
# - cereri active
# - propuneri primite/trimise
# - success_rate
# GET /recommendations/{user_id}
# - oferte compatibile sortate după rating + nivel

import os, uuid
from pathlib import Path
from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import database
import db_operations
from models import User, Skill, Offer, Request, SwapProposal

database.create_tables()

app = FastAPI()
UPLOADS_DIR = Path(__file__).parent / "uploads"
UPLOADS_DIR.mkdir(exist_ok=True)
app.mount("/uploads", StaticFiles(directory=str(UPLOADS_DIR)), name="uploads")
allowed_extensions = {".jpg", ".jpeg", ".png", ".webp"}

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    """
    This is the root endpoint of the API.
    It returns a message "Hello, World!"
    """
    return {"message": "Hello, World!"}
  

@app.get("/users")
def get_users(city: str = None, min_rating: float = None, min_hours: int = None, sort: str = "name", order: str = "asc"):
  return db_operations.get_users_filtered(city, min_rating, min_hours, sort, order)

@app.post("/users")
def create_user(user: User):
    user_id = db_operations.create_user(user)
    return {"id": user_id, "message": "User created successfully."}

@app.get("/users/{user_id}")
def get_user(user_id: int):
    user = db_operations.get_user_by_id(user_id)
    if user:
        return user
    else:
        raise HTTPException(status_code=404, detail="User not found")
    
@app.delete("/users/{user_id}")
def delete_user(user_id: int):
    db_operations.delete_user(user_id)
    return {"message": "User deleted successfully."}

@app.patch("/users/{user_id}")
def update_user(user_id: int, user: User):
    db_operations.update_user(user_id, user)
    return {"message": "User updated successfully."}

@app.get("/skills")
def get_skills(category: str = None, search: str = None):
    return db_operations.get_skills_filtered(category, search)

@app.post("/skills")
def create_skill(skill: Skill):
    skill_id = db_operations.create_skill(skill)
    return {"id": skill_id, "message": "Skill created successfully."}

@app.get("/skills/popular")
def get_popular_skills():
    return db_operations.get_popular_skills()

@app.delete("/skills/{skill_id}")
def delete_skill(skill_id: int):
    db_operations.delete_skill(skill_id)
    return {"message": "Skill deleted successfully."}

@app.post("/offers")
def create_offer(offer: Offer):
    offer_id = db_operations.create_offer(offer)
    return {"id": offer_id, "message": "Offer created successfully."}

@app.get("/offers")
def get_offers(min_level: int = None, city: str = None, is_active: bool = None, min_user_rating: float = None):
    return db_operations.get_offers_filtered(min_level, city, is_active, min_user_rating)

@app.get("/offers/{offer_id}")
def get_offer(offer_id: int):
    offer = db_operations.get_offer_details(offer_id)
    if offer:
        return offer
    else:
        raise HTTPException(status_code=404, detail="Offer not found")
    
@app.delete("/offers/{offer_id}")
def delete_offer(offer_id: int):
    db_operations.delete_offer(offer_id)
    return {"message": "Offer deleted successfully."}

@app.patch("/offers/{offer_id}")
def update_offer(offer_id: int, offer: Offer):
    db_operations.update_offer(offer_id, offer)
    return {"message": "Offer updated successfully."}

@app.post("/requests")
def create_request(request: Request):
    request_id = db_operations.create_request(request)
    return {"id": request_id, "message": "Request created successfully."}

@app.get("/requests")
def get_requests(skill: str = None, min_level: int = None, urgency: str = None, city: str = None):
    return db_operations.get_requests_filtered(skill, min_level, urgency, city)

@app.get("/requests/{request_id}")
def get_request(request_id: int):
    request = db_operations.get_request_details(request_id)
    if request:
        return request
    else:
        raise HTTPException(status_code=404, detail="Request not found")
    
@app.delete("/requests/{request_id}")
def delete_request(request_id: int):
    db_operations.delete_request(request_id)
    return {"message": "Request deleted successfully."}
    
@app.post("/swap-proposals")
def create_swap_proposal(proposal: SwapProposal):
    proposal_id = db_operations.create_swap_proposal(proposal)
    return {"id": proposal_id, "message": "Swap proposal created successfully."}

@app.get("/swap-proposals")
def get_swap_proposals(status: str = None, skill: str = None, city: str = None, min_hours: int = None):
    return db_operations.get_swap_proposals_filtered(status, skill, city, min_hours)

@app.patch("/swap-proposals/{proposal_id}")
def update_swap_proposal(proposal_id: int, proposal: SwapProposal):
    db_operations.update_swap_proposal(proposal_id, proposal)
    return {"message": "Swap proposal updated successfully."}

@app.get("/swap-proposals/{proposal_id}")
def get_swap_proposal(proposal_id: int):
    proposal = db_operations.get_swap_proposal_details(proposal_id)
    if proposal:
        return proposal
    else:
        raise HTTPException(status_code=404, detail="Swap proposal not found")
    
@app.delete("/swap-proposals/{proposal_id}")
def delete_swap_proposal(proposal_id: int):
    db_operations.delete_swap_proposal(proposal_id)
    return {"message": "Swap proposal deleted successfully."}

@app.get("/matching")
def get_matching():
    return db_operations.get_matching()

@app.get("/analytics/market")
def get_market_analytics():
    return db_operations.get_market_analytics()

@app.get("/users/{user_id}/dashboard")
def get_user_dashboard(user_id: int):
    return db_operations.get_user_dashboard(user_id)

@app.get("/recommendations/{user_id}")
def get_recommendations(user_id: int):
    return db_operations.get_recommendations(user_id)

