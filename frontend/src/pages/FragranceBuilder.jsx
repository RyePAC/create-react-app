import React, { useState, useEffect } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Separator } from '../components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { toast } from '../hooks/use-toast';
import { scentCategories, bottleDesigns, concentrationLevels, labelColors, premiumFixatives, calculatePrice } from '../data/mock';
import { Plus, Minus, Sparkles, Palette, ShoppingCart, Save, Droplet, Crown, Clock } from 'lucide-react';

export const FragranceBuilder = () => {
  const [selectedNotes, setSelectedNotes] = useState({ top: [], middle: [], base: [] });
  const [selectedFixatives, setSelectedFixatives] = useState([]);
  const [selectedBottle, setSelectedBottle] = useState('classic');
  const [concentration, setConcentration] = useState('edt');
  const [fragranceName, setFragranceName] = useState('');
  const [labelText, setLabelText] = useState('');
  const [labelColor, setLabelColor] = useState('black');
  const [currentPrice, setCurrentPrice] = useState(0);

  useEffect(() => {
    const price = calculatePrice(selectedNotes, selectedBottle, concentration, labelText.length > 0, selectedFixatives);
    setCurrentPrice(price);
  }, [selectedNotes, selectedBottle, concentration, labelText, selectedFixatives]);

  const addNote = (noteId, category) => {
    if (selectedNotes[category].length >= 3) {
      toast({
        title: "Maximum notes reached",
        description: `You can select up to 3 ${category} notes.`,
        variant: "destructive"
      });
      return;
    }
    
    if (!selectedNotes[category].includes(noteId)) {
      setSelectedNotes(prev => ({
        ...prev,
        [category]: [...prev[category], noteId]
      }));
    }
  };

  const removeNote = (noteId, category) => {
    setSelectedNotes(prev => ({
      ...prev,
      [category]: prev[category].filter(id => id !== noteId)
    }));
  };

  const addFixative = (fixativeId) => {
    if (selectedFixatives.length >= 2) {
      toast({
        title: "Maximum fixatives reached",
        description: "You can select up to 2 premium fixative oils for optimal performance.",
        variant: "destructive"
      });
      return;
    }

    if (!selectedFixatives.includes(fixativeId)) {
      setSelectedFixatives(prev => [...prev, fixativeId]);
      const fixative = premiumFixatives.find(f => f.id === fixativeId);
      toast({
        title: "Premium Fixative Added!",
        description: `${fixative.name} will extend your fragrance longevity by ${fixative.longevityBoost}.`,
      });
    }
  };

  const removeFixative = (fixativeId) => {
    setSelectedFixatives(prev => prev.filter(id => id !== fixativeId));
  };

  const calculateTotalLongevity = () => {
    const baseHours = concentration === 'edt' ? 4 : concentration === 'edp' ? 6 : 8;
    const fixativeBonus = selectedFixatives.reduce((total, fixativeId) => {
      const fixative = premiumFixatives.find(f => f.id === fixativeId);
      if (fixative) {
        const hours = parseInt(fixative.longevityBoost.split('-')[0]);
        return total + hours;
      }
      return total;
    }, 0);
    return baseHours + fixativeBonus;
  };

  const saveFragrance = () => {
    if (selectedNotes.top.length === 0 && selectedNotes.middle.length === 0 && selectedNotes.base.length === 0) {
      toast({
        title: "No notes selected",
        description: "Please select at least one scent note to create your fragrance.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Fragrance Saved!",
      description: `${fragranceName || 'Your custom fragrance'} has been saved to your collection.`
    });
  };

  const addToCart = () => {
    if (selectedNotes.top.length === 0 && selectedNotes.middle.length === 0 && selectedNotes.base.length === 0) {
      toast({
        title: "No notes selected",
        description: "Please select at least one scent note before adding to cart.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Added to Cart!",
      description: `${fragranceName || 'Your custom fragrance'} has been added to your cart for $${currentPrice}.`
    });
  };

  const renderNoteSelection = (category, categoryNotes) => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-display font-semibold text-white capitalize tracking-tight">{category} Notes</h3>
        <Badge variant="outline" className="border-slate-600 text-slate-400 font-mono text-xs">{selectedNotes[category].length}/3</Badge>
      </div>
      <div className="grid gap-3">
        {categoryNotes.map(note => {
          const isSelected = selectedNotes[category].includes(note.id);
          return (
            <Card 
              key={note.id} 
              className={`cursor-pointer transition-all duration-200 ${
                isSelected 
                  ? 'ring-2 ring-cyan-500 bg-cyan-500/10 border-cyan-500/20' 
                  : 'hover:shadow-lg hover:bg-slate-700/50 border-slate-700 bg-slate-800/30'
              }`}
              onClick={() => isSelected ? removeNote(note.id, category) : addNote(note.id, category)}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h4 className="font-display font-medium text-white tracking-tight">{note.name}</h4>
                      <Badge 
                        variant={isSelected ? "default" : "secondary"} 
                        className={`text-xs font-mono ${
                          isSelected 
                            ? "bg-cyan-600 text-white" 
                            : "bg-slate-700 text-slate-300"
                        }`}
                      >
                        {note.category}
                      </Badge>
                    </div>
                    <p className="text-sm text-slate-400 mt-1 font-body leading-relaxed">{note.description}</p>
                    <p className="text-xs text-slate-500 mt-1 font-mono">Intensity: {note.intensity}</p>
                  </div>
                  <Button 
                    size="sm" 
                    variant={isSelected ? "destructive" : "outline"}
                    className={`ml-4 ${
                      isSelected 
                        ? "bg-red-600 hover:bg-red-700" 
                        : "border-slate-600 text-slate-300 hover:bg-slate-700"
                    }`}
                  >
                    {isSelected ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-display font-bold text-white mb-4 tracking-tight">Engineer Your Signature Protocol</h1>
          <p className="text-slate-400 max-w-2xl mx-auto font-body">
            Design your precision scent by selecting molecular notes, optimizing longevity systems, and choosing delivery mechanisms.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Panel - Creation Process */}
          <div className="lg:col-span-2 space-y-6">
            <Tabs defaultValue="notes" className="w-full">
              <TabsList className="grid w-full grid-cols-4 bg-slate-800 border-slate-700">
                <TabsTrigger value="notes" className="flex items-center space-x-2 data-[state=active]:bg-slate-700 data-[state=active]:text-cyan-400">
                  <Sparkles className="h-4 w-4" />
                  <span>Notes</span>
                </TabsTrigger>
                <TabsTrigger value="fixatives" className="flex items-center space-x-2 data-[state=active]:bg-slate-700 data-[state=active]:text-cyan-400">
                  <Droplet className="h-4 w-4" />
                  <span>Longevity</span>
                </TabsTrigger>
                <TabsTrigger value="bottle" className="flex items-center space-x-2 data-[state=active]:bg-slate-700 data-[state=active]:text-cyan-400">
                  <Palette className="h-4 w-4" />
                  <span>Bottle</span>
                </TabsTrigger>
                <TabsTrigger value="details" className="flex items-center space-x-2 data-[state=active]:bg-slate-700 data-[state=active]:text-cyan-400">
                  <Save className="h-4 w-4" />
                  <span>Details</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="notes" className="space-y-6">
                <Card className="border-slate-700 bg-slate-800/50 backdrop-blur">
                  <CardHeader>
                    <CardTitle className="text-white font-display">Select Your Scent Notes</CardTitle>
                    <CardDescription className="text-slate-400 font-body">
                      Choose up to 3 notes from each category to create your unique fragrance pyramid.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-8">
                    {renderNoteSelection('top', scentCategories.top)}
                    <Separator className="bg-slate-700" />
                    {renderNoteSelection('middle', scentCategories.middle)}
                    <Separator className="bg-slate-700" />
                    {renderNoteSelection('base', scentCategories.base)}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="fixatives" className="space-y-6">
                <Card className="border-slate-700 bg-slate-800/50 backdrop-blur">
                  <CardHeader>
                    <div className="flex items-center space-x-2 mb-2">
                      <Crown className="h-5 w-5 text-amber-500" />
                      <CardTitle className="text-white font-display">Premium Longevity Oils</CardTitle>
                    </div>
                    <CardDescription className="text-slate-400 font-body">
                      Add professional-grade fixative oils to dramatically extend your fragrance's lasting power. 
                      <span className="text-cyan-400"> Select up to 2 oils for maximum performance.</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {/* Current Longevity Display */}
                    <div className="mb-6 p-4 bg-gradient-to-r from-blue-600/10 to-cyan-600/10 border border-cyan-500/20 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-cyan-400" />
                          <span className="text-white font-medium">Estimated Longevity:</span>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-cyan-400">{calculateTotalLongevity()}+ hours</div>
                          <div className="text-xs text-slate-400">
                            {selectedFixatives.length > 0 ? 'With Premium Oils' : 'Base Formula'}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Selected Fixatives */}
                    {selectedFixatives.length > 0 && (
                      <div className="mb-6">
                        <h4 className="font-display font-medium text-white mb-3">Selected Longevity Enhancers:</h4>
                        <div className="space-y-2">
                          {selectedFixatives.map(fixativeId => {
                            const fixative = premiumFixatives.find(f => f.id === fixativeId);
                            return (
                              <div key={fixativeId} className="flex items-center justify-between p-3 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
                                <div className="flex items-center space-x-3">
                                  <div className="p-1 bg-cyan-500/20 rounded">
                                    <Droplet className="h-3 w-3 text-cyan-400" />
                                  </div>
                                  <div>
                                    <div className="text-white font-medium text-sm">{fixative.name}</div>
                                    <div className="text-cyan-400 text-xs">+{fixative.longevityBoost}</div>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <span className="text-white font-mono text-sm">+${fixative.price}</span>
                                  <Button 
                                    size="sm" 
                                    variant="destructive"
                                    onClick={() => removeFixative(fixativeId)}
                                    className="h-6 w-6 p-0"
                                  >
                                    <Minus className="h-3 w-3" />
                                  </Button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Available Fixatives */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="font-display font-medium text-white">Premium Fixative Oils</h4>
                        <Badge variant="outline" className="border-slate-600 text-slate-400 font-mono text-xs">
                          {selectedFixatives.length}/2 selected
                        </Badge>
                      </div>

                      {premiumFixatives.map(fixative => {
                        const isSelected = selectedFixatives.includes(fixative.id);
                        const getRarityColor = (rarity) => {
                          switch(rarity) {
                            case 'legendary': return 'from-amber-500 to-yellow-600';
                            case 'ultra-rare': return 'from-purple-500 to-pink-600';
                            case 'rare': return 'from-blue-500 to-cyan-600';
                            default: return 'from-slate-500 to-slate-600';
                          }
                        };

                        return (
                          <Card 
                            key={fixative.id}
                            className={`cursor-pointer transition-all duration-200 ${
                              isSelected 
                                ? 'ring-2 ring-cyan-500 bg-cyan-500/10 border-cyan-500/20' 
                                : 'hover:shadow-lg hover:bg-slate-700/50 border-slate-700 bg-slate-800/30'
                            } ${selectedFixatives.length >= 2 && !isSelected ? 'opacity-50 cursor-not-allowed' : ''}`}
                            onClick={() => {
                              if (selectedFixatives.length >= 2 && !isSelected) return;
                              isSelected ? removeFixative(fixative.id) : addFixative(fixative.id);
                            }}
                          >
                            <CardContent className="p-4">
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2 mb-2">
                                    <h5 className="font-display font-medium text-white tracking-tight">{fixative.name}</h5>
                                    <Badge 
                                      className={`text-xs font-mono bg-gradient-to-r ${getRarityColor(fixative.rarity)} text-white border-0`}
                                    >
                                      {fixative.rarity.replace('-', ' ').toUpperCase()}
                                    </Badge>
                                  </div>
                                  
                                  <p className="text-sm text-slate-400 font-body leading-relaxed mb-3">{fixative.description}</p>
                                  
                                  <div className="flex items-center space-x-4 text-xs">
                                    <div className="flex items-center space-x-1">
                                      <Clock className="h-3 w-3 text-cyan-400" />
                                      <span className="text-cyan-400">+{fixative.longevityBoost}</span>
                                    </div>
                                    <div className="text-slate-500">
                                      Sillage: {fixative.sillage}
                                    </div>
                                    <div className="text-slate-500">
                                      {fixative.category}
                                    </div>
                                  </div>
                                </div>
                                
                                <div className="flex flex-col items-end space-y-2 ml-4">
                                  <div className="text-right">
                                    <div className="text-lg font-bold text-white">+${fixative.price}</div>
                                  </div>
                                  <Button 
                                    size="sm" 
                                    variant={isSelected ? "destructive" : "outline"}
                                    className={`${
                                      isSelected 
                                        ? "bg-red-600 hover:bg-red-700" 
                                        : "border-slate-600 text-slate-300 hover:bg-slate-700"
                                    } ${selectedFixatives.length >= 2 && !isSelected ? 'opacity-50' : ''}`}
                                    disabled={selectedFixatives.length >= 2 && !isSelected}
                                  >
                                    {isSelected ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                                  </Button>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>

                    {/* Pro Tip */}
                    <div className="mt-6 p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                      <div className="flex items-start space-x-2">
                        <Crown className="h-4 w-4 text-amber-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <h5 className="text-amber-400 font-medium text-sm mb-1">Pro Tip</h5>
                          <p className="text-xs text-slate-300 font-body leading-relaxed">
                            Combine different fixative categories for optimal performance. Marine + Woody oils create 
                            exceptional longevity, while Clean + Balsamic oils provide excellent projection.
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="bottle" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Customize Your Bottle</CardTitle>
                    <CardDescription>
                      Choose your bottle design and personalize with custom labels.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <Label className="text-base font-medium">Bottle Design</Label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-3">
                        {bottleDesigns.map(bottle => (
                          <Card 
                            key={bottle.id}
                            className={`cursor-pointer transition-all duration-200 ${
                              selectedBottle === bottle.id ? 'ring-2 ring-amber-500 bg-amber-50' : 'hover:shadow-md'
                            }`}
                            onClick={() => setSelectedBottle(bottle.id)}
                          >
                            <CardContent className="p-4 text-center">
                              <div className="text-3xl mb-2">{bottle.preview}</div>
                              <h4 className="font-medium text-stone-800 text-sm">{bottle.name}</h4>
                              <p className="text-xs text-stone-600">+${bottle.price}</p>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="label-text" className="text-base font-medium">Custom Label Text</Label>
                        <Input 
                          id="label-text"
                          placeholder="Enter label text"
                          value={labelText}
                          onChange={(e) => setLabelText(e.target.value)}
                          className="mt-2"
                        />
                        <p className="text-xs text-stone-500 mt-1">+$15 for custom labels</p>
                      </div>
                      
                      <div>
                        <Label className="text-base font-medium">Label Color</Label>
                        <Select value={labelColor} onValueChange={setLabelColor}>
                          <SelectTrigger className="mt-2">
                            <SelectValue placeholder="Choose color" />
                          </SelectTrigger>
                          <SelectContent>
                            {labelColors.map(color => (
                              <SelectItem key={color.id} value={color.id}>
                                <div className="flex items-center space-x-2">
                                  <div 
                                    className="w-4 h-4 rounded-full border"
                                    style={{ backgroundColor: color.color }}
                                  />
                                  <span>{color.name}</span>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="details" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Fragrance Details</CardTitle>
                    <CardDescription>
                      Name your fragrance and choose the concentration level.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <Label htmlFor="fragrance-name" className="text-base font-medium">Fragrance Name</Label>
                      <Input 
                        id="fragrance-name"
                        placeholder="Enter a name for your fragrance"
                        value={fragranceName}
                        onChange={(e) => setFragranceName(e.target.value)}
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label className="text-base font-medium">Concentration Level</Label>
                      <div className="grid gap-3 mt-3">
                        {concentrationLevels.map(level => (
                          <Card 
                            key={level.id}
                            className={`cursor-pointer transition-all duration-200 ${
                              concentration === level.id ? 'ring-2 ring-amber-500 bg-amber-50' : 'hover:shadow-md'
                            }`}
                            onClick={() => setConcentration(level.id)}
                          >
                            <CardContent className="p-4">
                              <div className="flex items-center justify-between">
                                <div>
                                  <h4 className="font-medium text-stone-800">{level.name}</h4>
                                  <p className="text-sm text-stone-600">{level.description}</p>
                                  <Badge variant="outline" className="mt-1 text-xs">{level.strength}</Badge>
                                </div>
                                <div className="text-right">
                                  <p className="font-medium text-stone-800">
                                    {level.price > 0 ? `+$${level.price}` : 'Included'}
                                  </p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Panel - Preview & Actions */}
          <div className="space-y-6">
            <Card className="sticky top-24 border-slate-700 bg-slate-800/50 backdrop-blur">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Sparkles className="h-5 w-5 text-cyan-400" />
                  <span className="text-white">Your Creation</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-medium text-white mb-2">
                    {fragranceName || 'Untitled Fragrance'}
                  </h3>
                  <div className="space-y-2 text-sm">
                    {selectedNotes.top.length > 0 && (
                      <div>
                        <span className="font-medium text-slate-300">Top: </span>
                        <span className="text-slate-400">
                          {selectedNotes.top.map(id => 
                            scentCategories.top.find(n => n.id === id)?.name
                          ).join(', ')}
                        </span>
                      </div>
                    )}
                    {selectedNotes.middle.length > 0 && (
                      <div>
                        <span className="font-medium text-slate-300">Middle: </span>
                        <span className="text-slate-400">
                          {selectedNotes.middle.map(id => 
                            scentCategories.middle.find(n => n.id === id)?.name
                          ).join(', ')}
                        </span>
                      </div>
                    )}
                    {selectedNotes.base.length > 0 && (
                      <div>
                        <span className="font-medium text-slate-300">Base: </span>
                        <span className="text-slate-400">
                          {selectedNotes.base.map(id => 
                            scentCategories.base.find(n => n.id === id)?.name
                          ).join(', ')}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <Separator className="bg-slate-700" />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Bottle:</span>
                    <span className="text-white">{bottleDesigns.find(b => b.id === selectedBottle)?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Concentration:</span>
                    <span className="text-white">{concentrationLevels.find(c => c.id === concentration)?.name}</span>
                  </div>
                  {selectedFixatives.length > 0 && (
                    <div className="flex justify-between">
                      <span className="text-slate-400">Longevity:</span>
                      <span className="text-cyan-400 font-mono">{calculateTotalLongevity()}+ hours</span>
                    </div>
                  )}
                  {labelText && (
                    <div className="flex justify-between">
                      <span className="text-slate-400">Label:</span>
                      <span className="text-white">"{labelText}"</span>
                    </div>
                  )}
                </div>

                <Separator className="bg-slate-700" />

                <div className="text-center">
                  <div className="text-2xl font-bold text-white mb-1">${currentPrice}</div>
                  <p className="text-xs text-slate-500">50ml bottle</p>
                </div>

                <div className="space-y-3">
                  <Button onClick={saveFragrance} variant="outline" className="w-full border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-cyan-400">
                    <Save className="mr-2 h-4 w-4" />
                    Save to Collection
                  </Button>
                  <Button onClick={addToCart} className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-0 shadow-lg shadow-blue-500/25">
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};