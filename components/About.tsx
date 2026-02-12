
import React from 'react';
import { RESTAURANT_NAME } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-amber-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-amber-200/50 rounded-2xl blur-lg transition group-hover:bg-amber-300/50"></div>
            <img 
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop" 
              alt="Cozy Cafe Interior" 
              className="relative rounded-2xl shadow-2xl w-full object-cover aspect-video md:aspect-square"
            />
          </div>
          
          <div className="space-y-6">
            <h2 className="text-sm font-bold tracking-widest text-amber-700 uppercase">Our Story</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 leading-tight">
              A Warm Corner in the Heart of the City
            </h3>
            <p className="text-lg text-stone-600 leading-relaxed">
              {RESTAURANT_NAME} is a welcoming space in New Delhi where great food meets comfort. 
              We focus on quality ingredients, warm hospitality, and a relaxed dining experience that feels like home.
            </p>
            <p className="text-lg text-stone-600 leading-relaxed">
              From our hand-picked coffee beans to our traditional Persian recipes, every item on our menu is 
              crafted with passion and served with a smile. Whether you're here for a quick morning brew or a 
              long evening catch-up, we've got the perfect spot waiting for you.
            </p>
            <div className="flex items-center space-x-4 pt-4">
               <div className="text-center">
                  <span className="block text-3xl font-bold text-amber-900">10+</span>
                  <span className="text-sm text-stone-500 uppercase tracking-wider">Years Experience</span>
               </div>
               <div className="w-px h-12 bg-amber-200"></div>
               <div className="text-center">
                  <span className="block text-3xl font-bold text-amber-900">50k+</span>
                  <span className="text-sm text-stone-500 uppercase tracking-wider">Happy Guests</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
