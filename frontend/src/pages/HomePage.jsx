import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Palette, Heart, ShoppingBag, Sparkles, Droplet, Award } from 'lucide-react';

export const HomePage = () => {
  const features = [
    {
      icon: <Palette className="h-8 w-8 text-amber-600" />,
      title: "Design Your Signature Scent",
      description: "Choose from premium top, middle, and base notes to create a fragrance that's uniquely yours"
    },
    {
      icon: <Droplet className="h-8 w-8 text-blue-600" />,
      title: "Customize Your Bottle",
      description: "Select from elegant bottle designs and personalize with custom labels and colors"
    },
    {
      icon: <Award className="h-8 w-8 text-green-600" />,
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
            <Badge variant="secondary" className="mb-6 bg-amber-100 text-amber-800 border-amber-200">
              <Sparkles className="h-3 w-3 mr-1" />
              Premium Fragrance Creation
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-stone-800 mb-6 leading-tight">
              Create Your Own
              <span className="block bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                Signature Fragrance
              </span>
            </h1>
            <p className="text-xl text-stone-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              Design custom colognes and perfumes with premium ingredients. Choose your scent notes, 
              customize your bottle, and create a fragrance that's uniquely yours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button asChild size="lg" className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white border-0 px-8 py-3">
                <Link to="/create">
                  <Palette className="mr-2 h-5 w-5" />
                  Start Creating Now
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-stone-300 text-stone-700 hover:bg-stone-50 px-8 py-3">
                <Link to="/my-fragrances">
                  <Heart className="mr-2 h-5 w-5" />
                  Browse Inspiration
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-stone-800 mb-4">Why Choose FragranceCraft?</h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Experience the art of perfumery with our intuitive creation platform and premium ingredients
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-stone-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 p-3 bg-stone-50 rounded-full w-fit">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl font-semibold text-stone-800">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center text-stone-600 leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 bg-stone-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-stone-800 mb-4">What Our Creators Say</h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Join thousands of satisfied customers who've created their perfect fragrance
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-stone-200 bg-white">
                <CardHeader>
                  <div className="flex items-center space-x-1 mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-amber-400 text-sm">★</span>
                    ))}
                  </div>
                  <CardTitle className="text-lg font-semibold text-stone-800">{testimonial.name}</CardTitle>
                  <Badge variant="outline" className="w-fit text-xs">
                    Created: {testimonial.fragrance}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-stone-600 italic">"{testimonial.comment}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-amber-50 to-orange-50 border-t border-stone-200">
        <div className="container mx-auto text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-stone-800 mb-6">Ready to Create Your Signature Scent?</h2>
            <p className="text-xl text-stone-600 mb-8">
              Start your fragrance journey today. Design, customize, and order your unique cologne or perfume.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button asChild size="lg" className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white border-0 px-8 py-3">
                <Link to="/create">
                  <Sparkles className="mr-2 h-5 w-5" />
                  Begin Your Creation
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-stone-300 text-stone-700 hover:bg-white px-8 py-3">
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