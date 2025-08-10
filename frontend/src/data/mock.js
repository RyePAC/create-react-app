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

export const premiumFixatives = [
  {
    id: 'ambergris-synthetic',
    name: 'Synthetic Ambergris Oil',
    category: 'Marine',
    intensity: 'Strong',
    description: 'Ultra-premium marine fixative that dramatically extends fragrance longevity by 6-8 hours',
    longDescription: 'Our signature synthetic ambergris oil provides exceptional fixative properties, creating a smooth, warm base that allows other notes to bloom naturally while ensuring your fragrance lasts all day. This marine-inspired oil adds subtle oceanic depth.',
    price: 35,
    longevityBoost: '6-8 hours',
    sillage: 'Moderate',
    premium: true,
    rarity: 'ultra-rare'
  },
  {
    id: 'white-musk-oil',
    name: 'White Musk Carrier Oil',
    category: 'Clean',
    intensity: 'Medium',
    description: 'Clean, skin-like fixative oil that enhances projection and adds 4-5 hours of wear time',
    longDescription: 'This refined white musk oil acts as a superior carrier base, enhancing the projection of your custom fragrance while adding a clean, skin-like quality. Creates a personal scent bubble that draws people closer.',
    price: 25,
    longevityBoost: '4-5 hours',
    sillage: 'Strong',
    premium: true,
    rarity: 'rare'
  },
  {
    id: 'iso-e-super-oil',
    name: 'ISO E Super Enhancer',
    category: 'Woody',
    intensity: 'Light',
    description: 'Invisible woody fixative that makes fragrances last 5-6 hours longer with magnetic appeal',
    longDescription: 'The legendary ISO E Super in oil form creates an invisible woody halo around your fragrance. Known for its magnetic properties, it extends wear time while adding subconscious appeal and sophistication to any blend.',
    price: 40,
    longevityBoust: '5-6 hours',
    sillage: 'Subtle',
    premium: true,
    rarity: 'ultra-rare'
  },
  {
    id: 'benzoin-resin-oil',
    name: 'Benzoin Resin Fixative',
    category: 'Balsamic',
    intensity: 'Strong',
    description: 'Rich balsamic oil that provides 4-6 hours extra longevity with warm, vanilla-like depth',
    longDescription: 'Premium benzoin resin oil extracted from Styrax trees provides exceptional fixative properties. Adds warm, vanilla-balsamic depth while significantly extending fragrance performance. Perfect for evening and cold weather wear.',
    price: 30,
    longevityBoost: '4-6 hours',
    sillage: 'Moderate',
    premium: true,
    rarity: 'rare'
  },
  {
    id: 'sandalwood-mysore-oil',
    name: 'Mysore Sandalwood Oil',
    category: 'Woody',
    intensity: 'Medium',
    description: 'Legendary fixative oil from Indian Mysore sandalwood, extends wear by 5-7 hours',
    longDescription: 'Authentic Mysore sandalwood oil, considered the gold standard of natural fixatives. This creamy, lactonic oil not only extends fragrance longevity but adds incomparable depth and sophistication to any blend.',
    price: 50,
    longevityBoost: '5-7 hours',
    sillage: 'Moderate',
    premium: true,
    rarity: 'legendary'
  },
  {
    id: 'civet-synthetic-oil',
    name: 'Synthetic Civet Oil',
    category: 'Animalic',
    intensity: 'Strong',
    description: 'Powerful animalic fixative that creates 7-9 hours longevity with magnetic presence',
    longDescription: 'Our ethically-sourced synthetic civet oil provides the most powerful fixative properties available. Creates magnetic presence and extends fragrance performance beyond 8 hours. Use sparingly for extraordinary longevity.',
    price: 60,
    longevityBoost: '7-9 hours',
    sillage: 'Very Strong',
    premium: true,
    rarity: 'legendary'
  }
];

export const signatureFragrances = [
  {
    id: 'urban-noir',
    name: 'Urban Noir',
    type: 'signature',
    category: 'Unisex',
    price: 145,
    originalPrice: 165,
    description: 'A sophisticated blend that captures the essence of city nights with bergamot, black pepper, and smoky cedar.',
    longDescription: 'Urban Noir embodies the mysterious allure of metropolitan evenings. Opening with crisp bergamot and electric mint, it evolves into a heart of black pepper and geranium before settling into a base of smoky cedar and magnetic musk. Perfect for the modern urban dweller who commands attention.',
    notes: {
      top: ['bergamot', 'mint'],
      middle: ['geranium', 'cardamom'],
      base: ['cedar', 'musk']
    },
    bottle: 'diamond',
    concentration: 'edp',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400',
    bestseller: true,
    rating: 4.8,
    reviews: 247,
    tags: ['Bold', 'Night', 'Sophisticated', 'Unisex']
  },
  {
    id: 'electric-dreams',
    name: 'Electric Dreams',
    type: 'signature',
    category: 'For Him',
    price: 125,
    originalPrice: 145,
    description: 'An energizing fusion of citrus and spice that electrifies the senses with grapefruit, cinnamon, and amber.',
    longDescription: 'Electric Dreams pulses with modern energy and confidence. Bright grapefruit and zesty lemon create an invigorating opening, while warm cinnamon and exotic cardamom provide masculine depth. The base of rich amber and smooth sandalwood leaves a lasting impression of power and sophistication.',
    notes: {
      top: ['grapefruit', 'lemon'],
      middle: ['cinnamon', 'cardamom'],  
      base: ['amber', 'sandalwood']
    },
    bottle: 'modern',
    concentration: 'edt',
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400',
    bestseller: false,
    rating: 4.6,
    reviews: 189,
    tags: ['Energetic', 'Masculine', 'Citrus', 'Confident']
  },
  {
    id: 'midnight-bloom',
    name: 'Midnight Bloom',
    type: 'signature', 
    category: 'For Her',
    price: 155,
    originalPrice: 175,
    description: 'An intoxicating floral symphony featuring jasmine, rose, and vanilla that blooms in the darkness.',
    longDescription: 'Midnight Bloom captures the intoxicating beauty of flowers that open under moonlight. Delicate lavender and fresh bergamot give way to a heart of passionate jasmine and romantic rose. The base of creamy vanilla and sensual musk creates an unforgettable feminine presence that lingers like a beautiful memory.',
    notes: {
      top: ['lavender', 'bergamot'],
      middle: ['jasmine', 'rose'],
      base: ['vanilla', 'musk']
    },
    bottle: 'vintage',
    concentration: 'edp',
    image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59d75?w=400',
    bestseller: true,
    rating: 4.9,
    reviews: 312,
    tags: ['Floral', 'Romantic', 'Evening', 'Feminine']
  },
  {
    id: 'cyber-zen',
    name: 'Cyber Zen',
    type: 'signature',
    category: 'Unisex',
    price: 135,
    originalPrice: 155,
    description: 'A balanced fusion of technology and nature with mint, ylang-ylang, and patchouli for digital nomads.',
    longDescription: 'Cyber Zen represents the perfect balance between digital innovation and natural harmony. Cool mint and aromatic basil create a refreshing tech-inspired opening, while exotic ylang-ylang and warm cinnamon provide human connection. The earthy base of patchouli and smooth sandalwood grounds this modern masterpiece.',
    notes: {
      top: ['mint', 'basil'],
      middle: ['ylang-ylang', 'cinnamon'],
      base: ['patchouli', 'sandalwood']
    },
    bottle: 'round',
    concentration: 'edp',
    image: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400',
    bestseller: false,
    rating: 4.7,
    reviews: 156,
    tags: ['Balanced', 'Modern', 'Zen', 'Tech-Inspired']
  },
  {
    id: 'neon-nights',
    name: 'Neon Nights',
    type: 'signature',
    category: 'For Him',
    price: 165,
    originalPrice: 185,
    description: 'An electric clubbing scent with grapefruit, black pepper, and smoky amber for night owls.',
    longDescription: 'Neon Nights captures the electric energy of city nightlife. Vibrant grapefruit and cooling mint create an energizing rush, while spicy black pepper and warm cardamom fuel the night. The intense base of smoky amber and mysterious patchouli ensures you\'ll be remembered long after last call.',
    notes: {
      top: ['grapefruit', 'mint'],
      middle: ['cardamom', 'cinnamon'], 
      base: ['amber', 'patchouli']
    },
    bottle: 'diamond',
    concentration: 'parfum',
    image: 'https://images.unsplash.com/photo-1565548192-b5b9c0b1a3f5?w=400',
    bestseller: false,
    rating: 4.5,
    reviews: 203,
    tags: ['Intense', 'Nightlife', 'Electric', 'Bold']
  },
  {
    id: 'digital-rose',
    name: 'Digital Rose',
    type: 'signature',
    category: 'For Her', 
    price: 142,
    originalPrice: 162,
    description: 'A modern floral reinterpretation with rose, geranium, and cedar for the contemporary woman.',
    longDescription: 'Digital Rose reimagines classic femininity for the digital age. Fresh lavender and bright lemon create a contemporary opening, while romantic rose and balanced geranium form the floral heart. The surprising base of masculine cedar and warm vanilla creates a complex, modern fragrance for confident women.',
    notes: {
      top: ['lavender', 'lemon'],
      middle: ['rose', 'geranium'],
      base: ['cedar', 'vanilla']
    },
    bottle: 'classic',
    concentration: 'edp',
    image: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=400',
    bestseller: true,
    rating: 4.8,
    reviews: 278,
    tags: ['Modern', 'Floral', 'Contemporary', 'Confident']
  }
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
export const calculatePrice = (notes, bottle, concentration, customLabel = false, selectedFixatives = []) => {
  const basePrice = 50;
  const notePrice = (notes.top?.length || 0) * 8 + (notes.middle?.length || 0) * 10 + (notes.base?.length || 0) * 12;
  const bottlePrice = bottleDesigns.find(b => b.id === bottle)?.price || 25;
  const concentrationPrice = concentrationLevels.find(c => c.id === concentration)?.price || 0;
  const labelPrice = customLabel ? 15 : 0;
  
  // Calculate fixative oils price
  const fixativePrice = selectedFixatives.reduce((total, fixativeId) => {
    const fixative = premiumFixatives.find(f => f.id === fixativeId);
    return total + (fixative ? fixative.price : 0);
  }, 0);
  
  return basePrice + notePrice + bottlePrice + concentrationPrice + labelPrice + fixativePrice;
};