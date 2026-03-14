import React from 'react';
import { motion } from 'motion/react';
import { Dices, Spade, Play, Star, Users, Info, ChevronRight, Zap, Radio, Trophy } from 'lucide-react';
import { AnimatePresence } from 'motion/react';

type Game = {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  players: string;
  isNew?: boolean;
  isPopular?: boolean;
  rules: string[];
  rtp: string;
  bettingLimits: string;
  multiplier?: string;
};

const CASINO_GAMES: Game[] = [
  {
    id: '1',
    title: 'Mega Fortune Slots',
    category: 'Slots',
    description: 'Spin the reels of destiny and win life-changing progressive jackpots.',
    image: 'https://picsum.photos/seed/slots/600/800',
    players: '1.2k+',
    isPopular: true,
    rtp: '96.5%',
    bettingLimits: '$0.20 - $100',
    rules: [
      'Select your bet amount per spin.',
      'Match 3 or more symbols on active paylines to win.',
      'Wild symbols substitute for all symbols except Scatters.',
      '3 or more Scatter symbols trigger the Free Spins bonus round.',
      'The Bonus Wheel can trigger one of three progressive jackpots.'
    ]
  },
  {
    id: 's2',
    title: 'Ancient Egypt Gold',
    category: 'Slots',
    description: 'Uncover the treasures of the pharaohs in this high-volatility 5-reel adventure.',
    image: 'https://picsum.photos/seed/egypt/600/800',
    players: '850+',
    isNew: true,
    rtp: '96.2%',
    bettingLimits: '$0.10 - $50',
    rules: [
      'Bet on up to 20 fixed paylines.',
      'Book symbols act as both Wilds and Scatters.',
      '3 or more Books trigger 10 Free Spins with a special expanding symbol.',
      'Expanding symbols pay on non-adjacent reels.',
      'Gamble feature allows you to double your wins by guessing card colors.'
    ]
  },
  {
    id: 's3',
    title: 'Cyberpunk 777',
    category: 'Slots',
    description: 'A neon-drenched futuristic slot with cascading reels and infinite multipliers.',
    image: 'https://picsum.photos/seed/cyberpunk/600/800',
    players: '2.4k+',
    isPopular: true,
    rtp: '95.8%',
    bettingLimits: '$0.50 - $200',
    rules: [
      'Winning symbols explode and are replaced by new ones (Cascades).',
      'Each consecutive cascade increases the win multiplier by 1x.',
      '4 or more consecutive cascades trigger the Cyber-Bonus.',
      'During Free Spins, the multiplier does not reset between spins.',
      'Buy Bonus feature available for immediate access to free spins.'
    ]
  },
  {
    id: 's4',
    title: 'Fruit Fusion',
    category: 'Slots',
    description: 'A modern take on the classic fruit machine with a massive 7x7 grid and cluster pays.',
    image: 'https://picsum.photos/seed/fruit/600/800',
    players: '1.1k+',
    rtp: '96.7%',
    bettingLimits: '$0.20 - $150',
    rules: [
      'Form clusters of 5 or more matching symbols to win.',
      'Winning clusters charge the Fusion Meter.',
      'Charging the meter triggers 4 unique power-ups (Slice, Juice, Mix, Blend).',
      'Fully charging the meter triggers the Mega Fusion Free Spins.',
      'Giant 2x2 and 3x3 symbols can appear randomly on any spin.'
    ]
  },
  {
    id: 's5',
    title: 'Viking Voyage',
    category: 'Slots',
    description: 'Set sail for Valhalla in this epic 243-way slot with expanding longship wilds.',
    image: 'https://picsum.photos/seed/viking/600/800',
    players: '1.4k+',
    isPopular: true,
    rtp: '96.3%',
    bettingLimits: '$0.25 - $125',
    rules: [
      '243 ways to win - match symbols on adjacent reels.',
      'Longship symbols are Wild and expand to cover the entire reel.',
      '3 or more Shield symbols trigger the Raid Free Spins.',
      'During Free Spins, all wins are multiplied by 3x.',
      'The Berserker feature can turn random symbols into Wilds.'
    ]
  },
  {
    id: 's6',
    title: 'Solar Flare',
    category: 'Slots',
    description: 'A high-octane cosmic journey with sticky multipliers and supernova re-spins.',
    image: 'https://picsum.photos/seed/space/600/800',
    players: '920+',
    isNew: true,
    rtp: '95.9%',
    bettingLimits: '$0.10 - $80',
    rules: [
      'Winning combinations trigger a Solar Re-spin.',
      'During re-spins, winning symbols stay sticky on the reels.',
      'Each consecutive re-spin increases the global multiplier.',
      'Sun symbols act as Wilds and can explode to create more wins.',
      'Fill the entire grid to trigger the Supernova Jackpot.'
    ]
  },
  {
    id: 's7',
    title: 'Mystic Jungle',
    category: 'Slots',
    description: 'Explore the deep canopy and discover ancient temples filled with golden idols.',
    image: 'https://picsum.photos/seed/jungle/600/800',
    players: '1.1k+',
    rtp: '96.1%',
    bettingLimits: '$0.20 - $100',
    rules: [
      '5-reel, 25-payline slot set in a tropical paradise.',
      'Jaguar symbols are high-paying and can appear stacked.',
      '3 Temple symbols trigger the Jungle Bonus pick-game.',
      'Pick golden idols to reveal instant cash prizes or multipliers.',
      'Free Spins feature includes a "Mystery Symbol" on every spin.'
    ]
  },
  {
    id: 's8',
    title: 'Diamond Heist',
    category: 'Slots',
    description: 'Break into the vault and escape with the crown jewels in this action-packed slot.',
    image: 'https://picsum.photos/seed/heist/600/800',
    players: '1.5k+',
    isPopular: true,
    rtp: '96.8%',
    bettingLimits: '$0.50 - $250',
    rules: [
      'Collect vault codes to unlock the Diamond Bonus.',
      'Wild symbols expand to cover the entire reel during the heist.',
      '3 or more Police symbols trigger the Chase Free Spins.',
      'During Chase Free Spins, multipliers increase with every win.',
      'Find the Master Key to double your total heist winnings.'
    ]
  },
  {
    id: 's9',
    title: "Ocean's Deep",
    category: 'Slots',
    description: 'Dive into the abyss and discover sunken treasures guarded by the Kraken.',
    image: 'https://picsum.photos/seed/ocean/600/800',
    players: '780+',
    isNew: true,
    rtp: '95.4%',
    bettingLimits: '$0.10 - $60',
    rules: [
      'Winning symbols are washed away by the tide (Cascades).',
      'The Kraken symbol acts as a Mega Wild (3x3).',
      '3 Pearl symbols trigger the Underwater Free Spins.',
      'Collect shells during free spins to upgrade low-paying symbols.',
      'The Deep Sea Jackpot can be triggered randomly on any spin.'
    ]
  },
  {
    id: 's10',
    title: "Dragon's Hoard",
    category: 'Slots',
    description: 'Enter the lair of the fire-breather and claim your share of the ancient gold.',
    image: 'https://picsum.photos/seed/dragon/600/800',
    players: '2.1k+',
    rtp: '96.4%',
    bettingLimits: '$0.20 - $100',
    rules: [
      'Dragon symbols are high-paying and can breathe fire to create Wilds.',
      '3 or more Egg symbols trigger the Hatchery Bonus.',
      'Pick eggs to reveal multipliers or free spins.',
      'The Fire-Reel feature can turn an entire reel into Golden Wilds.',
      'Defeat the Dragon in the bonus round to win the hoard jackpot.'
    ]
  },
  {
    id: '2',
    title: 'Blackjack Royale',
    category: 'Table Games',
    description: 'Test your strategy against the dealer in our high-stakes VIP blackjack room.',
    image: 'https://picsum.photos/seed/blackjack/600/800',
    players: '450+',
    isPopular: true,
    rtp: '99.5%',
    bettingLimits: '$1 - $5,000',
    rules: [
      'The goal is to have a hand value closer to 21 than the dealer without going over.',
      'Face cards are worth 10. Aces are worth 1 or 11.',
      'Dealer must stand on all 17s.',
      'Blackjack pays 3 to 2.',
      'Insurance pays 2 to 1 if the dealer has an Ace.'
    ]
  },
  {
    id: '7',
    title: 'Blackjack Switch',
    category: 'Table Games',
    description: 'Play two hands at once and switch your top cards to create the ultimate winning pair.',
    image: 'https://picsum.photos/seed/bjswitch/600/800',
    players: '320+',
    isNew: true,
    rtp: '99.2%',
    bettingLimits: '$5 - $2,500',
    rules: [
      'Players must play two hands of equal stakes.',
      'You can switch the second card dealt to each hand.',
      'Blackjack pays even money (1:1).',
      'Dealer 22 pushes all player hands except Blackjack.',
      'Dealer hits on soft 17.'
    ]
  },
  {
    id: '8',
    title: 'Pontoon',
    category: 'Table Games',
    description: 'The British version of Blackjack with higher payouts for the legendary 5-card trick.',
    image: 'https://picsum.photos/seed/pontoon/600/800',
    players: '180+',
    rtp: '99.6%',
    bettingLimits: '$1 - $1,000',
    rules: [
      'Both dealer cards are dealt face down.',
      'A "Pontoon" (Ace + 10-value card) pays 2 to 1.',
      'A 5-card trick (5 cards without busting) also pays 2 to 1.',
      'Players must hit on any hand totaling 14 or less.',
      'Dealer wins all ties.'
    ]
  },
  {
    id: '9',
    title: 'Blackjack Surrender',
    category: 'Table Games',
    description: 'Minimize your losses by surrendering your hand when the odds are against you.',
    image: 'https://picsum.photos/seed/bjsurrender/600/800',
    players: '290+',
    isNew: true,
    rtp: '99.4%',
    bettingLimits: '$10 - $10,000',
    rules: [
      'Standard Blackjack rules apply.',
      'Late Surrender is allowed after the dealer checks for Blackjack.',
      'Surrendering returns 50% of your initial bet.',
      'Dealer stands on all 17s.',
      'Split hands cannot be surrendered.'
    ]
  },
  {
    id: '10',
    title: 'Blackjack Perfect Pairs',
    category: 'Table Games',
    description: 'Win big with side bets on pairs, including the elusive Perfect Pair payout.',
    image: 'https://picsum.photos/seed/bjpairs/600/800',
    players: '410+',
    isPopular: true,
    rtp: '99.5%',
    bettingLimits: '$1 - $2,000',
    rules: [
      'Standard Blackjack rules apply.',
      'Optional side bet on your first two cards being a pair.',
      'Mixed Pair (different colors) pays 5 to 1.',
      'Colored Pair (same color, different suits) pays 12 to 1.',
      'Perfect Pair (same suit) pays 25 to 1.'
    ]
  },
  {
    id: '11',
    title: 'European Blackjack',
    category: 'Table Games',
    description: 'A classic variant where the dealer receives their second card only after you finish your hand.',
    image: 'https://picsum.photos/seed/eublackjack/600/800',
    players: '350+',
    rtp: '99.3%',
    bettingLimits: '$5 - $5,000',
    rules: [
      'Played with 2 decks of cards.',
      'Dealer receives only one card face up initially.',
      'Dealer receives second card after all players have played.',
      'Players can only double down on hard totals of 9, 10, or 11.',
      'Dealer must stand on soft 17.'
    ]
  },
  {
    id: '4',
    title: 'Baccarat Elite',
    category: 'Table Games',
    description: 'The classic game of choice for high rollers, now with live squeeze action.',
    image: 'https://picsum.photos/seed/baccarat/600/800',
    players: '230+',
    rtp: '98.9%',
    bettingLimits: '$10 - $25,000',
    rules: [
      'Bet on the Player, Banker, or a Tie.',
      'The hand closest to 9 wins.',
      'Face cards and 10s count as 0.',
      'If the total exceeds 9, the second digit is the score (e.g., 15 becomes 5).',
      'Banker wins pay 0.95 to 1 (5% commission).'
    ]
  },
  {
    id: '5',
    title: 'Texas Hold\'em Bonus',
    category: 'Table Games',
    description: 'Face off against the house in this fast-paced poker variant with bonus side bets.',
    image: 'https://picsum.photos/seed/poker/600/800',
    players: '670+',
    rtp: '97.8%',
    bettingLimits: '$1 - $500',
    rules: [
      'Place an Ante bet to receive two hole cards.',
      'The dealer also receives two hole cards.',
      'Decide to Flop, Turn, and River by placing additional bets.',
      'Best 5-card hand using hole cards and community cards wins.',
      'Optional Bonus bet pays on specific hole card combinations.'
    ]
  }
];

const LIVE_DEALER_GAMES: Game[] = [
  {
    id: 'l1',
    title: 'Blackjack Live',
    category: 'Live Dealer',
    description: 'Real-time blackjack with professional dealers and interactive chat.',
    image: 'https://picsum.photos/seed/liveblackjack/600/800',
    players: '1.5k+',
    isPopular: true,
    rtp: '99.4%',
    bettingLimits: '$5 - $10,000',
    rules: [
      'Standard Blackjack rules apply.',
      'Interact with the dealer via live chat.',
      'Place side bets like Perfect Pairs or 21+3.',
      'Bet Behind feature allows you to bet on other players\' hands.',
      'HD streaming with multiple camera angles.'
    ]
  },
  {
    id: 'l2',
    title: 'Roulette Live',
    category: 'Live Dealer',
    description: 'The classic roulette experience streamed in HD with multiple camera angles.',
    image: 'https://picsum.photos/seed/liveroulette/600/800',
    players: '2.1k+',
    isPopular: true,
    rtp: '97.3%',
    bettingLimits: '$1 - $5,000',
    rules: [
      'Place bets on numbers, colors, or groups of numbers.',
      'The dealer spins the wheel and drops the ball.',
      'Winning bets are determined by where the ball lands.',
      'Inside bets offer higher payouts; outside bets offer better odds.',
      'Racetrack view available for advanced call bets.'
    ]
  },
  {
    id: 'l3',
    title: 'Lightning Roulette',
    category: 'Live Dealer',
    description: 'Experience the thrill of live roulette with electrified multipliers up to 500x.',
    image: 'https://picsum.photos/seed/roulette/600/800',
    players: '890+',
    isNew: true,
    rtp: '97.1%',
    bettingLimits: '$2 - $2,500',
    rules: [
      'Standard European Roulette rules apply.',
      'Every round, 1-5 Lucky Numbers are struck by lightning.',
      'Lucky Numbers receive multipliers from 50x to 500x.',
      'Multipliers only apply to Straight Up bets.',
      'Non-multiplied Straight Up bets pay 29 to 1.'
    ]
  },
  {
    id: 'l4',
    title: 'Crazy Time Live',
    category: 'Live Dealer',
    description: 'The world\'s most popular live game show with four exciting bonus rounds.',
    image: 'https://picsum.photos/seed/gameshow/600/800',
    players: '2.5k+',
    isPopular: true,
    isNew: true,
    rtp: '96.1%',
    bettingLimits: '$0.10 - $1,000',
    rules: [
      'Bet on numbers 1, 2, 5, 10 or bonus segments.',
      'The Top Slot generates a multiplier for one bet spot each round.',
      'Bonus rounds include Cash Hunt, Pachinko, Coin Flip, and Crazy Time.',
      'The main wheel determines the winning segment.',
      'Massive multipliers possible in all bonus rounds.'
    ]
  },
  {
    id: 'l5',
    title: 'Baccarat Live',
    category: 'Live Dealer',
    description: 'Experience the suspense of the squeeze in this high-definition live baccarat.',
    image: 'https://picsum.photos/seed/livebaccarat/600/800',
    players: '420+',
    isPopular: true,
    rtp: '98.9%',
    bettingLimits: '$1 - $10,000',
    rules: [
      'Standard Baccarat rules apply.',
      'Live dealer performs the "Squeeze" for maximum suspense.',
      'Multiple side bets including Player/Banker Pair.',
      'Detailed scorecards (Roadmaps) to track trends.',
      'Chat with other players and the dealer.'
    ]
  },
  {
    id: 'l6',
    title: 'Mega Ball Live',
    category: 'Live Dealer',
    description: 'A fast-paced bingo-style game show with massive multipliers up to 1,000,000x.',
    image: 'https://picsum.photos/seed/megaball/600/800',
    players: '3.2k+',
    isNew: true,
    rtp: '95.4%',
    bettingLimits: '$0.10 - $100',
    rules: [
      'Buy up to 400 cards per round.',
      '20 balls are drawn rapidly from the machine.',
      'Complete lines on your cards to win.',
      'The final Mega Ball multiplier is generated (5x - 100x).',
      'If the Mega Ball completes a line, your win is multiplied.'
    ]
  },
  {
    id: 'l7',
    title: 'Monopoly Live',
    category: 'Live Dealer',
    description: 'The world\'s favorite board game comes to life in this unique live game show.',
    image: 'https://picsum.photos/seed/monopoly/600/800',
    players: '1.9k+',
    isPopular: true,
    rtp: '96.2%',
    bettingLimits: '$0.10 - $2,500',
    rules: [
      'Bet on segments 1, 2, 5, 10, "2 ROLLS" or "4 ROLLS".',
      'Landing on "CHANCE" awards a cash prize or multiplier.',
      'Bonus game takes you to a 3D Monopoly board.',
      'Mr. Monopoly walks the board to collect prizes and multipliers.',
      'Rolls are determined by a live dice shaker.'
    ]
  },
  {
    id: 'l8',
    title: 'Dream Catcher',
    category: 'Live Dealer',
    description: 'The original live money wheel game with 2x and 7x multipliers.',
    image: 'https://picsum.photos/seed/dreamcatcher/600/800',
    players: '1.1k+',
    rtp: '96.6%',
    bettingLimits: '$0.10 - $1,000',
    rules: [
      'Bet on the number you think the wheel will stop on.',
      'Numbers include 1, 2, 5, 10, 20, and 40.',
      'Multipliers (2x, 7x) stay for the next spin, multiplying its win.',
      'Consecutive multipliers can lead to massive payouts.',
      'Simple, fast-paced, and highly interactive.'
    ]
  }
];

const BONUS_GAMES: Game[] = [
  {
    id: 'b1',
    title: 'Wheel of Wonders',
    category: 'Bonus Games',
    description: 'Spin the giant prize wheel for massive multipliers and instant cash rewards.',
    image: 'https://picsum.photos/seed/wheel/600/800',
    players: '1.8k+',
    isPopular: true,
    rtp: '95.5%',
    bettingLimits: '$1 - $500',
    rules: [
      'Place your bet on the wheel segments.',
      'The wheel features multipliers from 2x to 100x.',
      'Special "Wonder" segments trigger a secondary high-value wheel.',
      'Instant cash prizes are awarded for landing on silver segments.',
      'The Golden segment triggers the progressive bonus jackpot.'
    ]
  },
  {
    id: 'b2',
    title: 'Treasure Hunt Bonus',
    category: 'Bonus Games',
    description: 'A pick-and-click adventure where you uncover hidden artifacts and multipliers.',
    image: 'https://picsum.photos/seed/treasure/600/800',
    players: '950+',
    isNew: true,
    rtp: '96.5%',
    bettingLimits: '$0.50 - $100',
    rules: [
      'Enter the ancient tomb to start the hunt.',
      'Pick from 20 mysterious chests to reveal prizes.',
      'Chests contain multipliers, extra picks, or "Game Over" symbols.',
      'Find the Golden Key to advance to the inner sanctum for higher rewards.',
      'Inner sanctum prizes are multiplied by your total hunt score.'
    ]
  },
  {
    id: 'b3',
    title: 'Golden Jackpot Drop',
    category: 'Bonus Games',
    description: 'A pachinko-style drop game with electrified pins and massive jackpot buckets.',
    image: 'https://picsum.photos/seed/drop/600/800',
    players: '1.4k+',
    rtp: '97.2%',
    bettingLimits: '$1 - $1,000',
    rules: [
      'Drop your golden ball from the top of the electrified grid.',
      'Balls bounce off pins, potentially hitting multiplier zones.',
      'Landing in a jackpot bucket at the bottom wins the corresponding prize.',
      'Electrified pins can double the value of the ball on contact.',
      'Multi-ball feature can be triggered by landing in the center vortex.'
    ]
  }
];

interface GameCardProps {
  game: Game;
  index: number;
  onShowDetails: (game: Game) => void;
}

const GameCard: React.FC<GameCardProps> = ({ game, index, onShowDetails }) => {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Slots': return <Zap className="w-5 h-5" />;
      case 'Table Games': return <Spade className="w-5 h-5" />;
      case 'Live Dealer': return <Radio className="w-5 h-5" />;
      case 'Bonus Games': return <Trophy className="w-5 h-5" />;
      default: return <Dices className="w-5 h-5" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -12 }}
      viewport={{ once: true }}
      transition={{ 
        delay: index * 0.1,
        y: { duration: 0.4, ease: "easeOut" }
      }}
      className="group relative aspect-[3/4] rounded-[32px] overflow-hidden cursor-pointer shadow-2xl shadow-black/50"
      onClick={() => onShowDetails(game)}
    >
      {/* Image */}
      <img 
        src={game.image} 
        alt={game.title}
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500" />
      
      {/* Shimmer Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 w-[200%] h-[200%] bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
      </div>

      {/* Badges */}
      <div className="absolute top-6 left-6 flex flex-col gap-2 z-20">
        {game.category === 'Live Dealer' && (
          <motion.div 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="px-3 py-1 rounded-full bg-red-600/90 backdrop-blur-md border border-red-500/50 flex items-center gap-1.5 shadow-lg shadow-red-600/20"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest text-white">Live</span>
          </motion.div>
        )}
        {game.isNew && (
          <motion.span 
            whileHover={{ scale: 1.1 }}
            className="px-3 py-1 rounded-full bg-emerald-500 text-white text-[10px] font-bold uppercase tracking-widest shadow-lg"
          >
            New
          </motion.span>
        )}
        {game.isPopular && (
          <motion.span 
            whileHover={{ scale: 1.1 }}
            className="px-3 py-1 rounded-full bg-gold text-dark-bg text-[10px] font-bold uppercase tracking-widest shadow-lg"
          >
            Popular
          </motion.span>
        )}
        {game.multiplier && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-3 py-1 rounded-full bg-gold gold-gradient text-dark-bg text-[10px] font-black uppercase tracking-widest shadow-lg shadow-gold/30 flex items-center gap-1"
          >
            <Zap className="w-3 h-3" />
            {game.multiplier} Boost
          </motion.div>
        )}
      </div>

      {/* Content */}
      <div className="absolute inset-x-0 bottom-0 p-8 transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500 z-20">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-gold text-[10px] font-bold uppercase tracking-widest">{game.category}</span>
          <div className="w-1 h-1 bg-white/20 rounded-full" />
          <div className="flex items-center gap-1 text-white/40 text-[10px] font-bold">
            <Users className="w-3 h-3" />
            {game.players}
          </div>
        </div>
        
        <h3 className="text-2xl font-serif font-bold mb-3 group-hover:text-gold transition-colors duration-300 flex items-center gap-3">
          <span className="text-gold/40 group-hover:text-gold transition-colors duration-300">
            {getCategoryIcon(game.category)}
          </span>
          {game.title}
        </h3>
        
        <p className="text-white/60 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 line-clamp-2">
          {game.description}
        </p>

        <div className="flex gap-2">
          <button 
            onClick={(e) => e.stopPropagation()}
            className="flex-1 py-4 rounded-2xl bg-white/10 hover:bg-gold hover:text-dark-bg backdrop-blur-md border border-white/10 hover:border-gold transition-all duration-300 font-bold flex items-center justify-center gap-2 group/btn"
          >
            <Play className="w-4 h-4 fill-current group-hover/btn:scale-110 transition-transform" /> Play
          </button>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onShowDetails(game);
            }}
            className="px-4 py-4 rounded-2xl bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 transition-all duration-300 font-bold text-white/60 hover:text-white"
            title="Game Details"
          >
            <Info className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Hover Border Effect */}
      <div className="absolute inset-0 border-2 border-gold/0 group-hover:border-gold/40 rounded-[32px] transition-all duration-500 pointer-events-none z-30" />
      
      {/* Inner Glow */}
      <div className="absolute inset-0 bg-gold/0 group-hover:bg-gold/5 transition-colors duration-500 pointer-events-none z-10" />
      
      {/* High Multiplier Glow */}
      {(game.multiplier === '5x' || game.multiplier === '10x') && (
        <div className="absolute inset-0 bg-red-500/10 animate-pulse pointer-events-none z-10" />
      )}
    </motion.div>
  );
}

export default function Casino() {
  const [selectedGameDetails, setSelectedGameDetails] = React.useState<Game | null>(null);
  const [selectedCategory, setSelectedCategory] = React.useState('All');
  const [multipliers, setMultipliers] = React.useState<Record<string, string>>({});

  const categories = ['All', 'Slots', 'Table Games', 'Live Dealer', 'Bonus Games'];

  // Randomly assign multipliers to Live Dealer and Bonus Games
  React.useEffect(() => {
    const updateMultipliers = () => {
      const newMultipliers: Record<string, string> = {};
      const targetGames = [...LIVE_DEALER_GAMES, ...BONUS_GAMES];
      const multiplierValues = ['2x', '3x', '5x', '10x'];

      targetGames.forEach(game => {
        // 30% chance to have a multiplier
        if (Math.random() < 0.3) {
          const randomValue = multiplierValues[Math.floor(Math.random() * multiplierValues.length)];
          newMultipliers[game.id] = randomValue;
        }
      });
      setMultipliers(newMultipliers);
    };

    updateMultipliers();
    const interval = setInterval(updateMultipliers, 10000); // Update every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const allGames = [...CASINO_GAMES, ...LIVE_DEALER_GAMES, ...BONUS_GAMES].map(game => ({
    ...game,
    multiplier: multipliers[game.id]
  }));

  const filteredGames = selectedCategory === 'All' 
    ? allGames 
    : allGames.filter(game => game.category === selectedCategory);

  const casinoSlots = allGames.filter(g => CASINO_GAMES.some(cg => cg.id === g.id));
  const liveDealerGames = allGames.filter(g => LIVE_DEALER_GAMES.some(lg => lg.id === g.id));
  const bonusGames = allGames.filter(g => BONUS_GAMES.some(bg => bg.id === g.id));

  return (
    <section className="py-24 bg-dark-surface relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <Spade className="text-gold w-5 h-5" />
              <span className="text-gold text-xs font-bold uppercase tracking-[0.3em]">Premium Gaming</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-serif font-bold mb-6">
              The World's Finest <br />
              <span className="italic gold-text">Casino Floor</span>
            </h2>
            <p className="text-white/40 text-lg leading-relaxed">
              Immerse yourself in a world of luxury and excitement. From classic table games to the latest cinematic slots, we bring the Las Vegas experience directly to you.
            </p>
          </div>
          
          <div className="flex gap-4">
            <div className="text-center px-6 py-4 rounded-2xl bg-white/5 border border-white/10">
              <p className="text-2xl font-bold text-gold">2,500+</p>
              <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Total Games</p>
            </div>
            <div className="text-center px-6 py-4 rounded-2xl bg-white/5 border border-white/10">
              <p className="text-2xl font-bold text-gold">$5.2M</p>
              <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Daily Payouts</p>
            </div>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-3 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-8 py-3 rounded-2xl font-bold transition-all duration-300 border ${
                selectedCategory === category
                  ? 'gold-gradient text-dark-bg border-gold shadow-lg shadow-gold/20'
                  : 'bg-white/5 text-white/40 border-white/10 hover:border-white/20 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {selectedCategory === 'All' ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {casinoSlots.map((game, index) => (
                <GameCard key={game.id} game={game} index={index} onShowDetails={setSelectedGameDetails} />
              ))}
            </div>

            {/* Live Dealer Section */}
            <div className="mt-32">
              <div className="flex items-center gap-4 mb-12">
                <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-white/10" />
                <h3 className="text-3xl font-serif font-bold italic text-white/80">Live Dealer Experience</h3>
                <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-white/10" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {liveDealerGames.map((game, index) => (
                  <GameCard key={game.id} game={game} index={index} onShowDetails={setSelectedGameDetails} />
                ))}
              </div>
            </div>

            {/* Bonus Games Section */}
            <div className="mt-32">
              <div className="flex items-center gap-4 mb-12">
                <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-white/10" />
                <h3 className="text-3xl font-serif font-bold italic text-white/80">Exclusive Bonus Games</h3>
                <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-white/10" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {bonusGames.map((game, index) => (
                  <GameCard key={game.id} game={game} index={index} onShowDetails={setSelectedGameDetails} />
                ))}
              </div>
            </div>
          </>
        ) : (
          <motion.div 
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredGames.map((game, index) => (
                <GameCard key={game.id} game={game} index={index} onShowDetails={setSelectedGameDetails} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Details Modal */}
        <AnimatePresence>
          {selectedGameDetails && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedGameDetails(null)}
                className="absolute inset-0 bg-dark-bg/90 backdrop-blur-xl"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative w-full max-w-lg bg-dark-surface border border-white/10 rounded-[40px] p-10 shadow-2xl overflow-hidden"
              >
                {/* Modal Glow */}
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-gold/10 blur-[80px] rounded-full pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <span className="text-gold text-[10px] font-bold uppercase tracking-widest mb-1 block">{selectedGameDetails.category}</span>
                      <h3 className="text-3xl font-serif font-bold">{selectedGameDetails.title}</h3>
                    </div>
                    <button 
                      onClick={() => setSelectedGameDetails(null)}
                      className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
                    >
                      <ChevronRight className="w-5 h-5 rotate-180" />
                    </button>
                  </div>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                      <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-1">RTP Percentage</p>
                      <p className="text-xl font-bold text-gold">{selectedGameDetails.rtp}</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                      <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-1">Betting Limits</p>
                      <p className="text-xl font-bold text-gold">{selectedGameDetails.bettingLimits}</p>
                    </div>
                  </div>

                  <div className="mb-8">
                    <h4 className="text-sm font-bold uppercase tracking-widest text-white/80 mb-4 flex items-center gap-2">
                      <Zap className="w-4 h-4 text-gold" /> Game Mechanics
                    </h4>
                    <div className="space-y-4">
                      {selectedGameDetails.rules.map((rule, i) => (
                        <div key={i} className="flex gap-4 items-start">
                          <div className="w-6 h-6 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-gold text-xs font-bold">{i + 1}</span>
                          </div>
                          <p className="text-white/60 text-sm leading-relaxed">{rule}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button 
                    onClick={() => setSelectedGameDetails(null)}
                    className="w-full py-4 rounded-2xl gold-gradient text-dark-bg font-bold shadow-lg shadow-gold/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                  >
                    Got it, let's play!
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        <div className="mt-16 text-center">
          <button className="px-10 py-5 rounded-full border border-white/10 hover:border-gold/50 hover:bg-white/5 transition-all font-bold text-lg group">
            View All Games <ChevronRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
