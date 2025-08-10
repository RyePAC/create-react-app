import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { toast } from '../hooks/use-toast';
import { savedFragrances, scentCategories } from '../data/mock';
import { Heart, Search, ShoppingCart, Share2, Filter, Calendar, Zap } from 'lucide-react';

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
            <h1 className="text-4xl font-bold text-white mb-2">My Collection</h1>
            <p className="text-slate-400">Manage your custom fragrance collection</p>
          </div>
          <div className="flex items-center space-x-2 mt-4 md:mt-0">
            <Badge variant="secondary" className="bg-slate-800 text-cyan-400 border-cyan-500/20">
              {fragrances.length} Created
            </Badge>
            <Badge variant="outline" className="border-slate-600 text-slate-400">
              {Array.from(favorites).length} Favorites
            </Badge>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 h-4 w-4" />
            <Input 
              placeholder="Search your fragrances..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-slate-800 border-slate-700 text-white placeholder-slate-500 focus:border-cyan-500"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-slate-400" />
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48 bg-slate-800 border-slate-700 text-white">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-700">
                <SelectItem value="recent" className="text-white hover:bg-slate-700">Most Recent</SelectItem>
                <SelectItem value="name" className="text-white hover:bg-slate-700">Name A-Z</SelectItem>
                <SelectItem value="price" className="text-white hover:bg-slate-700">Price High-Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Fragrances Grid */}
        {filteredFragrances.length === 0 ? (
          <Card className="text-center py-12 border-slate-700 bg-slate-800/50 backdrop-blur">
            <CardContent>
              <div className="text-6xl mb-4">🌸</div>
              <h3 className="text-xl font-semibold text-white mb-2">No fragrances found</h3>
              <p className="text-slate-400 mb-6">
                {searchTerm ? 'No fragrances match your search.' : 'Start creating your first custom fragrance!'}
              </p>
              <Button asChild className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-0 shadow-lg shadow-blue-500/25">
                <a href="/create">Create Your First Fragrance</a>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFragrances.map(fragrance => (
              <Card key={fragrance.id} className="group hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-300 hover:-translate-y-1 border-slate-700 bg-slate-800/50 backdrop-blur">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg font-semibold text-white mb-1">
                        {fragrance.name}
                      </CardTitle>
                      <div className="flex items-center space-x-2 text-xs text-slate-500">
                        <Calendar className="h-3 w-3" />
                        <span>{new Date(fragrance.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => toggleFavorite(fragrance.id)}
                      className="p-1 text-slate-400 hover:text-red-400"
                    >
                      <Heart 
                        className={`h-4 w-4 transition-colors ${
                          favorites.has(fragrance.id) 
                            ? 'text-red-500 fill-current' 
                            : 'text-slate-400 hover:text-red-500'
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
                        <span className="font-medium text-slate-300">Top: </span>
                        <span className="text-slate-400">
                          {fragrance.notes.top.map(noteId => getNoteName(noteId, 'top')).join(', ')}
                        </span>
                      </div>
                    )}
                    {fragrance.notes.middle?.length > 0 && (
                      <div className="text-sm">
                        <span className="font-medium text-slate-300">Middle: </span>
                        <span className="text-slate-400">
                          {fragrance.notes.middle.map(noteId => getNoteName(noteId, 'middle')).join(', ')}
                        </span>
                      </div>
                    )}
                    {fragrance.notes.base?.length > 0 && (
                      <div className="text-sm">
                        <span className="font-medium text-slate-300">Base: </span>
                        <span className="text-slate-400">
                          {fragrance.notes.base.map(noteId => getNoteName(noteId, 'base')).join(', ')}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Fragrance Details */}
                  <div className="flex items-center justify-between text-sm">
                    <div className="space-y-1">
                      <Badge variant="outline" className="text-xs border-slate-600 text-slate-400">
                        {fragrance.concentration.toUpperCase()}
                      </Badge>
                      {fragrance.label?.text && (
                        <div className="text-xs text-slate-500">
                          Label: "{fragrance.label.text}"
                        </div>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-white">${fragrance.price}</div>
                      <div className="text-xs text-slate-500">50ml bottle</div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-2 pt-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      onClick={() => shareFragrance(fragrance)}
                      className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-cyan-400"
                    >
                      <Share2 className="h-3 w-3 mr-1" />
                      Share
                    </Button>
                    <Button 
                      size="sm" 
                      onClick={() => addToCart(fragrance)}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-0 shadow-lg shadow-blue-500/20"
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
          <h2 className="text-2xl font-bold text-white mb-4">Ready to Create More?</h2>
          <p className="text-slate-400 mb-6">
            Experiment with new scent combinations and discover your next signature fragrance.
          </p>
          <Button asChild size="lg" className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-0 shadow-lg shadow-blue-500/25">
            <a href="/create">
              <Zap className="mr-2 h-4 w-4" />
              Create New Fragrance
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
};