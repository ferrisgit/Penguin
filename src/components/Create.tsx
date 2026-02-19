import React from 'react';
import { 
  Rocket, 
  Image as ImageIcon, 
  Info, 
  Timer,
  PlusCircle
} from 'lucide-react';
import { motion } from 'motion/react';

export default function Create() {
  return (
    <div className="flex-1 p-6 lg:p-10 max-w-7xl mx-auto w-full z-10 flex flex-col gap-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-7 flex flex-col gap-8"
        >
          <section>
            <div className="mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              <h3 className="text-lg font-bold text-white">Proposal Configuration</h3>
            </div>
            <div className="glass-card rounded-2xl p-6 md:p-8 space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Proposal Title</label>
                <input 
                  className="w-full input-dark rounded-xl px-4 py-3 text-lg font-medium placeholder-slate-600" 
                  placeholder="e.g. Make Penguins Fly Again" 
                  type="text"
                />
                <p className="text-xs text-slate-500 mt-2 text-right">0 / 60</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Description</label>
                <textarea 
                  className="w-full input-dark rounded-xl px-4 py-3 h-32 text-base resize-none placeholder-slate-600" 
                  placeholder="Describe the core idea and why the community should support it..."
                ></textarea>
                <p className="text-xs text-slate-500 mt-2 text-right">0 / 500</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-4">Activation Threshold</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <label className="relative cursor-pointer group">
                    <input className="peer sr-only" name="threshold" type="radio" value="0.001"/>
                    <div className="h-full rounded-xl border border-white/10 bg-surface-dark/50 p-4 hover:bg-surface-dark hover:border-primary/50 transition-all peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:ring-1 peer-checked:ring-primary">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-2xl font-bold text-white">0.001</span>
                        <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded uppercase">Test</span>
                      </div>
                      <div className="text-xs text-slate-400">BNB Stake</div>
                    </div>
                  </label>
                  <label className="relative cursor-pointer group">
                    <input defaultChecked className="peer sr-only" name="threshold" type="radio" value="18"/>
                    <div className="h-full rounded-xl border border-white/10 bg-surface-dark/50 p-4 hover:bg-surface-dark hover:border-primary/50 transition-all peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:ring-1 peer-checked:ring-primary">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-2xl font-bold text-white">18</span>
                        <span className="text-xs font-bold text-blue-400 bg-blue-400/10 px-2 py-0.5 rounded uppercase">Standard</span>
                      </div>
                      <div className="text-xs text-slate-400">BNB Stake</div>
                    </div>
                  </label>
                  <label className="relative cursor-pointer group">
                    <input className="peer sr-only" name="threshold" type="radio" value="100"/>
                    <div className="h-full rounded-xl border border-white/10 bg-surface-dark/50 p-4 hover:bg-surface-dark hover:border-primary/50 transition-all peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:ring-1 peer-checked:ring-primary">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-2xl font-bold text-white">100</span>
                        <span className="text-xs font-bold text-purple-400 bg-purple-400/10 px-2 py-0.5 rounded uppercase">Elite</span>
                      </div>
                      <div className="text-xs text-slate-400">BNB Stake</div>
                    </div>
                  </label>
                </div>
                <p className="text-xs text-slate-500 mt-3">Higher thresholds signal stronger conviction and attract more visibility.</p>
              </div>
            </div>
          </section>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-5 flex flex-col gap-8"
        >
          <section className="h-full flex flex-col">
            <div className="mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
              <h3 className="text-lg font-bold text-white">Meme Parameters</h3>
            </div>
            <div className="glass-card rounded-2xl p-6 md:p-8 space-y-6 flex-1">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-3">Token Avatar</label>
                <div className="relative group cursor-pointer flex flex-col items-center justify-center p-8 border-2 border-dashed border-white/10 rounded-xl hover:border-primary/50 hover:bg-primary/5 transition-all">
                  <div className="w-16 h-16 rounded-full bg-surface-lighter flex items-center justify-center border border-white/10 group-hover:scale-105 transition-transform">
                    <ImageIcon className="text-white/40 w-8 h-8" />
                  </div>
                  <span className="text-sm text-slate-400 mt-3 group-hover:text-primary transition-colors">Click to upload or drag image</span>
                  <input className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" type="file"/>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-slate-400 mb-2">Token Name</label>
                  <input className="w-full input-dark rounded-xl px-4 py-3 font-medium" placeholder="Penguin Coin" type="text"/>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-slate-400 mb-2">Ticker Symbol</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold">$</span>
                    <input className="w-full input-dark rounded-xl pl-8 pr-4 py-3 font-bold uppercase tracking-wider" placeholder="PENGU" type="text"/>
                  </div>
                </div>
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-slate-400 mb-2">Token Description</label>
                <textarea className="w-full input-dark rounded-xl px-4 py-3 h-24 text-sm resize-none placeholder-slate-600" placeholder="Short tagline for the token..."></textarea>
              </div>
            </div>
          </section>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="border-t border-white/10 pt-8 mt-4"
      >
        <div className="glass-card rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-3 max-w-xl">
            <Timer className="text-primary w-6 h-6 mt-1 shrink-0" />
            <div className="text-sm text-slate-400 leading-relaxed">
              <strong className="text-white block mb-1">Lifecycle Mechanism</strong>
              This proposal will remain active for an initial <span className="text-white">24 hours</span>. Each new stake adds <span className="text-white">+4 hours</span> to the countdown, up to a maximum of 7 days. If the threshold is not met, the proposal is burned.
            </div>
          </div>
          <button className="w-full md:w-auto bg-gradient-to-r from-primary to-orange-500 hover:to-orange-400 text-[#181611] font-bold text-lg px-8 py-4 rounded-xl shadow-[0_0_20px_rgba(244,192,37,0.3)] hover:shadow-[0_0_30px_rgba(244,192,37,0.5)] transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2">
            <Rocket className="w-5 h-5" />
            Create & Launch Proposal
          </button>
        </div>
      </motion.div>
      <div className="h-10"></div>
    </div>
  );
}
