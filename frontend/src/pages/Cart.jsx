import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Separator } from '../components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { toast } from '../hooks/use-toast';
import { cartItems } from '../data/mock';
import { ShoppingCart, Plus, Minus, Trash2, CreditCard, Truck, Gift } from 'lucide-react';

export const Cart = () => {
  const [items, setItems] = useState(cartItems);
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [shippingMethod, setShippingMethod] = useState('standard');

  const shippingOptions = [
    { id: 'standard', name: 'Standard Delivery', time: '5-7 business days', price: 0 },
    { id: 'express', name: 'Express Delivery', time: '2-3 business days', price: 15 },
    { id: 'overnight', name: 'Overnight Delivery', time: 'Next business day', price: 35 }
  ];

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(itemId);
      return;
    }
    
    setItems(prevItems => 
      prevItems.map(item => 
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (itemId) => {
    setItems(prevItems => prevItems.filter(item => item.id !== itemId));
    toast({
      title: "Item Removed",
      description: "Item has been removed from your cart."
    });
  };

  const applyPromoCode = () => {
    const validCodes = {
      'FIRST10': { discount: 10, type: 'percentage' },
      'WELCOME': { discount: 15, type: 'fixed' },
      'FRAGRANCE20': { discount: 20, type: 'percentage' }
    };

    if (validCodes[promoCode.toUpperCase()]) {
      setAppliedPromo({
        code: promoCode.toUpperCase(),
        ...validCodes[promoCode.toUpperCase()]
      });
      toast({
        title: "Promo Code Applied!",
        description: `You saved with code ${promoCode.toUpperCase()}`
      });
    } else {
      toast({
        title: "Invalid Code",
        description: "Please enter a valid promo code.",
        variant: "destructive"
      });
    }
    setPromoCode('');
  };

  const calculateSubtotal = () => {
    return items.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const calculateShipping = () => {
    const selectedShipping = shippingOptions.find(option => option.id === shippingMethod);
    return selectedShipping ? selectedShipping.price : 0;
  };

  const calculateDiscount = () => {
    if (!appliedPromo) return 0;
    const subtotal = calculateSubtotal();
    
    if (appliedPromo.type === 'percentage') {
      return (subtotal * appliedPromo.discount) / 100;
    } else {
      return Math.min(appliedPromo.discount, subtotal);
    }
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateShipping() - calculateDiscount();
  };

  const proceedToCheckout = () => {
    if (items.length === 0) {
      toast({
        title: "Cart Empty",
        description: "Please add items to your cart before checkout.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Proceeding to Checkout",
      description: `Redirecting to secure payment for $${calculateTotal().toFixed(2)}`
    });
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex items-center space-x-3 mb-8">
          <ShoppingCart className="h-8 w-8 text-amber-600" />
          <div>
            <h1 className="text-4xl font-bold text-stone-800">Shopping Cart</h1>
            <p className="text-stone-600">Review your custom fragrances</p>
          </div>
        </div>

        {items.length === 0 ? (
          <Card className="text-center py-16">
            <CardContent>
              <div className="text-6xl mb-4">🛍️</div>
              <h3 className="text-xl font-semibold text-stone-800 mb-2">Your cart is empty</h3>
              <p className="text-stone-600 mb-6">
                Start creating your custom fragrances to add them to your cart.
              </p>
              <Button asChild size="lg" className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white border-0">
                <a href="/create">Create Fragrance</a>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Cart Items ({items.length})</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {items.map(item => (
                    <div key={item.id} className="flex items-center space-x-4 p-4 border border-stone-200 rounded-lg">
                      <div className="flex-1">
                        <h3 className="font-semibold text-stone-800">{item.name}</h3>
                        <p className="text-sm text-stone-600">{item.size} bottle</p>
                        <Badge variant="outline" className="mt-1 text-xs">Custom Blend</Badge>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      
                      <div className="text-right">
                        <div className="font-semibold text-stone-800">${(item.price * item.quantity).toFixed(2)}</div>
                        <div className="text-sm text-stone-600">${item.price} each</div>
                      </div>
                      
                      <Button 
                        size="sm" 
                        variant="ghost"
                        onClick={() => removeItem(item.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Shipping Options */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Truck className="h-5 w-5 text-amber-600" />
                    <span>Shipping Options</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {shippingOptions.map(option => (
                      <div 
                        key={option.id}
                        className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                          shippingMethod === option.id 
                            ? 'border-amber-500 bg-amber-50' 
                            : 'border-stone-200 hover:border-stone-300'
                        }`}
                        onClick={() => setShippingMethod(option.id)}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium text-stone-800">{option.name}</div>
                            <div className="text-sm text-stone-600">{option.time}</div>
                          </div>
                          <div className="font-semibold text-stone-800">
                            {option.price === 0 ? 'Free' : `$${option.price}`}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="space-y-6">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-stone-600">Subtotal</span>
                    <span className="text-stone-800">${calculateSubtotal().toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-stone-600">Shipping</span>
                    <span className="text-stone-800">
                      {calculateShipping() === 0 ? 'Free' : `$${calculateShipping().toFixed(2)}`}
                    </span>
                  </div>
                  
                  {appliedPromo && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Discount ({appliedPromo.code})</span>
                      <span>-${calculateDiscount().toFixed(2)}</span>
                    </div>
                  )}
                  
                  <Separator />
                  
                  <div className="flex justify-between text-lg font-bold">
                    <span className="text-stone-800">Total</span>
                    <span className="text-stone-800">${calculateTotal().toFixed(2)}</span>
                  </div>
                  
                  <div className="space-y-3 pt-4">
                    <div className="flex space-x-2">
                      <Input 
                        placeholder="Promo code"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        className="flex-1"
                      />
                      <Button onClick={applyPromoCode} variant="outline" size="sm">
                        Apply
                      </Button>
                    </div>
                    
                    <Button 
                      onClick={proceedToCheckout}
                      className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white border-0"
                      size="lg"
                    >
                      <CreditCard className="mr-2 h-4 w-4" />
                      Proceed to Checkout
                    </Button>
                  </div>
                  
                  <div className="text-xs text-stone-500 text-center pt-2">
                    <Gift className="h-3 w-3 inline mr-1" />
                    Free gift wrapping on orders over $100
                  </div>
                </CardContent>
              </Card>

              {/* Security Badges */}
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-sm text-stone-600 mb-2">Secure & Safe</div>
                  <div className="flex justify-center space-x-4 text-xs text-stone-500">
                    <span>🔒 SSL Encrypted</span>
                    <span>💳 Secure Payment</span>
                    <span>📦 Tracked Shipping</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};