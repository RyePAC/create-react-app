from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import List, Optional, Dict, Any
from models import *
import logging

logger = logging.getLogger(__name__)

class FragranceCraftService:
    def __init__(self, db: AsyncIOMotorDatabase):
        self.db = db
        
    async def init_data(self):
        """Initialize static data collections"""
        await self._init_scent_notes()
        await self._init_bottle_designs()
        await self._init_concentrations()
        await self._init_label_colors()
        
    async def _init_scent_notes(self):
        """Initialize scent notes collection"""
        existing = await self.db.scent_notes.count_documents({})
        if existing > 0:
            return
            
        scent_notes_data = [
            # Top Notes
            {"id": "bergamot", "name": "Bergamot", "category": "top", "scent_category": "Citrus", "intensity": "Light", "description": "Fresh, citrusy, and uplifting", "price_per_note": 8.0},
            {"id": "lemon", "name": "Lemon", "category": "top", "scent_category": "Citrus", "intensity": "Medium", "description": "Bright, zesty, and energizing", "price_per_note": 8.0},
            {"id": "lavender", "name": "Lavender", "category": "top", "scent_category": "Herbal", "intensity": "Light", "description": "Calming, floral, and relaxing", "price_per_note": 8.0},
            {"id": "mint", "name": "Mint", "category": "top", "scent_category": "Fresh", "intensity": "Strong", "description": "Cool, refreshing, and invigorating", "price_per_note": 8.0},
            {"id": "grapefruit", "name": "Grapefruit", "category": "top", "scent_category": "Citrus", "intensity": "Medium", "description": "Tangy, fresh, and vibrant", "price_per_note": 8.0},
            {"id": "basil", "name": "Basil", "category": "top", "scent_category": "Herbal", "intensity": "Medium", "description": "Green, aromatic, and sophisticated", "price_per_note": 8.0},
            {"id": "orange", "name": "Orange", "category": "top", "scent_category": "Citrus", "intensity": "Medium", "description": "Sweet, juicy, and uplifting", "price_per_note": 8.0},
            {"id": "eucalyptus", "name": "Eucalyptus", "category": "top", "scent_category": "Fresh", "intensity": "Strong", "description": "Clean, medicinal, and clearing", "price_per_note": 8.0},
            
            # Middle Notes
            {"id": "rose", "name": "Rose", "category": "middle", "scent_category": "Floral", "intensity": "Medium", "description": "Romantic, elegant, and timeless", "price_per_note": 10.0},
            {"id": "jasmine", "name": "Jasmine", "category": "middle", "scent_category": "Floral", "intensity": "Strong", "description": "Exotic, sensual, and intoxicating", "price_per_note": 10.0},
            {"id": "geranium", "name": "Geranium", "category": "middle", "scent_category": "Floral", "intensity": "Light", "description": "Fresh, green, and balanced", "price_per_note": 10.0},
            {"id": "cinnamon", "name": "Cinnamon", "category": "middle", "scent_category": "Spicy", "intensity": "Strong", "description": "Warm, spicy, and comforting", "price_per_note": 10.0},
            {"id": "cardamom", "name": "Cardamom", "category": "middle", "scent_category": "Spicy", "intensity": "Medium", "description": "Exotic, aromatic, and mysterious", "price_per_note": 10.0},
            {"id": "ylang-ylang", "name": "Ylang-Ylang", "category": "middle", "scent_category": "Floral", "intensity": "Strong", "description": "Sweet, tropical, and captivating", "price_per_note": 10.0},
            {"id": "lily", "name": "Lily", "category": "middle", "scent_category": "Floral", "intensity": "Medium", "description": "Pure, elegant, and delicate", "price_per_note": 10.0},
            {"id": "black-pepper", "name": "Black Pepper", "category": "middle", "scent_category": "Spicy", "intensity": "Strong", "description": "Sharp, warming, and energizing", "price_per_note": 10.0},
            
            # Base Notes
            {"id": "sandalwood", "name": "Sandalwood", "category": "base", "scent_category": "Woody", "intensity": "Medium", "description": "Creamy, warm, and grounding", "price_per_note": 12.0},
            {"id": "cedar", "name": "Cedar", "category": "base", "scent_category": "Woody", "intensity": "Strong", "description": "Dry, masculine, and enduring", "price_per_note": 12.0},
            {"id": "vanilla", "name": "Vanilla", "category": "base", "scent_category": "Oriental", "intensity": "Medium", "description": "Sweet, comforting, and addictive", "price_per_note": 12.0},
            {"id": "musk", "name": "Musk", "category": "base", "scent_category": "Oriental", "intensity": "Strong", "description": "Sensual, deep, and magnetic", "price_per_note": 12.0},
            {"id": "amber", "name": "Amber", "category": "base", "scent_category": "Oriental", "intensity": "Medium", "description": "Warm, resinous, and luxurious", "price_per_note": 12.0},
            {"id": "patchouli", "name": "Patchouli", "category": "base", "scent_category": "Earthy", "intensity": "Strong", "description": "Rich, earthy, and mysterious", "price_per_note": 12.0},
            {"id": "vetiver", "name": "Vetiver", "category": "base", "scent_category": "Woody", "intensity": "Strong", "description": "Smoky, earthy, and sophisticated", "price_per_note": 12.0},
            {"id": "tonka-bean", "name": "Tonka Bean", "category": "base", "scent_category": "Oriental", "intensity": "Medium", "description": "Sweet, vanilla-like, and cozy", "price_per_note": 12.0}
        ]
        
        await self.db.scent_notes.insert_many(scent_notes_data)
        logger.info(f"Initialized {len(scent_notes_data)} scent notes")

    async def _init_bottle_designs(self):
        """Initialize bottle designs collection"""
        existing = await self.db.bottle_designs.count_documents({})
        if existing > 0:
            return
            
        bottle_designs_data = [
            {"id": "classic", "name": "Classic Rectangle", "preview": "💎", "price": 25.0},
            {"id": "round", "name": "Round Elegance", "preview": "⚪", "price": 30.0},
            {"id": "diamond", "name": "Diamond Cut", "preview": "💠", "price": 45.0},
            {"id": "vintage", "name": "Vintage Square", "preview": "🔳", "price": 35.0},
            {"id": "modern", "name": "Modern Cylinder", "preview": "🔵", "price": 40.0}
        ]
        
        await self.db.bottle_designs.insert_many(bottle_designs_data)
        logger.info(f"Initialized {len(bottle_designs_data)} bottle designs")

    async def _init_concentrations(self):
        """Initialize concentration levels collection"""
        existing = await self.db.concentrations.count_documents({})
        if existing > 0:
            return
            
        concentrations_data = [
            {"id": "edt", "name": "Eau de Toilette (EDT)", "strength": "5-15%", "price": 0.0, "description": "Light and fresh, perfect for daily wear"},
            {"id": "edp", "name": "Eau de Parfum (EDP)", "strength": "15-20%", "price": 20.0, "description": "Rich and long-lasting, ideal for special occasions"},
            {"id": "parfum", "name": "Parfum", "strength": "20-30%", "price": 50.0, "description": "Most concentrated and luxurious option"}
        ]
        
        await self.db.concentrations.insert_many(concentrations_data)
        logger.info(f"Initialized {len(concentrations_data)} concentration levels")

    async def _init_label_colors(self):
        """Initialize label colors collection"""
        existing = await self.db.label_colors.count_documents({})
        if existing > 0:
            return
            
        label_colors_data = [
            {"id": "black", "name": "Midnight Black", "color": "#000000"},
            {"id": "gold", "name": "Luxury Gold", "color": "#FFD700"},
            {"id": "silver", "name": "Sterling Silver", "color": "#C0C0C0"},
            {"id": "rose-gold", "name": "Rose Gold", "color": "#E8B4B8"},
            {"id": "navy", "name": "Navy Blue", "color": "#1B365D"},
            {"id": "burgundy", "name": "Burgundy", "color": "#722F37"}
        ]
        
        await self.db.label_colors.insert_many(label_colors_data)
        logger.info(f"Initialized {len(label_colors_data)} label colors")

    # Scent Notes
    async def get_scent_notes(self, category: Optional[str] = None) -> List[ScentNote]:
        query = {"category": category} if category else {}
        cursor = self.db.scent_notes.find(query)
        notes = await cursor.to_list(1000)
        return [ScentNote(**note) for note in notes]

    # Static Data
    async def get_bottle_designs(self) -> List[BottleDesign]:
        cursor = self.db.bottle_designs.find({})
        designs = await cursor.to_list(100)
        return [BottleDesign(**design) for design in designs]

    async def get_concentrations(self) -> List[ConcentrationLevel]:
        cursor = self.db.concentrations.find({})
        concentrations = await cursor.to_list(100)
        return [ConcentrationLevel(**conc) for conc in concentrations]

    async def get_label_colors(self) -> List[LabelColor]:
        cursor = self.db.label_colors.find({})
        colors = await cursor.to_list(100)
        return [LabelColor(**color) for color in colors]

    # Fragrances CRUD
    async def create_fragrance(self, fragrance_data: FragranceCreate, user_id: str = "default_user") -> Fragrance:
        price = await self.calculate_fragrance_price(
            fragrance_data.notes, 
            fragrance_data.bottle_design, 
            fragrance_data.concentration,
            fragrance_data.label is not None
        )
        
        fragrance = Fragrance(
            user_id=user_id,
            name=fragrance_data.name,
            notes=fragrance_data.notes,
            bottle_design=fragrance_data.bottle_design,
            concentration=fragrance_data.concentration,
            label=fragrance_data.label,
            price=price
        )
        
        result = await self.db.fragrances.insert_one(fragrance.dict())
        return fragrance

    async def get_fragrances(self, user_id: str = "default_user") -> List[Fragrance]:
        cursor = self.db.fragrances.find({"user_id": user_id}).sort("created_at", -1)
        fragrances = await cursor.to_list(1000)
        return [Fragrance(**fragrance) for fragrance in fragrances]

    async def get_fragrance(self, fragrance_id: str, user_id: str = "default_user") -> Optional[Fragrance]:
        fragrance = await self.db.fragrances.find_one({"id": fragrance_id, "user_id": user_id})
        return Fragrance(**fragrance) if fragrance else None

    async def update_fragrance(self, fragrance_id: str, updates: FragranceUpdate, user_id: str = "default_user") -> Optional[Fragrance]:
        update_data = {k: v for k, v in updates.dict().items() if v is not None}
        update_data["updated_at"] = datetime.utcnow()
        
        result = await self.db.fragrances.update_one(
            {"id": fragrance_id, "user_id": user_id},
            {"$set": update_data}
        )
        
        if result.modified_count:
            return await self.get_fragrance(fragrance_id, user_id)
        return None

    async def delete_fragrance(self, fragrance_id: str, user_id: str = "default_user") -> bool:
        result = await self.db.fragrances.delete_one({"id": fragrance_id, "user_id": user_id})
        return result.deleted_count > 0

    async def toggle_favorite(self, fragrance_id: str, user_id: str = "default_user") -> Optional[Fragrance]:
        fragrance = await self.get_fragrance(fragrance_id, user_id)
        if not fragrance:
            return None
            
        new_favorite_status = not fragrance.is_favorite
        await self.update_fragrance(fragrance_id, FragranceUpdate(is_favorite=new_favorite_status), user_id)
        return await self.get_fragrance(fragrance_id, user_id)

    # Cart Management
    async def get_cart_items(self, user_id: str = "default_user") -> List[CartItem]:
        cursor = self.db.cart_items.find({"user_id": user_id}).sort("created_at", -1)
        items = await cursor.to_list(1000)
        return [CartItem(**item) for item in items]

    async def add_to_cart(self, cart_data: CartItemCreate, user_id: str = "default_user") -> CartItem:
        total_price = cart_data.unit_price * cart_data.quantity
        cart_item = CartItem(
            user_id=user_id,
            fragrance_id=cart_data.fragrance_id,
            fragrance_name=cart_data.fragrance_name,
            quantity=cart_data.quantity,
            unit_price=cart_data.unit_price,
            total_price=total_price,
            size=cart_data.size
        )
        
        await self.db.cart_items.insert_one(cart_item.dict())
        return cart_item

    async def update_cart_item(self, item_id: str, updates: CartItemUpdate, user_id: str = "default_user") -> Optional[CartItem]:
        # Get current item to recalculate total
        current_item = await self.db.cart_items.find_one({"id": item_id, "user_id": user_id})
        if not current_item:
            return None
            
        new_total = current_item["unit_price"] * updates.quantity
        
        result = await self.db.cart_items.update_one(
            {"id": item_id, "user_id": user_id},
            {"$set": {"quantity": updates.quantity, "total_price": new_total}}
        )
        
        if result.modified_count:
            updated_item = await self.db.cart_items.find_one({"id": item_id, "user_id": user_id})
            return CartItem(**updated_item)
        return None

    async def remove_cart_item(self, item_id: str, user_id: str = "default_user") -> bool:
        result = await self.db.cart_items.delete_one({"id": item_id, "user_id": user_id})
        return result.deleted_count > 0

    async def clear_cart(self, user_id: str = "default_user") -> bool:
        result = await self.db.cart_items.delete_many({"user_id": user_id})
        return result.deleted_count > 0

    # Price Calculation
    async def calculate_fragrance_price(self, notes: FragranceNotes, bottle_design: str, concentration: str, custom_label: bool = False) -> float:
        base_price = 50.0
        
        # Calculate note prices
        note_price = 0.0
        for category in ["top", "middle", "base"]:
            note_list = getattr(notes, category, [])
            for note_id in note_list:
                note = await self.db.scent_notes.find_one({"id": note_id})
                if note:
                    note_price += note["price_per_note"]
        
        # Bottle price
        bottle = await self.db.bottle_designs.find_one({"id": bottle_design})
        bottle_price = bottle["price"] if bottle else 25.0
        
        # Concentration price
        conc = await self.db.concentrations.find_one({"id": concentration})
        concentration_price = conc["price"] if conc else 0.0
        
        # Label price
        label_price = 15.0 if custom_label else 0.0
        
        return base_price + note_price + bottle_price + concentration_price + label_price

    async def validate_promo_code(self, code: str, subtotal: float) -> PromoCodeResponse:
        valid_codes = {
            "FIRST10": {"discount": 10, "type": "percentage"},
            "WELCOME": {"discount": 15, "type": "fixed"},
            "FRAGRANCE20": {"discount": 20, "type": "percentage"}
        }
        
        code_upper = code.upper()
        if code_upper in valid_codes:
            promo = valid_codes[code_upper]
            discount = 0.0
            
            if promo["type"] == "percentage":
                discount = (subtotal * promo["discount"]) / 100
            else:
                discount = min(promo["discount"], subtotal)
                
            return PromoCodeResponse(
                valid=True,
                discount=discount,
                discount_type=promo["type"],
                message=f"Code {code_upper} applied successfully!"
            )
        
        return PromoCodeResponse(
            valid=False,
            discount=0.0,
            discount_type="",
            message="Invalid promo code"
        )