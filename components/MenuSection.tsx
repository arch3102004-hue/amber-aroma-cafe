
import React from 'react';
import { MENU_ITEMS } from '../constants';

interface MenuSectionProps {
  onViewFullMenu: () => void;
}

const MenuSection: React.FC<MenuSectionProps> = ({ onViewFullMenu }) => {
  const bestSellers = MENU_ITEMS.filter(item => item.isBestSeller).slice(0, 8);

  return (
    <section id="menu" className="py-20 bg-stone-900 text-amber-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-amber-500 font-bold tracking-widest uppercase text-sm mb-4">Popular Picks</h2>
          <h3 className="text-4xl md:text-6xl font-serif font-bold mb-6">Our Best Sellers</h3>
          <p className="text-stone-400 max-w-2xl mx-auto">
            The crowd favorites that have defined the {MENU_ITEMS.length > 0 ? "Amber & Aroma" : "our"} experience. 
            Meticulously prepared and loved by many.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {bestSellers.map((item) => (
            <div 
              key={item.id} 
              className="bg-stone-800/50 rounded-2xl overflow-hidden hover:bg-stone-800 transition-all group border border-stone-700/50 hover:border-amber-900/50"
            >
              <div className="h-56 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xl font-bold text-amber-100 group-hover:text-amber-400 transition-colors">
                    {item.name}
                  </h4>
                  <span className="text-amber-500 font-bold">₹{item.price}</span>
                </div>
                <p className="text-stone-400 text-sm mb-4 line-clamp-2">
                  {item.description}
                </p>
                <div className="flex items-center text-amber-500/60 text-xs font-semibold tracking-tighter">
                  <span className="px-2 py-1 rounded bg-stone-900 border border-stone-700">{item.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button 
            onClick={onViewFullMenu}
            className="group relative inline-flex items-center justify-center px-10 py-4 font-bold text-white transition-all duration-200 bg-amber-600 font-pj rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-600 hover:bg-amber-700"
          >
            View Full Menu
            <svg className="w-5 h-5 ml-2 -mr-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
