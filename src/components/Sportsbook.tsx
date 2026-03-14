import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Timer, TrendingUp, ChevronRight, Search, Filter, History, Calendar as CalendarIcon, CheckCircle2, XCircle, Clock } from 'lucide-react';

type Market = {
  id: string;
  sport: 'Football' | 'Basketball' | 'Tennis';
  homeTeam: string;
  awayTeam: string;
  time: string;
  odds: {
    home: number;
    draw?: number;
    away: number;
  };
  isLive: boolean;
};

type BetRecord = {
  id: string;
  market: string;
  selection: string;
  stake: number;
  odds: number;
  outcome: 'Won' | 'Lost' | 'Pending';
  date: Date;
};

const MOCK_HISTORY: BetRecord[] = [
  {
    id: 'h1',
    market: 'Real Madrid vs Barcelona',
    selection: 'Real Madrid',
    stake: 50,
    odds: 2.10,
    outcome: 'Won',
    date: new Date(Date.now() - 86400000 * 2) // 2 days ago
  },
  {
    id: 'h2',
    market: 'Lakers vs Celtics',
    selection: 'Celtics',
    stake: 25,
    odds: 1.95,
    outcome: 'Lost',
    date: new Date(Date.now() - 86400000 * 5) // 5 days ago
  }
];

const MOCK_MARKETS: Market[] = [
  {
    id: '1',
    sport: 'Football',
    homeTeam: 'Real Madrid',
    awayTeam: 'Manchester City',
    time: '72\'',
    odds: { home: 2.10, draw: 3.40, away: 2.80 },
    isLive: true
  },
  {
    id: '2',
    sport: 'Basketball',
    homeTeam: 'LA Lakers',
    awayTeam: 'Golden State Warriors',
    time: 'Q3 04:12',
    odds: { home: 1.85, away: 1.95 },
    isLive: true
  },
  {
    id: '3',
    sport: 'Tennis',
    homeTeam: 'Carlos Alcaraz',
    awayTeam: 'Jannik Sinner',
    time: 'Set 2 (4-3)',
    odds: { home: 1.65, away: 2.20 },
    isLive: true
  },
  {
    id: '4',
    sport: 'Football',
    homeTeam: 'Liverpool',
    awayTeam: 'Arsenal',
    time: 'Today 20:00',
    odds: { home: 2.40, draw: 3.20, away: 2.60 },
    isLive: false
  }
];

export default function Sportsbook() {
  const [activeSport, setActiveSport] = useState<'All' | 'Football' | 'Basketball' | 'Tennis'>('All');
  const [activeSlipTab, setActiveSlipTab] = useState<'Slip' | 'History'>('Slip');
  const [selectedBet, setSelectedBet] = useState<{ id: string, team: string, odds: number, marketName: string } | null>(null);
  const [betHistory, setBetHistory] = useState<BetRecord[]>(MOCK_HISTORY);
  const [dateFilter, setDateFilter] = useState({ start: '', end: '' });
  const [outcomeFilter, setOutcomeFilter] = useState<'All' | 'Won' | 'Lost' | 'Pending'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMarkets = MOCK_MARKETS.filter(m => {
    const matchesSport = activeSport === 'All' || m.sport === activeSport;
    const matchesSearch = m.homeTeam.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         m.awayTeam.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSport && matchesSearch;
  });

  const filteredHistory = betHistory.filter(bet => {
    const matchesOutcome = outcomeFilter === 'All' || bet.outcome === outcomeFilter;
    if (!matchesOutcome) return false;

    if (!dateFilter.start && !dateFilter.end) return true;
    const betTime = bet.date.getTime();
    const startTime = dateFilter.start ? new Date(dateFilter.start).getTime() : 0;
    const endTime = dateFilter.end ? new Date(dateFilter.end).setHours(23, 59, 59, 999) : Infinity;
    return betTime >= startTime && betTime <= endTime;
  });

  const handlePlaceBet = () => {
    if (!selectedBet) return;
    
    const newBet: BetRecord = {
      id: Math.random().toString(36).substr(2, 9),
      market: selectedBet.marketName,
      selection: selectedBet.team,
      stake: 10,
      odds: selectedBet.odds,
      outcome: 'Pending',
      date: new Date()
    };

    setBetHistory([newBet, ...betHistory]);
    setSelectedBet(null);
    // alert(`Bet placed on ${selectedBet.team} at ${selectedBet.odds}! (Demo Mode)`);
  };

  return (
    <section className="py-24 bg-dark-bg">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <h2 className="text-4xl font-serif font-bold mb-2">Live <span className="italic text-gold">Sportsbook</span></h2>
            <p className="text-white/40">Real-time markets from around the globe.</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Markets List */}
          <div className="lg:col-span-2 space-y-6">
            {/* Search Bar */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Search className="w-5 h-5 text-white/20 group-focus-within:text-gold transition-colors" />
              </div>
              <input 
                type="text"
                placeholder="Search teams, players or events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-white/20 focus:outline-none focus:border-gold/50 focus:bg-white/10 transition-all"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-4 flex items-center text-white/20 hover:text-white transition-colors"
                >
                  <XCircle className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Sport Filters */}
            <div className="flex flex-wrap items-center gap-2">
              {['All', 'Football', 'Basketball', 'Tennis'].map((sport) => (
                <button
                  key={sport}
                  onClick={() => setActiveSport(sport as any)}
                  className={`px-5 py-2 rounded-full text-xs font-bold transition-all border ${
                    activeSport === sport 
                    ? 'bg-gold border-gold text-dark-bg shadow-lg shadow-gold/20' 
                    : 'bg-white/5 border-white/10 text-white/60 hover:text-white hover:border-white/20'
                  }`}
                >
                  {sport}
                </button>
              ))}
              
              <div className="h-4 w-[1px] bg-white/10 mx-2 hidden md:block" />
              
              <button 
                onClick={() => {
                  setActiveSport('All');
                  setSearchQuery('');
                }}
                className="text-[10px] font-bold uppercase tracking-widest text-white/20 hover:text-gold transition-colors ml-auto"
              >
                Reset All
              </button>
            </div>

            <div className="space-y-4">
              {filteredMarkets.length > 0 ? (
                filteredMarkets.map((market) => (
                  <motion.div
                    layout
                    key={market.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card p-6 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-gold/20 transition-colors"
                  >
                    <div className="flex items-center gap-6 w-full md:w-auto">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${market.isLive ? 'bg-red-500/10 text-red-500' : 'bg-white/5 text-white/40'}`}>
                        {market.isLive ? <Timer className="w-6 h-6 animate-pulse" /> : <TrendingUp className="w-6 h-6" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">{market.sport}</span>
                          {market.isLive && <span className="text-[10px] font-bold text-red-500 uppercase tracking-widest">• Live</span>}
                        </div>
                        <h3 className="text-lg font-bold flex items-center gap-3">
                          {market.homeTeam} <span className="text-white/20 text-sm">vs</span> {market.awayTeam}
                        </h3>
                        <p className="text-xs text-white/40 mt-1">{market.time}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 w-full md:w-auto">
                      <button 
                        onClick={() => setSelectedBet({ id: market.id, team: market.homeTeam, odds: market.odds.home, marketName: `${market.homeTeam} vs ${market.awayTeam}` })}
                        className={`flex-1 md:w-20 py-3 rounded-xl border transition-all flex flex-col items-center ${
                          selectedBet?.id === market.id && selectedBet?.team === market.homeTeam 
                          ? 'bg-gold border-gold text-dark-bg' 
                          : 'border-white/10 hover:border-gold/50'
                        }`}
                      >
                        <span className="text-[10px] font-bold opacity-60 uppercase">1</span>
                        <span className="font-bold">{market.odds.home.toFixed(2)}</span>
                      </button>
                      
                      {market.odds.draw && (
                        <button 
                          onClick={() => setSelectedBet({ id: market.id, team: 'Draw', odds: market.odds.draw!, marketName: `${market.homeTeam} vs ${market.awayTeam}` })}
                          className={`flex-1 md:w-20 py-3 rounded-xl border transition-all flex flex-col items-center ${
                            selectedBet?.id === market.id && selectedBet?.team === 'Draw' 
                            ? 'bg-gold border-gold text-dark-bg' 
                            : 'border-white/10 hover:border-gold/50'
                          }`}
                        >
                          <span className="text-[10px] font-bold opacity-60 uppercase">X</span>
                          <span className="font-bold">{market.odds.draw.toFixed(2)}</span>
                        </button>
                      )}

                      <button 
                        onClick={() => setSelectedBet({ id: market.id, team: market.awayTeam, odds: market.odds.away, marketName: `${market.homeTeam} vs ${market.awayTeam}` })}
                        className={`flex-1 md:w-20 py-3 rounded-xl border transition-all flex flex-col items-center ${
                          selectedBet?.id === market.id && selectedBet?.team === market.awayTeam 
                          ? 'bg-gold border-gold text-dark-bg' 
                          : 'border-white/10 hover:border-gold/50'
                        }`}
                      >
                        <span className="text-[10px] font-bold opacity-60 uppercase">2</span>
                        <span className="font-bold">{market.odds.away.toFixed(2)}</span>
                      </button>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="py-24 text-center glass-card">
                  <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6">
                    <Search className="w-10 h-10 text-white/10" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">No markets found</h3>
                  <p className="text-white/40">Try searching for a different team or event.</p>
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="mt-6 text-gold font-bold hover:underline"
                  >
                    Clear Search
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Bet Slip Section */}
          <div className="lg:col-span-1">
            <div className="glass-card p-6 sticky top-24">
              <div className="flex items-center gap-4 mb-8 border-b border-white/5 pb-4">
                <button 
                  onClick={() => setActiveSlipTab('Slip')}
                  className={`text-sm font-bold transition-all relative ${activeSlipTab === 'Slip' ? 'text-gold' : 'text-white/40 hover:text-white'}`}
                >
                  Bet Slip
                  {activeSlipTab === 'Slip' && <motion.div layoutId="slipTab" className="absolute -bottom-4 left-0 right-0 h-0.5 bg-gold" />}
                </button>
                <button 
                  onClick={() => setActiveSlipTab('History')}
                  className={`text-sm font-bold transition-all relative ${activeSlipTab === 'History' ? 'text-gold' : 'text-white/40 hover:text-white'}`}
                >
                  My Bets
                  {activeSlipTab === 'History' && <motion.div layoutId="slipTab" className="absolute -bottom-4 left-0 right-0 h-0.5 bg-gold" />}
                </button>
              </div>

              <AnimatePresence mode="wait">
                {activeSlipTab === 'Slip' ? (
                  <motion.div
                    key="slip"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    {selectedBet ? (
                      <div className="space-y-6">
                        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <p className="text-sm font-bold">{selectedBet.team}</p>
                              <p className="text-xs text-white/40">{selectedBet.marketName}</p>
                            </div>
                            <button onClick={() => setSelectedBet(null)} className="text-white/20 hover:text-white transition-colors">×</button>
                          </div>
                          <div className="flex justify-between items-end">
                            <p className="text-xs text-gold font-bold">Odds: {selectedBet.odds.toFixed(2)}</p>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="flex justify-between text-sm">
                            <span className="text-white/40">Stake</span>
                            <span className="font-bold">$10.00</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-white/40">Potential Return</span>
                            <span className="text-emerald-400 font-bold">${(10 * selectedBet.odds).toFixed(2)}</span>
                          </div>
                        </div>

                        <button 
                          onClick={handlePlaceBet}
                          className="w-full py-4 rounded-xl gold-gradient text-dark-bg font-bold shadow-lg shadow-gold/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                        >
                          Place Bet
                        </button>
                      </div>
                    ) : (
                      <div className="py-12 text-center">
                        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                          <Trophy className="w-8 h-8 text-white/10" />
                        </div>
                        <p className="text-white/40 text-sm">Select odds to add to your bet slip</p>
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="history"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    {/* Outcome Filters in Sidebar */}
                    <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
                      {['All', 'Won', 'Lost', 'Pending'].map((status) => (
                        <button
                          key={status}
                          onClick={() => setOutcomeFilter(status as any)}
                          className={`flex-1 py-2 rounded-lg text-[10px] font-bold transition-all ${
                            outcomeFilter === status ? 'bg-gold text-dark-bg' : 'text-white/40 hover:text-white'
                          }`}
                        >
                          {status}
                        </button>
                      ))}
                    </div>

                    <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                      {filteredHistory.length > 0 ? (
                        filteredHistory.map((bet) => (
                          <div key={bet.id} className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors">
                            <div className="flex justify-between items-start mb-2">
                              <p className="text-xs font-bold truncate pr-2">{bet.market}</p>
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                                bet.outcome === 'Won' ? 'bg-emerald-500/10 text-emerald-400' : 
                                bet.outcome === 'Lost' ? 'bg-red-500/10 text-red-400' : 'bg-gold/10 text-gold'
                              }`}>
                                {bet.outcome}
                              </span>
                            </div>
                            <div className="flex justify-between items-end">
                              <div>
                                <p className="text-[10px] text-white/40">{bet.selection} @ {bet.odds.toFixed(2)}</p>
                                <p className="text-[10px] text-white/20">{bet.date.toLocaleDateString()}</p>
                              </div>
                              <p className="text-sm font-bold text-white/80">${bet.stake.toFixed(2)}</p>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="py-12 text-center">
                          <p className="text-white/20 text-xs italic">No matching bets found</p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Bet History Section */}
        <div className="mt-24">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                <History className="text-gold w-5 h-5" />
              </div>
              <h2 className="text-3xl font-serif font-bold">Bet <span className="italic text-gold">History</span></h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 bg-white/5 p-1 rounded-xl border border-white/10">
                {['All', 'Won', 'Lost', 'Pending'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setOutcomeFilter(status as any)}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                      outcomeFilter === status ? 'bg-gold text-dark-bg' : 'text-white/40 hover:text-white'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-xl border border-white/10">
                <CalendarIcon className="w-4 h-4 text-white/40" />
                <input 
                  type="date" 
                  value={dateFilter.start}
                  onChange={(e) => setDateFilter({ ...dateFilter, start: e.target.value })}
                  className="bg-transparent text-xs text-white/60 outline-none border-none focus:ring-0"
                />
                <span className="text-white/20 text-xs">to</span>
                <input 
                  type="date" 
                  value={dateFilter.end}
                  onChange={(e) => setDateFilter({ ...dateFilter, end: e.target.value })}
                  className="bg-transparent text-xs text-white/60 outline-none border-none focus:ring-0"
                />
              </div>
              {(dateFilter.start || dateFilter.end || outcomeFilter !== 'All') && (
                <button 
                  onClick={() => {
                    setDateFilter({ start: '', end: '' });
                    setOutcomeFilter('All');
                  }}
                  className="text-xs text-gold hover:underline"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>

          <div className="glass-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/5 bg-white/5">
                    <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-white/40">Market</th>
                    <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-white/40">Selection</th>
                    <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-white/40">Stake</th>
                    <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-white/40">Odds</th>
                    <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-white/40">Outcome</th>
                    <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-white/40">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredHistory.length > 0 ? (
                    filteredHistory.map((bet) => (
                      <tr key={bet.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="p-4">
                          <p className="text-sm font-bold">{bet.market}</p>
                        </td>
                        <td className="p-4">
                          <span className="text-sm text-white/60">{bet.selection}</span>
                        </td>
                        <td className="p-4">
                          <span className="text-sm font-bold">${bet.stake.toFixed(2)}</span>
                        </td>
                        <td className="p-4">
                          <span className="text-sm text-gold font-bold">{bet.odds.toFixed(2)}</span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            {bet.outcome === 'Won' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                            {bet.outcome === 'Lost' && <XCircle className="w-4 h-4 text-red-400" />}
                            {bet.outcome === 'Pending' && <Clock className="w-4 h-4 text-gold animate-pulse" />}
                            <span className={`text-xs font-bold ${
                              bet.outcome === 'Won' ? 'text-emerald-400' : 
                              bet.outcome === 'Lost' ? 'text-red-400' : 'text-gold'
                            }`}>
                              {bet.outcome}
                            </span>
                          </div>
                        </td>
                        <td className="p-4">
                          <p className="text-xs text-white/40">{bet.date.toLocaleDateString()} {bet.date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="p-12 text-center text-white/20 italic">
                        No bets found for the selected period.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
