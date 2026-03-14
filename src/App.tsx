import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Promotions from './components/Promotions';
import Sportsbook from './components/Sportsbook';
import Casino from './components/Casino';

export default function App() {
  return (
    <div className="min-h-screen bg-dark-bg selection:bg-gold selection:text-dark-bg">
      <Navbar />
      <main>
        <Hero />
        <Promotions />
        <Sportsbook />
        <Casino />
        
        <footer className="py-12 border-t border-white/5 bg-dark-surface">
          <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2 opacity-50">
              <span className="text-lg font-bold tracking-tighter font-serif italic">BetMaster <span className="text-gold">Pro</span></span>
            </div>
            <p className="text-white/20 text-xs">© 2026 BetMaster Pro. All rights reserved. Play responsibly.</p>
            <div className="flex gap-6 text-white/40 text-xs uppercase tracking-widest font-bold">
              <a href="#" className="hover:text-gold transition-colors">Terms</a>
              <a href="#" className="hover:text-gold transition-colors">Privacy</a>
              <a href="#" className="hover:text-gold transition-colors">Support</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
