import React from 'react';
import { 
  Vote, 
  Clock, 
  Layers, 
  TrendingUp, 
  History, 
  Gift, 
  RotateCcw,
  Star
} from 'lucide-react';
import { motion } from 'motion/react';
import { Proposal, MemeAsset, RefundableVote } from '../types';

export default function Dashboard() {
  const proposals: Proposal[] = [
    { id: '#4921', title: 'Rebrand Community Park', ticker: '', description: '', status: 'Active', currentBNB: 2.5, targetBNB: 10, timeLeft: '2 days' },
    { id: '#3310', title: 'Launch Penguin Token V2', ticker: '', description: '', status: 'Passed', currentBNB: 5.0, targetBNB: 10 },
    { id: '#3299', title: 'Daily Reward Multiplier', ticker: '', description: '', status: 'Failed', currentBNB: 1.2, targetBNB: 10 },
    { id: '#3201', title: 'Partnership with ZooDAO', ticker: '', description: '', status: 'Active', currentBNB: 0.5, targetBNB: 10 },
  ];

  const claimableMemes: MemeAsset[] = [
    { id: '1', name: 'Launch Penguin Token V2', ticker: 'MEME', amount: 'x500', source: 'Passed Proposal' },
    { id: '2', name: 'Winter Charity Drive', ticker: 'MEME', amount: 'x120', source: 'Passed Proposal' },
  ];

  const refundableVotes: RefundableVote[] = [
    { id: '1', title: 'Daily Reward Multiplier', amount: '1.2 BNB', reason: 'Failed Proposal' },
    { id: '2', title: 'Expand to Polygon', amount: '3.0 BNB', reason: 'Failed Proposal' },
  ];

  return (
    <div className="flex-1 p-6 lg:p-10 max-w-7xl mx-auto w-full z-10 flex flex-col gap-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-6 flex items-start justify-between relative overflow-hidden group"
        >
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-primary/10 rounded-full blur-xl group-hover:bg-primary/20 transition-all"></div>
          <div>
            <p className="text-slate-400 text-sm font-medium mb-1">Total Votes Cast</p>
            <h3 className="text-3xl font-bold text-white">42.5 <span className="text-primary text-lg">BNB</span></h3>
            <p className="text-xs text-green-400 mt-2 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +2.4 BNB this week
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-surface-lighter flex items-center justify-center text-primary border border-white/5">
            <Vote className="w-6 h-6" />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-2xl p-6 flex items-start justify-between relative overflow-hidden group"
        >
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-blue-500/10 rounded-full blur-xl group-hover:bg-blue-500/20 transition-all"></div>
          <div>
            <p className="text-slate-400 text-sm font-medium mb-1">Active Votes</p>
            <h3 className="text-3xl font-bold text-white">8</h3>
            <p className="text-xs text-slate-500 mt-2 flex items-center gap-1">
              Across 5 categories
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-surface-lighter flex items-center justify-center text-blue-400 border border-white/5">
            <Clock className="w-6 h-6" />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-2xl p-6 flex items-start justify-between relative overflow-hidden group"
        >
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-purple-500/10 rounded-full blur-xl group-hover:bg-purple-500/20 transition-all"></div>
          <div>
            <p className="text-slate-400 text-sm font-medium mb-1">Memes Held</p>
            <h3 className="text-3xl font-bold text-white">12</h3>
            <p className="text-xs text-purple-400 mt-2 flex items-center gap-1">
              <Star className="w-3 h-3" /> 3 Rare Assets
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-surface-lighter flex items-center justify-center text-purple-400 border border-white/5">
            <Layers className="w-6 h-6" />
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 flex flex-col gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card rounded-3xl p-6 md:p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <History className="w-5 h-5 text-primary" />
                Participated Proposals
              </h3>
              <button className="text-sm text-slate-400 hover:text-white transition-colors">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="text-slate-500 text-xs uppercase tracking-wider border-b border-white/5">
                    <th className="pb-4 font-medium pl-2">Proposal Title</th>
                    <th className="pb-4 font-medium">Status</th>
                    <th className="pb-4 font-medium text-right pr-2">My Stake</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {proposals.map((p) => (
                    <tr key={p.id} className="group hover:bg-white/5 transition-colors border-b border-white/5">
                      <td className="py-4 pl-2">
                        <div className="font-medium text-white group-hover:text-primary transition-colors cursor-pointer">{p.title}</div>
                        <div className="text-xs text-slate-500 mt-0.5">ID: {p.id} • {p.status === 'Active' ? `Ends in ${p.timeLeft}` : `${p.status} on Oct 24`}</div>
                      </td>
                      <td className="py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
                          p.status === 'Active' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                          p.status === 'Passed' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                          'bg-red-500/10 text-red-400 border-red-500/20'
                        }`}>
                          {p.status}
                        </span>
                      </td>
                      <td className="py-4 text-right pr-2 font-mono text-white">{p.currentBNB.toFixed(1)} BNB</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>

        <div className="flex flex-col gap-6">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card rounded-3xl p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <Gift className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-bold text-white">Claimable Memes</h3>
            </div>
            <div className="space-y-3">
              {claimableMemes.map((m) => (
                <div key={m.id} className="p-3 rounded-xl bg-surface-lighter border border-white/5 hover:border-primary/30 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-sm font-medium text-white leading-tight">{m.name}</h4>
                    <span className="text-xs font-mono text-primary bg-primary/10 px-1.5 py-0.5 rounded ml-2 whitespace-nowrap">{m.amount} {m.ticker}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-500">{m.source}</span>
                    <button className="px-3 py-1.5 rounded-lg bg-primary hover:bg-primary-dark text-[#181611] text-xs font-bold transition-colors">
                      Claim
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-card rounded-3xl p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center text-red-400">
                <RotateCcw className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-bold text-white">Refundable Votes</h3>
            </div>
            <div className="space-y-3">
              {refundableVotes.map((r) => (
                <div key={r.id} className="p-3 rounded-xl bg-surface-lighter border border-white/5 hover:border-red-500/30 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-sm font-medium text-white leading-tight">{r.title}</h4>
                    <span className="text-xs font-mono text-slate-300 bg-white/5 px-1.5 py-0.5 rounded ml-2 whitespace-nowrap">{r.amount}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-500">{r.reason}</span>
                    <button className="px-3 py-1.5 rounded-lg border border-white/20 hover:bg-white/10 text-white text-xs font-medium transition-colors">
                      Refund
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
      <div className="h-10"></div>
    </div>
  );
}
