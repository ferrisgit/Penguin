import React from 'react';
import { Mail, ArrowRight, Lock, Timer, TrendingUp, Package } from 'lucide-react';
import { motion } from 'motion/react';

export default function NFTClaim() {
  return (
    <div className="flex-1 p-6 lg:p-10 max-w-7xl mx-auto w-full z-10 flex flex-col justify-center min-h-[calc(100vh-80px)]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-5 flex flex-col gap-8 order-2 lg:order-1 pt-4 pb-8"
        >
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <span className="text-primary text-sm font-bold tracking-wider uppercase">Coming Soon</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
              <span className="text-white/90">Exclusive</span> <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-300">Penguin</span> Social NFT
            </h1>
            <p className="text-lg text-slate-400 mt-2 leading-relaxed max-w-md">
              Transform your social ideas into digital legacy. Active voters and proposal creators on the BNB Chain will be eligible for the Genesis Drop.
            </p>
          </div>

          <div className="flex flex-col gap-4 border-l-2 border-white/10 pl-6 py-2">
            <div className="flex items-start gap-4">
              <div className="mt-1 p-1 rounded bg-primary/10 text-primary">
                <TrendingUp className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-white font-medium">Vote on Proposals</h4>
                <p className="text-sm text-slate-500">Earn reputation by participating in governance.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="mt-1 p-1 rounded bg-primary/10 text-primary">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-white font-medium">Create Social Ideas</h4>
                <p className="text-sm text-slate-500">Submit quality proposals to the community.</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-4">
            <div className="relative flex-grow max-w-md flex items-center">
              <Mail className="absolute left-4 text-slate-500 w-5 h-5" />
              <input 
                className="w-full bg-surface-dark border border-white/10 text-white pl-12 pr-4 py-4 rounded-full focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-slate-600" 
                placeholder="Enter your email for updates" 
                type="email"
              />
            </div>
            <button className="bg-primary hover:bg-primary-dark text-black font-bold py-4 px-8 rounded-full transition-colors flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(244,192,37,0.3)] hover:shadow-[0_0_30px_rgba(244,192,37,0.5)] shrink-0">
              <span>Notify Me</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-slate-600">By subscribing, you agree to our Terms of Service and Privacy Policy.</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-7 flex justify-center items-center order-1 lg:order-2"
        >
          <div className="relative w-full max-w-lg aspect-square">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(244,192,37,0.15)_0%,rgba(0,0,0,0)_70%)] rounded-full opacity-60"></div>
            <div className="relative w-full h-full glass-card rounded-2xl flex flex-col items-center justify-center overflow-hidden holographic-border">
              <div className="absolute top-6 left-6 right-6 flex justify-between items-center z-20">
                <div className="bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span>
                  <span className="text-xs font-mono text-white/80">LOCKED_ASSET_001</span>
                </div>
                <div className="text-white/20">
                  <Lock className="w-8 h-8" />
                </div>
              </div>

              <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center z-10 group cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-blue-500/20 rounded-full blur-3xl opacity-40 group-hover:opacity-60 transition-opacity duration-700"></div>
                <div className="relative w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out">
                  <img 
                    alt="Mystery Penguin" 
                    className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] grayscale contrast-125 brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSgE5aeQCfxHH8GxBMdx_4MwtlcJNx-deQtv0aMRhwjwr1EskNVi8MXE4jXNbm5n2BoaDoMuoJax5JGzD6cIlCwL0p_Pc_zYpHyfq6hvNcXAkERevpedAloGCamoRxjVx4inSNiz1gxGIUvEvtc9045fF94qWxQZzANeBug9CJZcp9FxI1-hKMluVsAevgmq3REk-Ro8LcfszU4XgiNnyFycWPALz8e_pVZH6hxUyTlcDJyCWfaz5gWC3eNBx_dilXNPWBTKnNQZ11"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute inset-0 flex items-center justify-center z-30">
                  <div className="w-20 h-20 rounded-full bg-black/60 backdrop-blur-sm border border-primary/30 flex items-center justify-center shadow-[0_0_30px_rgba(244,192,37,0.2)]">
                    <Lock className="w-10 h-10 text-primary" />
                  </div>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent z-20">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-xs text-primary font-bold uppercase tracking-widest mb-1">Genesis Edition</p>
                    <h3 className="text-xl text-white font-bold">Social Consensus #001</h3>
                  </div>
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-slate-700 border-2 border-[#181611] flex items-center justify-center text-[10px] text-white">?</div>
                    <div className="w-8 h-8 rounded-full bg-slate-700 border-2 border-[#181611] flex items-center justify-center text-[10px] text-white">?</div>
                    <div className="w-8 h-8 rounded-full bg-primary border-2 border-[#181611] flex items-center justify-center text-[10px] text-black font-bold">+2k</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -right-8 top-1/4 bg-surface-dark border border-white/10 p-3 rounded-xl shadow-xl animate-bounce" style={{ animationDuration: '3s' }}>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                  <TrendingUp className="text-green-500 w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase">Current Floor</p>
                  <p className="text-sm font-bold text-white">Unknown</p>
                </div>
              </div>
            </div>

            <div className="absolute -left-4 bottom-1/4 bg-surface-dark border border-white/10 p-3 rounded-xl shadow-xl animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Timer className="text-primary w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase">Drop Date</p>
                  <p className="text-sm font-bold text-white">TBA 2024</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="mt-16 pt-8 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="flex flex-col gap-1">
          <span className="text-3xl font-bold text-white">12.5k</span>
          <span className="text-sm text-slate-500">Registered Voters</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-3xl font-bold text-white">842</span>
          <span className="text-sm text-slate-500">Proposals Created</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-3xl font-bold text-white">500</span>
          <span className="text-sm text-slate-500">Genesis Supply</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-3xl font-bold text-primary">BNB</span>
          <span className="text-sm text-slate-500">Network Chain</span>
        </div>
      </div>
    </div>
  );
}
