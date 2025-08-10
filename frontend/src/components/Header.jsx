import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Palette, Heart, ShoppingCart, Zap, Crown } from 'lucide-react';
import { cartItems } from '../data/mock';

export const Header = () => {
  const location = useLocation();
  const [cartCount] = useState(cartItems.length);

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-slate-900/95 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl shadow-lg shadow-blue-500/20">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-display font-bold text-gradient-urban">
                Scent Protocol
              </h1>
              <p className="text-xs text-slate-400 font-mono tracking-wide">PRECISION FRAGRANCE TECHNOLOGY</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors hover:text-cyan-400 ${
                isActive('/') ? 'text-cyan-400' : 'text-slate-300'
              }`}
            >
              Home
            </Link>
            <Link
              to="/signature"
              className={`flex items-center space-x-2 text-sm font-medium transition-colors hover:text-cyan-400 ${
                isActive('/signature') ? 'text-cyan-400' : 'text-slate-300'
              }`}
            >
              <Crown className="h-4 w-4" />
              <span>Signature Collection</span>
            </Link>
            <Link
              to="/create"
              className={`flex items-center space-x-2 text-sm font-medium transition-colors hover:text-cyan-400 ${
                isActive('/create') ? 'text-cyan-400' : 'text-slate-300'
              }`}
            >
              <Palette className="h-4 w-4" />
              <span>Create Custom</span>
            </Link>
            <Link
              to="/my-fragrances"
              className={`flex items-center space-x-2 text-sm font-medium transition-colors hover:text-cyan-400 ${
                isActive('/my-fragrances') ? 'text-cyan-400' : 'text-slate-300'
              }`}
            >
              <Heart className="h-4 w-4" />
              <span>My Collection</span>
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <Button asChild variant="ghost" size="sm" className="relative text-slate-300 hover:text-cyan-400 hover:bg-slate-800">
              <Link to="/cart">
                <ShoppingCart className="h-4 w-4" />
                {cartCount > 0 && (
                  <Badge variant="destructive" className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs bg-gradient-to-r from-blue-600 to-cyan-600 border-0">
                    {cartCount}
                  </Badge>
                )}
              </Link>
            </Button>
            <Button asChild size="sm" className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-0 shadow-lg shadow-blue-500/25">
              <Link to="/create">
                Start Creating
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};