import React, { useState } from 'react';
import { 
  Search, 
  Rocket, 
  Vote, 
  ChevronDown, 
  Timer, 
  Flame, 
  CheckCircle,
  Heart,
  Droplets,
  Leaf
} from 'lucide-react';
import { motion } from 'motion/react';
import { Proposal } from '../types';

interface ExploreProps {
  onProposalClick: (p: Proposal) => void;
}

export default function Explore({ onProposalClick }: ExploreProps) {
  const [activeTab, setActiveTab] = useState<'Active' | 'Passed' | 'Failed'>('Active');

  const proposals: Proposal[] = [
    { 
      id: '#AICHEF', 
      title: 'AI Penguin Chief', 
      ticker: '$AICHEF', 
      description: 'Proposing an AI agent that manages the community treasury based on sentiment analysis of Twitter feeds.', 
      status: 'Active', 
      currentBNB: 8.4, 
      targetBNB: 10, 
      timeLeft: '18:24:00',
      votersCount: 42,
      category: 'AI'
    },
    { 
      id: '#ICE', 
      title: 'Green Iceberg', 
      ticker: '$ICE', 
      description: 'A charity-focused meme token where transaction fees are donated to penguin conservation efforts in Antarctica.', 
      status: 'Active', 
      currentBNB: 0.5, 
      targetBNB: 10, 
      timeLeft: '23:59:12',
      votersCount: 3,
      category: 'Eco'
    },
    { 
      id: '#BURN', 
      title: 'Burn The Fish', 
      ticker: '$BURN', 
      description: 'Deflationary mechanics experiment. Every transaction burns tokens relative to the daily volume.', 
      status: 'Active', 
      currentBNB: 9.8, 
      targetBNB: 10, 
      timeLeft: 'Hot',
      votersCount: 156,
      category: 'Flame',
      isHot: true
    },
    { 
      id: '#EMP', 
      title: 'Pengu Empire', 
      ticker: '$EMP', 
      description: 'Empire building game on-chain where penguins compete for territory.', 
      status: 'Passed', 
      currentBNB: 10, 
      targetBNB: 10, 
      launchedDaysAgo: 2,
      category: 'Game'
    },
    { 
      id: '#LOVE', 
      title: 'Love Penguin', 
      ticker: '$LOVE', 
      description: 'A social token for dating within the penguin metaverse.', 
      status: 'Active', 
      currentBNB: 3.2, 
      targetBNB: 10, 
      timeLeft: '42:10:05',
      votersCount: 12,
      category: 'Heart'
    },
    { 
      id: '#AQUA', 
      title: 'Aqua Protocol', 
      ticker: '$AQUA', 
      description: 'Liquid staking solution for meme coins on BNB chain.', 
      status: 'Active', 
      currentBNB: 1.2, 
      targetBNB: 10, 
      timeLeft: '05:30:15',
      votersCount: 2,
      category: 'Droplets'
    },
  ];

  const filteredProposals = proposals.filter(p => p.status === activeTab);

  const getCategoryIcon = (cat?: string) => {
    switch(cat) {
      case 'AI': return <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 font-bold text-lg">AI</div>;
      case 'Eco': return <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center text-white shadow-lg shadow-green-500/20"><Leaf className="w-6 h-6" /></div>;
      case 'Flame': return <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white shadow-lg shadow-orange-500/20"><Flame className="w-6 h-6" /></div>;
      case 'Game': return <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20 font-bold text-lg">PE</div>;
      case 'Heart': return <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center text-white shadow-lg shadow-pink-500/20"><Heart className="w-6 h-6" /></div>;
      case 'Droplets': return <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-cyan-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20"><Droplets className="w-6 h-6" /></div>;
      default: return null;
    }
  };

  return (
    <div className="flex-1 p-6 lg:p-10 max-w-7xl mx-auto w-full z-10 flex flex-col gap-8">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 w-5 h-5" />
            <input 
              className="w-full bg-surface-dark border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-white/40 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all" 
              placeholder="Search proposals, tickers or keywords..." 
              type="text"
            />
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <span className="text-white/40 text-sm font-medium whitespace-nowrap">Sort by:</span>
            <div className="relative w-full md:w-48">
              <select className="w-full bg-surface-dark border border-white/10 rounded-xl py-3 pl-4 pr-10 text-white focus:outline-none focus:border-primary/50 appearance-none cursor-pointer text-sm">
                <option>Newest Created</option>
                <option>Vault Amount (High to Low)</option>
                <option>Time Remaining</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none w-5 h-5" />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-8 border-b border-white/10">
          {(['Active', 'Passed', 'Failed'] as const).map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-sm font-bold transition-colors flex items-center gap-2 relative ${
                activeTab === tab ? 'text-primary' : 'text-white/40 hover:text-white'
              }`}
            >
              {tab}
              <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                activeTab === tab ? 'bg-primary text-[#181611]' : 'bg-white/10 text-white/60'
              }`}>
                {proposals.filter(p => p.status === tab).length}
              </span>
              {activeTab === tab && (
                <motion.div 
                  layoutId="tab-underline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProposals.map((p, idx) => (
          <motion.div 
            key={p.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            onClick={() => onProposalClick(p)}
            className={`glass-card rounded-2xl p-5 flex flex-col gap-4 group cursor-pointer hover:-translate-y-1 transition-all duration-300 relative overflow-hidden border-white/10 ${
              p.status === 'Passed' ? 'border-green-500/30 shadow-[0_0_15px_rgba(34,197,94,0.1)]' : 
              p.isHot ? 'border-primary/30' : ''
            }`}
          >
            {p.isHot && <div className="absolute -right-12 -top-12 w-24 h-24 bg-primary/20 blur-2xl rounded-full"></div>}
            {p.status === 'Passed' && <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.05)_0%,rgba(0,0,0,0)_70%)] opacity-20 pointer-events-none"></div>}
            
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                {getCategoryIcon(p.category)}
                <div>
                  <h3 className="text-white font-bold text-lg leading-tight group-hover:text-primary transition-colors">{p.title}</h3>
                  <span className="text-xs text-white/40 font-mono">{p.ticker}</span>
                </div>
              </div>
              
              {p.status === 'Active' ? (
                <div className={`px-2 py-1 rounded bg-surface-dark border border-white/10 text-xs font-mono flex items-center gap-1 ${p.isHot ? 'text-primary animate-pulse border-primary/30 bg-primary/10' : 'text-white/60'}`}>
                  {p.isHot ? <Flame className="w-3 h-3" /> : <Timer className="w-3 h-3" />}
                  {p.timeLeft}
                </div>
              ) : (
                <div className="px-2 py-1 rounded bg-green-500/20 border border-green-500/30 text-xs font-bold text-green-400 flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" />
                  Target Reached
                </div>
              )}
            </div>

            <p className="text-white/60 text-sm line-clamp-2 h-10">
              {p.description}
            </p>

            <div className="mt-2 bg-surface-dark rounded-xl p-3 border border-white/5">
              {p.status === 'Active' ? (
                <>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-white/40">Consensus Progress</span>
                    <span className="text-white font-bold">{p.currentBNB} / {p.targetBNB} BNB</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary rounded-full" 
                      style={{ width: `${(p.currentBNB / p.targetBNB) * 100}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between items-center mt-3 text-xs">
                    <div className="flex -space-x-2">
                      <div className="w-6 h-6 rounded-full bg-gray-700 border border-[#181611]"></div>
                      <div className="w-6 h-6 rounded-full bg-gray-600 border border-[#181611]"></div>
                      {p.votersCount && p.votersCount > 2 && (
                        <div className="w-6 h-6 rounded-full bg-gray-500 border border-[#181611] flex items-center justify-center text-[8px] text-white">
                          +{p.votersCount - 2}
                        </div>
                      )}
                    </div>
                    <span className={`${p.isHot ? 'text-primary font-bold' : 'text-white/40 font-medium'}`}>
                      {Math.round((p.currentBNB / p.targetBNB) * 100)}% Funded
                    </span>
                  </div>
                </>
              ) : (
                <div className="flex justify-between items-center">
                  <div className="text-xs text-white/40">Launched {p.launchedDaysAgo} days ago</div>
                  <button className="text-xs bg-green-500 text-black font-bold px-3 py-1.5 rounded-lg hover:bg-green-400 transition-colors">
                    Trade Now
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
      <div className="h-10"></div>
    </div>
  );
}
