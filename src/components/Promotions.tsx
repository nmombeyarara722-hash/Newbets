import React from 'react';
import { Gift, Zap, Calendar, Users } from 'lucide-react';

const promos = [
  {
    title: "Cashback Weekends",
    description: "Get 10% back on all losses incurred on Saturdays and Sundays. No wagering required.",
    icon: Zap,
    tag: "Weekly",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10"
  },
  {
    title: "Daily Lucky Spin",
    description: "Log in daily to spin the wheel for free spins, bonus cash, or exclusive merchandise.",
    icon: Calendar,
    tag: "Daily",
    color: "text-blue-400",
    bg: "bg-blue-400/10"
  },
  {
    title: "Refer-a-Friend",
    description: "Invite your friends to BetMaster Pro and both get $50 when they make their first deposit.",
    icon: Users,
    tag: "Social",
    color: "text-purple-400",
    bg: "bg-purple-400/10"
  }
];

export default function Promotions() {
  return (
    <section className="py-24 bg-dark-surface">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-4xl font-serif font-bold mb-4">Ongoing <span className="italic text-gold">Promotions</span></h2>
            <p className="text-white/40 max-w-md">The rewards don't stop at the door. Explore our daily and weekly offers designed for champions.</p>
          </div>
          <button className="text-gold font-bold flex items-center gap-2 hover:gap-3 transition-all">
            View All Offers <Gift className="w-4 h-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {promos.map((promo, idx) => (
            <div key={idx} className="glass-card p-8 group hover:border-gold/30 transition-all duration-500">
              <div className={`w-14 h-14 rounded-2xl ${promo.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <promo.icon className={`w-7 h-7 ${promo.color}`} />
              </div>
              <div className="flex items-center gap-2 mb-4">
                <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded border border-white/10 text-white/60`}>
                  {promo.tag}
                </span>
              </div>
              <h3 className="text-xl font-bold mb-3">{promo.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed mb-6">
                {promo.description}
              </p>
              <button className="w-full py-3 rounded-xl border border-white/10 hover:border-gold/50 hover:text-gold transition-all text-sm font-bold">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
