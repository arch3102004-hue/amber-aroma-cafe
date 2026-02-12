
import React from 'react';
import { RESTAURANT_NAME, PHONE_NUMBER } from '../constants';

interface HeroProps {
  onMenuClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onMenuClick }) => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-1000 hover:scale-105"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-8xl font-serif font-bold text-white mb-6 animate-fade-in tracking-tight">
          {RESTAURANT_NAME}
        </h1>
        <p className="text-xl md:text-2xl text-amber-100 mb-10 font-light italic animate-slide-up">
          "Authentic Taste, Memorable Experience."
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up delay-200">
          <button 
            onClick={onMenuClick}
            className="w-full sm:w-auto px-10 py-4 bg-amber-600 hover:bg-amber-700 text-white rounded-full font-semibold text-lg transition-all shadow-xl hover:shadow-amber-500/20 active:scale-95"
          >
            View Menu
          </button>
          <a 
            href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`}
            className="w-full sm:w-auto px-10 py-4 bg-white/10 hover:bg-white/20 border-2 border-white/30 backdrop-blur-sm text-white rounded-full font-semibold text-lg transition-all active:scale-95"
          >
            Call Now
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
