from pydantic import BaseModel, Field
from typing import List, Dict, Optional
from datetime import datetime
import uuid

# Core Models

class ScentNote(BaseModel):
    id: str
    name: str
    category: str  # top, middle, base
    scent_category: str  # Citrus, Floral, Woody, Oriental, etc.
    intensity: str  # Light, Medium, Strong
    description: str
    price_per_note: float = 8.0

class BottleDesign(BaseModel):
    id: str
    name: str
    preview: str
    price: float

class ConcentrationLevel(BaseModel):
    id: str
    name: str
    strength: str
    price: float
    description: str

class LabelColor(BaseModel):
    id: str
    name: str
    color: str

class FragranceNotes(BaseModel):
    top: List[str] = []
    middle: List[str] = []
    base: List[str] = []

class FragranceLabel(BaseModel):
    color: str
    text: str

class Fragrance(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str = "default_user"  # Simple user identification for now
    name: str
    notes: FragranceNotes
    bottle_design: str
    concentration: str
    label: Optional[FragranceLabel] = None
    price: float
    is_favorite: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class FragranceCreate(BaseModel):
    name: str
    notes: FragranceNotes
    bottle_design: str
    concentration: str
    label: Optional[FragranceLabel] = None

class FragranceUpdate(BaseModel):
    name: Optional[str] = None
    notes: Optional[FragranceNotes] = None
    bottle_design: Optional[str] = None
    concentration: Optional[str] = None
    label: Optional[FragranceLabel] = None
    is_favorite: Optional[bool] = None

class CartItem(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str = "default_user"
    fragrance_id: str
    fragrance_name: str
    quantity: int = 1
    unit_price: float
    total_price: float
    size: str = "50ml"
    created_at: datetime = Field(default_factory=datetime.utcnow)

class CartItemCreate(BaseModel):
    fragrance_id: str
    fragrance_name: str
    quantity: int = 1
    unit_price: float
    size: str = "50ml"

class CartItemUpdate(BaseModel):
    quantity: int

class PriceCalculationRequest(BaseModel):
    notes: FragranceNotes
    bottle_design: str
    concentration: str
    custom_label: bool = False

class PriceCalculationResponse(BaseModel):
    total_price: float
    breakdown: Dict[str, float]

class PromoCodeRequest(BaseModel):
    code: str
    subtotal: float

class PromoCodeResponse(BaseModel):
    valid: bool
    discount: float
    discount_type: str  # percentage or fixed
    message: str