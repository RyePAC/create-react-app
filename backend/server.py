from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
import uuid
from datetime import datetime

# Import our models and database service
from models import *
from database import FragranceCraftService

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Initialize our service
fragrance_service = FragranceCraftService(db)

# Create the main app without a prefix
app = FastAPI(title="FragranceCraft API", description="Custom Fragrance Creation Platform", version="1.0.0")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Define Models for backward compatibility
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

# ============== FRAGRANCE CRAFT API ENDPOINTS ==============

# Static Data Endpoints
@api_router.get("/scent-notes", response_model=List[ScentNote])
async def get_scent_notes(category: Optional[str] = None):
    """Get all scent notes or filter by category (top, middle, base)"""
    return await fragrance_service.get_scent_notes(category)

@api_router.get("/bottle-designs", response_model=List[BottleDesign])
async def get_bottle_designs():
    """Get all available bottle designs"""
    return await fragrance_service.get_bottle_designs()

@api_router.get("/concentrations", response_model=List[ConcentrationLevel])
async def get_concentrations():
    """Get all concentration levels"""
    return await fragrance_service.get_concentrations()

@api_router.get("/label-colors", response_model=List[LabelColor])
async def get_label_colors():
    """Get all available label colors"""
    return await fragrance_service.get_label_colors()

# Fragrance Management Endpoints
@api_router.post("/fragrances", response_model=Fragrance)
async def create_fragrance(fragrance_data: FragranceCreate):
    """Create a new custom fragrance"""
    try:
        return await fragrance_service.create_fragrance(fragrance_data)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@api_router.get("/fragrances", response_model=List[Fragrance])
async def get_user_fragrances():
    """Get all fragrances for the current user"""
    return await fragrance_service.get_fragrances()

@api_router.get("/fragrances/{fragrance_id}", response_model=Fragrance)
async def get_fragrance(fragrance_id: str):
    """Get a specific fragrance by ID"""
    fragrance = await fragrance_service.get_fragrance(fragrance_id)
    if not fragrance:
        raise HTTPException(status_code=404, detail="Fragrance not found")
    return fragrance

@api_router.put("/fragrances/{fragrance_id}", response_model=Fragrance)
async def update_fragrance(fragrance_id: str, updates: FragranceUpdate):
    """Update a fragrance"""
    fragrance = await fragrance_service.update_fragrance(fragrance_id, updates)
    if not fragrance:
        raise HTTPException(status_code=404, detail="Fragrance not found")
    return fragrance

@api_router.delete("/fragrances/{fragrance_id}")
async def delete_fragrance(fragrance_id: str):
    """Delete a fragrance"""
    success = await fragrance_service.delete_fragrance(fragrance_id)
    if not success:
        raise HTTPException(status_code=404, detail="Fragrance not found")
    return {"message": "Fragrance deleted successfully"}

@api_router.post("/fragrances/{fragrance_id}/favorite", response_model=Fragrance)
async def toggle_favorite(fragrance_id: str):
    """Toggle favorite status of a fragrance"""
    fragrance = await fragrance_service.toggle_favorite(fragrance_id)
    if not fragrance:
        raise HTTPException(status_code=404, detail="Fragrance not found")
    return fragrance

# Cart Management Endpoints
@api_router.get("/cart", response_model=List[CartItem])
async def get_cart():
    """Get current user's cart items"""
    return await fragrance_service.get_cart_items()

@api_router.post("/cart", response_model=CartItem)
async def add_to_cart(cart_data: CartItemCreate):
    """Add item to cart"""
    try:
        return await fragrance_service.add_to_cart(cart_data)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@api_router.put("/cart/{item_id}", response_model=CartItem)
async def update_cart_item(item_id: str, updates: CartItemUpdate):
    """Update cart item quantity"""
    item = await fragrance_service.update_cart_item(item_id, updates)
    if not item:
        raise HTTPException(status_code=404, detail="Cart item not found")
    return item

@api_router.delete("/cart/{item_id}")
async def remove_cart_item(item_id: str):
    """Remove item from cart"""
    success = await fragrance_service.remove_cart_item(item_id)
    if not success:
        raise HTTPException(status_code=404, detail="Cart item not found")
    return {"message": "Item removed from cart"}

@api_router.delete("/cart")
async def clear_cart():
    """Clear entire cart"""
    await fragrance_service.clear_cart()
    return {"message": "Cart cleared successfully"}

# Pricing Endpoints
@api_router.post("/pricing/calculate", response_model=PriceCalculationResponse)
async def calculate_price(request: PriceCalculationRequest):
    """Calculate fragrance price based on selections"""
    try:
        total_price = await fragrance_service.calculate_fragrance_price(
            request.notes, 
            request.bottle_design, 
            request.concentration, 
            request.custom_label
        )
        
        # Return breakdown for transparency
        breakdown = {
            "base_price": 50.0,
            "notes_price": len(request.notes.top) * 8 + len(request.notes.middle) * 10 + len(request.notes.base) * 12,
            "bottle_price": 25.0,  # This would be calculated from actual bottle data
            "concentration_price": 0.0,  # This would be calculated from actual concentration data
            "label_price": 15.0 if request.custom_label else 0.0
        }
        
        return PriceCalculationResponse(total_price=total_price, breakdown=breakdown)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@api_router.post("/pricing/validate-promo", response_model=PromoCodeResponse)
async def validate_promo_code(request: PromoCodeRequest):
    """Validate and apply promo code"""
    return await fragrance_service.validate_promo_code(request.code, request.subtotal)

# ============== LEGACY ENDPOINTS ==============

@api_router.get("/")
async def root():
    return {"message": "FragranceCraft API - Create Your Signature Scent", "version": "1.0.0"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.dict()
    status_obj = StatusCheck(**status_dict)
    _ = await db.status_checks.insert_one(status_obj.dict())
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**status_check) for status_check in status_checks]

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup_event():
    """Initialize database with static data on startup"""
    try:
        await fragrance_service.init_data()
        logger.info("Database initialized successfully")
    except Exception as e:
        logger.error(f"Failed to initialize database: {e}")

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
