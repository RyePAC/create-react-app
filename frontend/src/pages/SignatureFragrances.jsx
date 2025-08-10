import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { toast } from '../hooks/use-toast';
import { signatureFragrances, scentCategories } from '../data/mock';
import { Search, ShoppingCart, Star, Filter, Heart, Zap, Crown, Sparkles } from 'lucide-react';

export const SignatureFragrances = () => {
  const [fragrances] = useState(signatureFragrances);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [favorites, setFavorites] = useState(new Set());

  const toggleFavorite = (fragranceId) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(fragranceId)) {
      newFavorites.delete(fragranceId);
      toast({
        title: "Removed from favorites",
        description: "Signature fragrance removed from your favorites."
      });
    } else {
      newFavorites.add(fragranceId);
      toast({
        title: "Added to favorites", 
        description: "Signature fragrance added to your favorites."
      });
    }
    setFavorites(newFavorites);
  };

  const addToCart = (fragrance) => {
    toast({
      title: "Added to Cart!",
      description: `${fragrance.name} has been added to your cart for $${fragrance.price}.`
    });
  };

  const getNoteName = (noteId, category) => {
    return scentCategories[category]?.find(note => note.id === noteId)?.name || noteId;
  };

  const filteredFragrances = fragrances
    .filter(fragrance => {
      const matchesSearch = fragrance.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           fragrance.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           fragrance.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = filterCategory === 'all' || fragrance.category.toLowerCase().includes(filterCategory.toLowerCase());
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'popular':
        default:
          return (b.bestseller ? 1 : 0) - (a.bestseller ? 1 : 0) || b.rating - a.rating;
      }
    });

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4 bg-slate-800 text-cyan-400 border-cyan-500/20 font-mono text-xs tracking-wider">
            <Crown className="h-3 w-3 mr-1" />
            SIGNATURE COLLECTION
          </Badge>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4 tracking-tight">
            Signature Fragrances
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto font-body leading-relaxed">
            Discover our curated collection of premium ready-made fragrances. Each scent is expertly crafted 
            and ready to wear - no mixing required.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 h-4 w-4" />
            <Input 
              placeholder="Search fragrances, notes, or moods..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-slate-800 border-slate-700 text-white placeholder-slate-500 focus:border-cyan-500"
            />
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-slate-400" />
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="w-40 bg-slate-800 border-slate-700 text-white">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  <SelectItem value="all" className="text-white hover:bg-slate-700">All</SelectItem>
                  <SelectItem value="him" className="text-white hover:bg-slate-700">For Him</SelectItem>
                  <SelectItem value="her" className="text-white hover:bg-slate-700">For Her</SelectItem>
                  <SelectItem value="unisex" className="text-white hover:bg-slate-700">Unisex</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48 bg-slate-800 border-slate-700 text-white">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-700">
                <SelectItem value="popular" className="text-white hover:bg-slate-700">Most Popular</SelectItem>
                <SelectItem value="rating" className="text-white hover:bg-slate-700">Highest Rated</SelectItem>
                <SelectItem value="price-low" className="text-white hover:bg-slate-700">Price: Low to High</SelectItem>
                <SelectItem value="price-high" className="text-white hover:bg-slate-700">Price: High to Low</SelectItem>
                <SelectItem value="name" className="text-white hover:bg-slate-700">Name A-Z</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-slate-400 font-mono text-sm">
            Showing {filteredFragrances.length} signature fragrances
          </p>
          <Button asChild variant="outline" className="border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white">
            <Link to="/create">
              <Sparkles className="mr-2 h-4 w-4" />
              Create Custom Instead
            </Link>
          </Button>
        </div>

        {/* Fragrances Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredFragrances.map(fragrance => (
            <Card key={fragrance.id} className="group hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-500 hover:-translate-y-2 border-slate-700 bg-slate-800/50 backdrop-blur overflow-hidden">
              {/* Image Container */}
              <div className="relative h-48 bg-gradient-to-br from-slate-700 to-slate-800 overflow-hidden">
                <img 
                  src={fragrance.image} 
                  alt={fragrance.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20" />
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex gap-2">
                  {fragrance.bestseller && (
                    <Badge className="bg-gradient-to-r from-amber-500 to-orange-600 text-white border-0 font-mono text-xs">
                      <Crown className="h-3 w-3 mr-1" />
                      BESTSELLER
                    </Badge>
                  )}
                  <Badge variant="outline" className="border-slate-600 text-white bg-black/30 backdrop-blur font-mono text-xs">
                    {fragrance.category.toUpperCase()}
                  </Badge>
                </div>

                {/* Favorite Button */}
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => toggleFavorite(fragrance.id)}
                  className="absolute top-3 right-3 p-2 bg-black/30 backdrop-blur text-white hover:text-red-400 hover:bg-black/50"
                >
                  <Heart 
                    className={`h-4 w-4 transition-colors ${
                      favorites.has(fragrance.id) 
                        ? 'text-red-500 fill-current' 
                        : 'text-white'
                    }`} 
                  />
                </Button>

                {/* Discount Badge */}
                {fragrance.originalPrice > fragrance.price && (
                  <div className="absolute bottom-3 right-3">
                    <Badge className="bg-green-600 text-white font-mono text-xs">
                      SAVE ${fragrance.originalPrice - fragrance.price}
                    </Badge>
                  </div>
                )}
              </div>

              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-xl font-display font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                      {fragrance.name}
                    </CardTitle>
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-amber-400 fill-current" />
                        <span className="font-mono text-sm text-slate-300">{fragrance.rating}</span>
                        <span className="text-xs text-slate-500">({fragrance.reviews})</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Description */}
                <p className="text-sm text-slate-400 font-body leading-relaxed line-clamp-2">
                  {fragrance.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {fragrance.tags.slice(0, 3).map(tag => (
                    <Badge key={tag} variant="secondary" className="text-xs bg-slate-700 text-slate-300 hover:bg-slate-600 font-mono">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Scent Notes Preview */}
                <div className="space-y-1">
                  <div className="text-xs text-slate-500 font-mono">SIGNATURE NOTES</div>
                  <div className="text-sm text-slate-300 font-body">
                    <span className="text-cyan-400">Top:</span> {fragrance.notes.top.map(id => getNoteName(id, 'top')).join(', ')}
                  </div>
                </div>

                {/* Pricing */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-700">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-display font-bold text-white">${fragrance.price}</span>
                      {fragrance.originalPrice > fragrance.price && (
                        <span className="text-sm text-slate-500 line-through font-mono">${fragrance.originalPrice}</span>
                      )}
                    </div>
                    <div className="text-xs text-slate-500 font-mono">50ml bottle</div>
                  </div>

                  <Button 
                    onClick={() => addToCart(fragrance)}
                    className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-0 shadow-lg shadow-blue-500/20"
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results State */}
        {filteredFragrances.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-6">🔍</div>
            <h3 className="text-2xl font-display font-bold text-white mb-4">No fragrances found</h3>
            <p className="text-slate-400 mb-8 max-w-md mx-auto font-body">
              Try adjusting your search terms or filters, or create a custom fragrance instead.
            </p>
            <div className="flex gap-4 justify-center">
              <Button onClick={() => setSearchTerm('')} variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                Clear Search
              </Button>
              <Button asChild className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-0">
                <Link to="/create">Create Custom Fragrance</Link>
              </Button>
            </div>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-20 text-center bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 rounded-2xl p-12 border border-slate-700">
          <h2 className="text-3xl font-display font-bold text-white mb-4">Can't Find Your Perfect Scent?</h2>
          <p className="text-slate-300 mb-8 max-w-2xl mx-auto font-body leading-relaxed">
            Create a completely custom fragrance tailored to your unique preferences. 
            Mix your own notes and design your personal signature scent.
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg" className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-0 shadow-lg shadow-blue-500/25">
              <Link to="/create">
                <Zap className="mr-2 h-5 w-5" />
                Create Custom Fragrance
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-cyan-400">
              <Link to="/my-fragrances">
                View My Collection
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};