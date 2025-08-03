# FragranceCraft Backend Development Contracts

## API Contracts

### Base URL
- All API endpoints prefixed with `/api`
- Backend runs on port 8001 internally
- Frontend accesses via `REACT_APP_BACKEND_URL`

### Authentication (Phase 2)
- For now, using session-based simple auth
- User identification via session/cookie
- No complex JWT implementation initially

## Data Models & Collections

### 1. **ScentNotes Collection** (`scent_notes`)
```python
class ScentNote(BaseModel):
    id: str
    name: str
    category: str  # top, middle, base
    scent_category: str  # Citrus, Floral, Woody, Oriental, etc.
    intensity: str  # Light, Medium, Strong
    description: str
    price_per_note: float = 8.0  # Base pricing per note
```

### 2. **Fragrances Collection** (`fragrances`)
```python
class Fragrance(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str  # Simple user identification
    name: str
    notes: Dict[str, List[str]]  # {top: [], middle: [], base: []}
    bottle_design: str
    concentration: str  # edt, edp, parfum
    label: Optional[Dict[str, str]] = None  # {color: str, text: str}
    price: float
    is_favorite: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
```

### 3. **Cart Collection** (`cart_items`)
```python
class CartItem(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    fragrance_id: str
    fragrance_name: str
    quantity: int = 1
    unit_price: float
    total_price: float
    size: str = "50ml"
    created_at: datetime = Field(default_factory=datetime.utcnow)
```

### 4. **Orders Collection** (`orders`) - Future
```python
class Order(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    items: List[CartItem]
    subtotal: float
    shipping_cost: float
    discount: float = 0.0
    total: float
    status: str = "pending"
    shipping_method: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
```

## API Endpoints to Implement

### **Scent Notes API**
- `GET /api/scent-notes` - Get all available scent notes by category
- `GET /api/scent-notes/{category}` - Get notes by category (top/middle/base)

### **Fragrances API** 
- `POST /api/fragrances` - Create new fragrance
- `GET /api/fragrances` - Get user's saved fragrances
- `GET /api/fragrances/{fragrance_id}` - Get specific fragrance
- `PUT /api/fragrances/{fragrance_id}` - Update fragrance
- `DELETE /api/fragrances/{fragrance_id}` - Delete fragrance
- `POST /api/fragrances/{fragrance_id}/favorite` - Toggle favorite status

### **Cart API**
- `GET /api/cart` - Get user's cart items
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/{item_id}` - Update cart item quantity
- `DELETE /api/cart/{item_id}` - Remove item from cart
- `DELETE /api/cart` - Clear entire cart

### **Pricing API**
- `POST /api/pricing/calculate` - Calculate fragrance price
- `POST /api/pricing/validate-promo` - Validate promo code

### **Static Data API**
- `GET /api/bottle-designs` - Get available bottle designs
- `GET /api/concentrations` - Get concentration levels
- `GET /api/label-colors` - Get available label colors

## Mock Data to Replace

### From `mock.js`, replace with real API calls:

1. **scentCategories** → `GET /api/scent-notes`
2. **bottleDesigns** → `GET /api/bottle-designs`  
3. **concentrationLevels** → `GET /api/concentrations`
4. **labelColors** → `GET /api/label-colors`
5. **savedFragrances** → `GET /api/fragrances`
6. **cartItems** → `GET /api/cart`
7. **calculatePrice** function → `POST /api/pricing/calculate`

## Frontend Integration Points

### API Service Layer
Create `/app/frontend/src/services/api.js`:
```javascript
const API_BASE = process.env.REACT_APP_BACKEND_URL + '/api';

// Replace all mock data imports with API calls
export const fragranceAPI = {
  getScentNotes: () => fetch(`${API_BASE}/scent-notes`),
  saveFragrance: (data) => fetch(`${API_BASE}/fragrances`, {...}),
  getMyFragrances: () => fetch(`${API_BASE}/fragrances`),
  // ... etc
};
```

### Components to Update
1. **FragranceBuilder.jsx** - Replace mock data with API calls
2. **MyFragrances.jsx** - Load from API, implement real save/delete
3. **Cart.jsx** - Real cart management with backend
4. **All components** - Remove mock.js imports, use API service

## Backend Implementation Strategy

### Phase 1: Core Backend Setup
1. Initialize scent notes collection with rich data
2. Implement fragrance CRUD operations
3. Basic cart functionality
4. Price calculation endpoint

### Phase 2: Enhanced Features  
1. User session management
2. Favorite system
3. Advanced search/filtering
4. Promo code system

### Phase 3: E-commerce Integration
1. Order processing
2. Payment integration (if needed)
3. Email notifications
4. Admin features

## Database Initialization

### Seed Data Required:
1. **Scent Notes** - Populate with rich fragrance note database (50+ notes)
2. **Bottle Designs** - Static design options with pricing
3. **Concentration Levels** - EDT, EDP, Parfum with descriptions
4. **Label Colors** - Color palette options

## Error Handling Strategy

### Backend Error Responses:
```python
class ErrorResponse(BaseModel):
    error: str
    message: str
    code: int = 400
```

### Frontend Error Handling:
- Toast notifications for user errors
- Fallback UI states for API failures
- Retry mechanisms for network issues

## Testing Strategy

### Backend Testing Priority:
1. Fragrance CRUD operations
2. Price calculation accuracy
3. Cart management
4. Data validation

### Frontend Integration Testing:
1. API service layer functionality
2. State management with real data
3. Error boundary testing
4. Loading states

## Migration Plan

### Step 1: Backend Foundation
- Set up database models
- Implement core APIs
- Seed initial data

### Step 2: Frontend API Integration
- Create API service layer
- Replace mock data gradually
- Update components one by one  

### Step 3: Testing & Polish
- End-to-end testing
- Performance optimization
- Bug fixes and refinements

---

**Success Criteria:**
- All mock data replaced with real API calls
- Full fragrance creation, saving, and cart management
- Seamless user experience with real-time price updates
- Persistent data storage with MongoDB
- Error handling and user feedback