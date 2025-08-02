import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { toast } from '../hooks/use-toast';
import { savedFragrances, scentCategories } from '../data/mock';
import { Heart, Search, ShoppingCart, Share2, Filter, Calendar } from 'lucide-react';

export const MyFragrances = () => {
  const [fragrances] = useState(savedFragrances);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('recent');
  const [favorites, setFavorites] = useState(new Set(fragrances.filter(f => f.isFavorite).map(f => f.id)));

  const toggleFavorite = (fragranceId) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(fragranceId)) {
      newFavorites.delete(fragranceId);
      toast({
        title: "Removed from favorites",
        description: "Fragrance removed from your favorites."
      });
    } else {
      newFavorites.add(fragranceId);
      toast({
        title: "Added to favorites",
        description: "Fragrance added to your favorites."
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

  const shareFragrance = (fragrance) => {
    toast({
      title: "Fragrance Shared!",
      description: `Share link for ${fragrance.name} has been copied to clipboard.`
    });
  };

  const getNoteName = (noteId, category) => {
    return scentCategories[category]?.find(note => note.id === noteId)?.name || noteId;
  };

  const filteredFragrances = fragrances
    .filter(fragrance => 
      fragrance.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'price':
          return b.price - a.price;
        case 'recent':
        default:
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-stone-800 mb-2">My Fragrances</h1>
            <p className="text-stone-600">Manage your custom fragrance collection</p>
          </div>
          <div className="flex items-center space-x-2 mt-4 md:mt-0">
            <Badge variant="secondary" className="bg-amber-100 text-amber-800">
              {fragrances.length} Created
            </Badge>
            <Badge variant="outline">
              {Array.from(favorites).length} Favorites
            </Badge>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400 h-4 w-4" />
            <Input 
              placeholder="Search your fragrances..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-stone-600" />
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">Most Recent</SelectItem>
                <SelectItem value="name">Name A-Z</SelectItem>
                <SelectItem value="price">Price High-Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Fragrances Grid */}
        {filteredFragrances.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <div className="text-6xl mb-4">🌸</div>
              <h3 className="text-xl font-semibold text-stone-800 mb-2">No fragrances found</h3>
              <p className="text-stone-600 mb-6">
                {searchTerm ? 'No fragrances match your search.' : 'Start creating your first custom fragrance!'}
              </p>
              <Button asChild className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white border-0">
                <a href="/create">Create Your First Fragrance</a>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFragrances.map(fragrance => (
              <Card key={fragrance.id} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg font-semibold text-stone-800 mb-1">
                        {fragrance.name}
                      </CardTitle>
                      <div className="flex items-center space-x-2 text-xs text-stone-500">
                        <Calendar className="h-3 w-3" />
                        <span>{new Date(fragrance.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => toggleFavorite(fragrance.id)}
                      className="p-1"
                    >
                      <Heart 
                        className={`h-4 w-4 transition-colors ${
                          favorites.has(fragrance.id) 
                            ? 'text-red-500 fill-current' 
                            : 'text-stone-400 hover:text-red-500'
                        }`} 
                      />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Fragrance Notes */}
                  <div className="space-y-2">
                    {fragrance.notes.top?.length > 0 && (
                      <div className="text-sm">
                        <span className="font-medium text-stone-700">Top: </span>
                        <span className="text-stone-600">
                          {fragrance.notes.top.map(noteId => getNoteName(noteId, 'top')).join(', ')}
                        </span>
                      </div>
                    )}
                    {fragrance.notes.middle?.length > 0 && (
                      <div className="text-sm">
                        <span className="font-medium text-stone-700">Middle: </span>
                        <span className="text-stone-600">
                          {fragrance.notes.middle.map(noteId => getNoteName(noteId, 'middle')).join(', ')}
                        </span>
                      </div>
                    )}
                    {fragrance.notes.base?.length > 0 && (
                      <div className="text-sm">
                        <span className="font-medium text-stone-700">Base: </span>
                        <span className="text-stone-600">
                          {fragrance.notes.base.map(noteId => getNoteName(noteId, 'base')).join(', ')}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Fragrance Details */}
                  <div className="flex items-center justify-between text-sm">
                    <div className="space-y-1">
                      <Badge variant="outline" className="text-xs">
                        {fragrance.concentration.toUpperCase()}
                      </Badge>
                      {fragrance.label?.text && (
                        <div className="text-xs text-stone-500">
                          Label: "{fragrance.label.text}"
                        </div>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-stone-800">${fragrance.price}</div>
                      <div className="text-xs text-stone-500">50ml bottle</div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-2 pt-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      onClick={() => shareFragrance(fragrance)}
                      className="flex-1"
                    >
                      <Share2 className="h-3 w-3 mr-1" />
                      Share
                    </Button>
                    <Button 
                      size="sm" 
                      onClick={() => addToCart(fragrance)}
                      className="flex-1 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white border-0"
                    >
                      <ShoppingCart className="h-3 w-3 mr-1" />
                      Add to Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Inspiration Section */}
        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold text-stone-800 mb-4">Ready to Create More?</h2>
          <p className="text-stone-600 mb-6">
            Experiment with new scent combinations and discover your next signature fragrance.
          </p>
          <Button asChild size="lg" className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white border-0">
            <a href="/create">
              Create New Fragrance
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
};