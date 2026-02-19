import React from 'react';
import { X, Timer, Coins, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface StakeModalProps {
  isOpen: boolean;
  onClose: () => void;
  proposalTitle: string;
}

export default function StakeModal({ isOpen, onClose, proposalTitle }: StakeModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg bg-[#181611]/75 backdrop-blur-2xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/20 rounded-full blur-[80px] pointer-events-none"></div>
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-primary/10 rounded-full blur-[80px] pointer-events-none"></div>
            
            <div className="flex items-center justify-between p-6 border-b border-white/10 relative z-10">
              <div>
                <h3 className="text-xl font-bold text-white">Vote for Proposal</h3>
                <p className="text-xs text-white/50 mt-1">{proposalTitle}</p>
              </div>
              <button 
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors text-white/60 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6 relative z-10">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-white/60">Current Progress</span>
                  <span className="text-white font-medium">12.5 <span className="text-white/40">/ 18.0 BNB</span></span>
                </div>
                <div className="h-3 w-full bg-surface-lighter rounded-full overflow-hidden border border-white/5">
                  <div className="h-full bg-gradient-to-r from-primary to-blue-500 w-[70%] rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-blue-400 bg-blue-400/10 w-fit px-2 py-1 rounded-md">
                  <Timer className="w-3 h-3" />
                  <span>+4 hours added per stake to deadline</span>
                </div>
              </div>

              <div className="space-y-3">
                <label className="block text-sm font-medium text-white/80">Stake Amount</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                    <img 
                      alt="BNB" 
                      className="w-5 h-5 opacity-80" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9DdujtjSgemAHmb8tP8bzSZUmdNpYmkQa9d92RBCfdigZ67YmVIxoyMK8CtuUVHojjXlcNmRGfV_neu9cQCfe1nRLjyfw-FpXczF2aoj0QJnZe33Z-O5FppfwOhhUoFhhF91Tl0cKKF-LxDc3TQlIaPQEULG8bBlzRYG4CXp5Em2GDIGuqtwsCfREz_ueLeAJLvScrLgPRAWULLP3bQCnrREbwHm-H9PXhgRXp24sdt6oKJZKLziXyvNX8AfYeGgSI3iZ7aX8hSau"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <input 
                    className="w-full bg-surface-dark border border-white/10 rounded-xl py-4 pl-12 pr-20 text-white placeholder-white/20 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all outline-none" 
                    placeholder="0.05" 
                    type="number"
                  />
                  <div className="absolute inset-y-0 right-2 flex items-center">
                    <button className="text-xs font-bold bg-white/10 hover:bg-white/20 text-primary px-3 py-1.5 rounded-lg transition-colors border border-white/5">
                      MAX
                    </button>
                  </div>
                </div>
                <div className="flex justify-between text-xs text-white/40 px-1">
                  <span>Min: 0.001 BNB</span>
                  <span>Balance: 2.45 BNB</span>
                </div>
              </div>

              <div className="bg-surface-lighter/50 rounded-xl p-4 border border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                    <Coins className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs text-white/50">Estimated Reward</span>
                    <span className="font-bold text-white text-sm">~450 Meme Tokens</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="block text-xs text-green-400 font-medium">+12% APY</span>
                </div>
              </div>

              <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-xl shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2">
                <span>Confirm Stake & Sign</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <p className="text-center text-[10px] text-white/30">
                By staking, you agree to the protocol terms. Assets are locked until proposal resolution.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
