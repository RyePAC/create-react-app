// Mock data for fragrance creation app

export const scentCategories = {
  top: [
    { id: 'bergamot', name: 'Bergamot', category: 'Citrus', intensity: 'Light', description: 'Fresh, citrusy, and uplifting' },
    { id: 'lemon', name: 'Lemon', category: 'Citrus', intensity: 'Medium', description: 'Bright, zesty, and energizing' },
    { id: 'lavender', name: 'Lavender', category: 'Herbal', intensity: 'Light', description: 'Calming, floral, and relaxing' },
    { id: 'mint', name: 'Mint', category: 'Fresh', intensity: 'Strong', description: 'Cool, refreshing, and invigorating' },
    { id: 'grapefruit', name: 'Grapefruit', category: 'Citrus', intensity: 'Medium', description: 'Tangy, fresh, and vibrant' },
    { id: 'basil', name: 'Basil', category: 'Herbal', intensity: 'Medium', description: 'Green, aromatic, and sophisticated' }
  ],
  middle: [
    { id: 'rose', name: 'Rose', category: 'Floral', intensity: 'Medium', description: 'Romantic, elegant, and timeless' },
    { id: 'jasmine', name: 'Jasmine', category: 'Floral', intensity: 'Strong', description: 'Exotic, sensual, and intoxicating' },
    { id: 'geranium', name: 'Geranium', category: 'Floral', intensity: 'Light', description: 'Fresh, green, and balanced' },
    { id: 'cinnamon', name: 'Cinnamon', category: 'Spicy', intensity: 'Strong', description: 'Warm, spicy, and comforting' },
    { id: 'cardamom', name: 'Cardamom', category: 'Spicy', intensity: 'Medium', description: 'Exotic, aromatic, and mysterious' },
    { id: 'ylang-ylang', name: 'Ylang-Ylang', category: 'Floral', intensity: 'Strong', description: 'Sweet, tropical, and captivating' }
  ],
  base: [
    { id: 'sandalwood', name: 'Sandalwood', category: 'Woody', intensity: 'Medium', description: 'Creamy, warm, and grounding' },
    { id: 'cedar', name: 'Cedar', category: 'Woody', intensity: 'Strong', description: 'Dry, masculine, and enduring' },
    { id: 'vanilla', name: 'Vanilla', category: 'Oriental', intensity: 'Medium', description: 'Sweet, comforting, and addictive' },
    { id: 'musk', name: 'Musk', category: 'Oriental', intensity: 'Strong', description: 'Sensual, deep, and magnetic' },
    { id: 'amber', name: 'Amber', category: 'Oriental', intensity: 'Medium', description: 'Warm, resinous, and luxurious' },
    { id: 'patchouli', name: 'Patchouli', category: 'Earthy', intensity: 'Strong', description: 'Rich, earthy, and mysterious' }
  ]
};

export const bottleDesigns = [
  { id: 'classic', name: 'Classic Rectangle', preview: '💎', price: 25 },
  { id: 'round', name: 'Round Elegance', preview: '⚪', price: 30 },
  { id: 'diamond', name: 'Diamond Cut', preview: '💠', price: 45 },
  { id: 'vintage', name: 'Vintage Square', preview: '🔳', price: 35 },
  { id: 'modern', name: 'Modern Cylinder', preview: '🔵', price: 40 }
];

export const concentrationLevels = [
  { id: 'edt', name: 'Eau de Toilette (EDT)', strength: '5-15%', price: 0, description: 'Light and fresh, perfect for daily wear' },
  { id: 'edp', name: 'Eau de Parfum (EDP)', strength: '15-20%', price: 20, description: 'Rich and long-lasting, ideal for special occasions' },
  { id: 'parfum', name: 'Parfum', strength: '20-30%', price: 50, description: 'Most concentrated and luxurious option' }
];

export const labelColors = [
  { id: 'black', name: 'Midnight Black', color: '#000000' },
  { id: 'gold', name: 'Luxury Gold', color: '#FFD700' },
  { id: 'silver', name: 'Sterling Silver', color: '#C0C0C0' },
  { id: 'rose-gold', name: 'Rose Gold', color: '#E8B4B8' },
  { id: 'navy', name: 'Navy Blue', color: '#1B365D' },
  { id: 'burgundy', name: 'Burgundy', color: '#722F37' }
];

export const savedFragrances = [
  {
    id: '1',
    name: 'Summer Breeze',
    notes: {
      top: ['bergamot', 'lemon'],
      middle: ['rose', 'geranium'],
      base: ['sandalwood', 'musk']
    },
    bottle: 'classic',
    concentration: 'edp',
    label: { color: 'gold', text: 'Summer Breeze' },
    price: 125,
    isFavorite: true,
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    name: 'Midnight Mystery',
    notes: {
      top: ['lavender', 'mint'],
      middle: ['jasmine', 'cinnamon'],
      base: ['cedar', 'amber']
    },
    bottle: 'diamond',
    concentration: 'parfum',
    label: { color: 'black', text: 'Midnight Mystery' },
    price: 185,
    isFavorite: false,
    createdAt: '2024-01-10'
  }
];

export const cartItems = [
  {
    id: '1',
    fragranceId: '1',
    name: 'Summer Breeze',
    quantity: 1,
    price: 125,
    size: '50ml'
  }
];

// Pricing calculator
export const calculatePrice = (notes, bottle, concentration, customLabel = false) => {
  const basePrice = 50;
  const notePrice = (notes.top?.length || 0) * 8 + (notes.middle?.length || 0) * 10 + (notes.base?.length || 0) * 12;
  const bottlePrice = bottleDesigns.find(b => b.id === bottle)?.price || 25;
  const concentrationPrice = concentrationLevels.find(c => c.id === concentration)?.price || 0;
  const labelPrice = customLabel ? 15 : 0;
  
  return basePrice + notePrice + bottlePrice + concentrationPrice + labelPrice;
};