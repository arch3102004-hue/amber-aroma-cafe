
import React, { useState, useEffect } from 'react';
import { ViewState } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import MenuSection from './components/MenuSection';
import FullMenuView from './components/FullMenuView';
import Gallery from './components/Gallery';
import Feedback from './components/Feedback';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.HOME);

  // Scroll to top when view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view]);

  if (view === ViewState.FULL_MENU) {
    return <FullMenuView onBack={() => setView(ViewState.HOME)} />;
  }

  return (
    <div className="min-h-screen">
      <Navbar setView={setView} />
      <main>
        <Hero onMenuClick={() => {
          const el = document.getElementById('menu');
          el?.scrollIntoView({ behavior: 'smooth' });
        }} />
        <About />
        <MenuSection onViewFullMenu={() => setView(ViewState.FULL_MENU)} />
        <Gallery />
        <Feedback />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
