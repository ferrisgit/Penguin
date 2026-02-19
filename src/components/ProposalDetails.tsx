import React from 'react';
import { 
  Timer, 
  Copy, 
  Rocket, 
  ExternalLink, 
  Vote as VoteIcon,
  CheckCircle,
  Lock
} from 'lucide-react';
import { motion } from 'motion/react';
import { Proposal } from '../types';

interface ProposalDetailsProps {
  proposal: Proposal;
  onVoteClick: () => void;
}

export default function ProposalDetails({ proposal, onVoteClick }: ProposalDetailsProps) {
  return (
    <div className="flex-1 p-6 lg:p-10 max-w-7xl mx-auto w-full z-10 flex flex-col gap-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 h-full">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-7 flex flex-col gap-6"
        >
          <div className="glass-card rounded-2xl p-6 lg:p-8 flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 border border-green-500/30 flex items-center gap-2 text-xs font-bold uppercase tracking-wide">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                  Active Proposal
                </div>
                <span className="text-slate-500 text-sm">Created 2 days ago</span>
              </div>
              <div className="flex items-center gap-2 text-primary font-mono bg-primary/10 px-3 py-1 rounded-lg border border-primary/20">
                <Timer className="w-4 h-4" />
                <span className="text-sm font-bold">22h 10m left</span>
              </div>
            </div>

            <div className="mb-8">
              <h1 className="text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight">
                {proposal.title}
              </h1>
              <p className="text-slate-400 text-lg leading-relaxed font-light">
                {proposal.description}
              </p>
            </div>

            <div className="flex items-center gap-3 mb-8 p-3 bg-surface-dark rounded-xl border border-white/5 w-fit">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 flex items-center justify-center text-xs font-bold text-white">
                0x
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Proposer</span>
                <span className="text-sm font-mono text-white">0x71...3B92</span>
              </div>
              <button className="ml-2 text-slate-500 hover:text-white transition-colors">
                <Copy className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-auto bg-surface-dark/50 rounded-2xl p-6 border border-white/5">
              <div className="flex justify-between items-end mb-2">
                <div>
                  <span className="text-slate-400 text-sm font-medium">Consensus Progress</span>
                  <div className="text-2xl font-bold text-white mt-1">{proposal.currentBNB} <span className="text-slate-500 text-lg">/ {proposal.targetBNB}.0 BNB</span></div>
                </div>
                <div className="text-right">
                  <span className="text-primary font-bold text-xl">{Math.round((proposal.currentBNB / proposal.targetBNB) * 100)}%</span>
                </div>
              </div>
              <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden relative">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(proposal.currentBNB / proposal.targetBNB) * 100}%` }}
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-yellow-300 shadow-[0_0_15px_rgba(244,192,37,0.5)]"
                />
              </div>
              <p className="mt-3 text-xs text-slate-500">
                *Once the threshold of {proposal.targetBNB}.0 BNB is reached, the Meme token will be automatically deployed.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-5 flex flex-col gap-6"
        >
          <div className="glass-card rounded-2xl p-1 relative overflow-hidden h-full flex flex-col">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl"></div>
            <div className="bg-surface-dark rounded-xl p-6 lg:p-8 flex-1 flex flex-col border border-white/5 h-full relative z-10">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Rocket className="w-5 h-5 text-blue-400" />
                  Meme Preview
                </h3>
                <div className="px-2 py-1 rounded bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase">
                  Pending Launch
                </div>
              </div>

              <div className="flex flex-col items-center text-center mb-8">
                <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-slate-700 to-slate-800 border-2 border-white/10 mb-4 shadow-2xl relative overflow-hidden group">
                  <img 
                    alt="Meme Avatar" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuA240s9NOT_A9OZJJBRMQpqAW2jqZ_jGsfL-HNcK7aytetioa5IbRv1hxSTc1PwGcXIAtEKE_QHUtPp7CPNNCAdfRf712D_rXk-xPHXjdCxFTK95lZB9Nzff_cP8btFtsNDL55q1uclZLQpQDQEc7t1ZjSJjQwucFKGktsfCdKRUwq06gzs_7ZYekPsvg0jL7d6BpCTD46CfV_0olud_o_YIn4uyiKwngvoYu8n58fWw-BR_3qTJD86vg4qNyBcWgXX2-Ua8OYj9VjD"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h2 className="text-2xl font-bold text-white mb-1">Seasonal Penguin</h2>
                <div className="px-3 py-1 bg-white/5 rounded-full border border-white/10 text-sm font-mono text-primary font-bold">
                  $MIGRATE
                </div>
              </div>

              <div className="space-y-4 mb-8 flex-1">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-xs text-slate-500 uppercase font-bold block mb-1">Meme Description</span>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    The official meme token for the Great Penguin Migration. Holding this token grants voting power in the V3 governance pool.
                  </p>
                </div>
                <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-500 uppercase font-bold mb-1">Launch Platform</span>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-green-500"></span>
                      <span className="text-sm font-bold text-white">four.meme</span>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-white/20" />
                </div>
              </div>

              <div className="mt-auto">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-2 px-1">
                  <span>Anchor Distribution</span>
                  <span>Verified</span>
                </div>
                <div className="flex gap-1 h-1.5 w-full rounded-full overflow-hidden">
                  <div className="w-[40%] bg-blue-500"></div>
                  <div className="w-[30%] bg-purple-500"></div>
                  <div className="w-[30%] bg-slate-700"></div>
                </div>
                <div className="flex justify-between text-[10px] text-slate-500 mt-1 px-1">
                  <span className="text-blue-400">40% Public</span>
                  <span className="text-purple-400">30% LP</span>
                  <span className="text-slate-400">30% Team</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card border-t border-white/10 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 sticky bottom-6 z-20 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]"
      >
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="flex flex-col">
            <span className="text-sm text-slate-400">Your Voting Power</span>
            <span className="text-xl font-bold text-white">1,250 <span className="text-sm font-normal text-slate-500">vPEN</span></span>
          </div>
          <div className="h-8 w-px bg-white/10 mx-2"></div>
          <div className="flex flex-col">
            <span className="text-sm text-slate-400">Est. Reward</span>
            <span className="text-xl font-bold text-primary">~4.2% <span className="text-sm font-normal text-slate-500">APY</span></span>
          </div>
        </div>
        <button 
          onClick={onVoteClick}
          className="w-full md:w-auto px-8 py-4 bg-primary hover:bg-primary-dark text-[#181611] font-bold text-lg rounded-xl transition-all shadow-[0_0_20px_rgba(244,192,37,0.3)] hover:shadow-[0_0_30px_rgba(244,192,37,0.5)] flex items-center justify-center gap-3"
        >
          <VoteIcon className="w-6 h-6" />
          Vote & Stake BNB
        </button>
      </motion.div>
      <div className="h-6"></div> 
    </div>
  );
}
