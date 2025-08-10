import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Palette, Heart, ShoppingBag, Zap, Droplet, Award } from 'lucide-react';

export const HomePage = () => {
  const features = [
    {
      icon: <Palette className="h-8 w-8 text-cyan-400" />,
      title: "Design Your Signature Scent",
      description: "Choose from premium top, middle, and base notes to create a fragrance that's uniquely yours"
    },
    {
      icon: <Droplet className="h-8 w-8 text-blue-400" />,
      title: "Customize Your Bottle",
      description: "Select from elegant bottle designs and personalize with custom labels and colors"
    },
    {
      icon: <Award className="h-8 w-8 text-emerald-400" />,
      title: "Premium Quality",
      description: "All fragrances are crafted with the finest ingredients and professional-grade concentrations"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      rating: 5,
      comment: "I created the perfect perfume for my wedding day. The process was so intuitive and fun!",
      fragrance: "Rose Garden Dreams"
    },
    {
      name: "Michael Chen",
      rating: 5,
      comment: "Finally found a way to create a cologne that matches my personality. Love the customization options.",
      fragrance: "Urban Sophisticate"
    },
    {
      name: "Emma Davis",
      rating: 5,
      comment: "The bottle design options are gorgeous. My custom fragrance makes the perfect gift!",
      fragrance: "Midnight Elegance"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-6 bg-slate-800 text-cyan-400 border-cyan-500/20 hover:bg-slate-800 font-mono text-xs tracking-wider">
              <Zap className="h-3 w-3 mr-1" />
              PREMIUM URBAN FRAGRANCES
            </Badge>
            <h1 className="text-5xl md:text-7xl font-display font-black text-white mb-6 leading-none tracking-tight">
              Engineer Your Own
              <span className="block text-gradient-urban text-glow">
                Signature Protocol
              </span>
            </h1>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed font-body font-light">
              Design precision-crafted colognes and perfumes with advanced scent technology. Select your molecular notes, 
              customize your delivery system, and create a fragrance protocol that defines your signature presence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button asChild size="lg" className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-0 px-8 py-3 shadow-lg shadow-blue-500/25">
                <Link to="/create">
                  <Palette className="mr-2 h-5 w-5" />
                  Start Creating Now
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-cyan-400 px-8 py-3">
                <Link to="/my-fragrances">
                  <Heart className="mr-2 h-5 w-5" />
                  Browse Collection
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-slate-900/50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-white mb-4 tracking-tight">Why Choose Scent Protocol?</h2>
            <p className="text-slate-400 max-w-2xl mx-auto font-body">
              Experience precision fragrance engineering with our advanced creation platform and molecular-grade ingredients
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-slate-700 bg-slate-800/50 backdrop-blur hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-300 hover:-translate-y-1">
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 p-3 bg-gradient-to-br from-slate-800 to-slate-700 rounded-full w-fit border border-slate-600">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl font-display font-semibold text-white tracking-tight">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center text-slate-400 leading-relaxed font-body">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 bg-gradient-to-b from-slate-900 to-zinc-900">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-white mb-4 tracking-tight">What Our Creators Say</h2>
            <p className="text-slate-400 max-w-2xl mx-auto font-body">
              Join thousands of satisfied customers who've created their perfect fragrance
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-slate-700 bg-slate-800/50 backdrop-blur">
                <CardHeader>
                  <div className="flex items-center space-x-1 mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-cyan-400 text-sm">★</span>
                    ))}
                  </div>
                  <CardTitle className="text-lg font-display font-semibold text-white">{testimonial.name}</CardTitle>
                  <Badge variant="outline" className="w-fit text-xs border-slate-600 text-slate-400 font-mono">
                    Created: {testimonial.fragrance}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300 italic font-body leading-relaxed">"{testimonial.comment}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 border-t border-slate-800">
        <div className="container mx-auto text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Engineer Your Signature Protocol?</h2>
            <p className="text-xl text-slate-300 mb-8">
              Start your precision fragrance journey today. Design, optimize, and deploy your unique scent technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button asChild size="lg" className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-0 px-8 py-3 shadow-lg shadow-blue-500/25">
                <Link to="/create">
                  <Zap className="mr-2 h-5 w-5" />
                  Begin Your Creation
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-cyan-400 px-8 py-3">
                <Link to="/my-fragrances">
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  View Sample Fragrances
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};