import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, ShieldCheck, Coins } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-gold/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-gold/5 blur-[120px] rounded-full" />
      </div>

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <span className="px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-xs font-bold uppercase tracking-widest flex items-center gap-2">
              <Sparkles className="w-3 h-3" />
              Welcome Bonus
            </span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-serif font-bold leading-[0.9] mb-6">
            Double Your <br />
            <span className="gold-text italic">First Power</span>
          </h1>
          
          <p className="text-xl text-white/60 max-w-lg mb-10 leading-relaxed">
            Join the elite circle of BetMaster Pro. Get a <span className="text-white font-bold">100% Match up to $1,000</span> + a <span className="text-white font-bold">$50 Free Bet</span> on your first deposit.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 rounded-full gold-gradient text-dark-bg font-bold text-lg flex items-center gap-2 hover:gap-4 transition-all shadow-xl shadow-gold/20">
              Claim Bonus Now <ArrowRight className="w-5 h-5" />
            </button>
            <button className="px-8 py-4 rounded-full border border-white/20 hover:bg-white/5 transition-colors font-bold text-lg">
              Explore Games
            </button>
          </div>

          <div className="mt-12 flex items-center gap-6 text-white/40 text-sm">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-gold" />
              <span>Licensed & Secure</span>
            </div>
            <div className="w-1 h-1 bg-white/20 rounded-full" />
            <span>18+ Responsible Gaming</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 glass-card p-8 aspect-square flex flex-col justify-between overflow-hidden group">
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-widest text-white/40 font-bold">Current Jackpot</p>
                <h3 className="text-4xl font-serif font-bold italic text-gold">$2,450,890.00</h3>
              </div>
              <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center">
                <Coins className="text-gold w-6 h-6" />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                  <span className="text-emerald-500 font-bold">+$</span>
                </div>
                <div>
                  <p className="text-sm font-bold">Recent Winner</p>
                  <p className="text-xs text-white/40">User_882 won $12,400 on Mega Slots</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 opacity-50">
                <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <span className="text-blue-500 font-bold">+$</span>
                </div>
                <div>
                  <p className="text-sm font-bold">Recent Winner</p>
                  <p className="text-xs text-white/40">Alex_K won $5,000 on Blackjack</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 gold-gradient rounded-full blur-[80px] opacity-20" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 gold-gradient rounded-full blur-[80px] opacity-20" />
        </motion.div>
      </div>
    </section>
  );
}
