import React, { useState } from 'react';
import { Trophy, Coins, User, Menu, Bell, Wallet, ChevronDown } from 'lucide-react';

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(true); // Demo state

  const balance = {
    main: 1250.50,
    freeBets: 25.00,
    bonus: 100.00
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex items-center justify-between bg-dark-bg/80 backdrop-blur-lg border-b border-white/5">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg gold-gradient flex items-center justify-center shadow-lg shadow-gold/20">
            <Trophy className="text-dark-bg w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tighter font-serif italic">BetMaster <span className="text-gold">Pro</span></span>
        </div>
        
        <div className="hidden md:flex items-center gap-6">
          <a href="#" className="nav-link active">Home</a>
          <a href="#" className="nav-link">Sports</a>
          <a href="#" className="nav-link">Casino</a>
          <a href="#" className="nav-link">Live Dealers</a>
          <a href="#" className="nav-link">Promotions</a>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {isLoggedIn ? (
          <div className="flex items-center gap-6">
            {/* Balance Section */}
            <div className="hidden lg:flex items-center gap-4 bg-white/5 px-4 py-1.5 rounded-2xl border border-white/10">
              <div className="flex flex-col items-end border-r border-white/10 pr-4">
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Balance</span>
                <span className="text-sm font-bold text-gold">${balance.main.toLocaleString()}</span>
              </div>
              
              <div className="flex flex-col items-end border-r border-white/10 pr-4">
                <span className="text-[10px] font-bold text-emerald-400/60 uppercase tracking-widest">Free Bets</span>
                <span className="text-sm font-bold text-emerald-400">${balance.freeBets.toLocaleString()}</span>
              </div>

              <div className="flex flex-col items-end">
                <span className="text-[10px] font-bold text-blue-400/60 uppercase tracking-widest">Bonus</span>
                <span className="text-sm font-bold text-blue-400">${balance.bonus.toLocaleString()}</span>
              </div>
            </div>

            <button className="p-2 text-white/60 hover:text-white transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-gold rounded-full border-2 border-dark-bg" />
            </button>

            <div className="flex items-center gap-3 pl-2 group cursor-pointer">
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center border border-white/10 group-hover:border-gold/50 transition-colors">
                <User className="w-5 h-5 text-white/60 group-hover:text-gold transition-colors" />
              </div>
              <ChevronDown className="w-4 h-4 text-white/20 group-hover:text-white transition-colors" />
            </div>
          </div>
        ) : (
          <>
            <button className="px-4 py-2 text-sm font-semibold hover:text-gold transition-colors">
              Login
            </button>
            <button className="px-6 py-2 rounded-full gold-gradient text-dark-bg text-sm font-bold shadow-lg shadow-gold/20 hover:scale-105 transition-transform">
              Join Now
            </button>
          </>
        )}
        
        <button className="md:hidden p-2 text-white/60">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </nav>
  );
}
