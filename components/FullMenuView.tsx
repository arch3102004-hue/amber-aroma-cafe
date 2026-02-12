
import React, { useState } from 'react';
import { MENU_ITEMS, RESTAURANT_NAME } from '../constants';

interface FullMenuViewProps {
  onBack: () => void;
}

const FullMenuView: React.FC<FullMenuViewProps> = ({ onBack }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const categories = ['All', 'Drinks', 'Mains', 'Desserts'];

  const filteredItems = activeCategory === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-amber-50 flex flex-col">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-amber-100 py-4 px-6 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <button 
            onClick={onBack}
            className="flex items-center text-amber-900 font-semibold hover:text-amber-700 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Menu
          </button>
          <h2 className="text-2xl font-serif font-bold text-amber-900 hidden sm:block">{RESTAURANT_NAME} Full Menu</h2>
          <div className="w-24"></div> {/* Spacer for symmetry */}
        </div>
      </header>

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-6">Our Full Selection</h1>
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  activeCategory === cat 
                  ? 'bg-amber-800 text-white shadow-lg' 
                  : 'bg-white text-stone-600 hover:bg-amber-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map(item => (
            <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-amber-100 flex flex-col">
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 right-4 bg-amber-900/80 text-white px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm">
                  {item.category}
                </span>
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-xl font-bold text-stone-900">{item.name}</h3>
                    <span className="text-amber-700 font-bold text-lg">₹{item.price}</span>
                  </div>
                  <p className="text-stone-600 text-sm mb-4 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="bg-amber-900 text-amber-100 py-10 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="font-serif italic">"Prices inclusive of all taxes."</p>
        </div>
      </footer>
    </div>
  );
};

export default FullMenuView;
