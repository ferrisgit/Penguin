import React from 'react';
import { Globe, FlaskConical, Flame, Rocket } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="flex-1 p-6 lg:p-12 max-w-5xl mx-auto w-full z-10 flex flex-col">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 border-b border-white/10 pb-10"
      >
        <div className="flex items-center gap-3 mb-6">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          <span className="text-primary text-sm font-bold tracking-wider uppercase">Manifesto</span>
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight tracking-tight mb-6">
          Our Vision: <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-500">From Consensus to Assets</span>
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl font-light">
          We are building the infrastructure for social alignment on the BNB Chain. Not just a forum, but an economic engine for shared beliefs.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mb-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col gap-4"
        >
          <div className="w-12 h-12 rounded-xl bg-surface-dark border border-white/10 flex items-center justify-center text-primary mb-2">
            <Globe className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-white">Public Opinion Reinvented</h3>
          <p className="text-slate-400 leading-relaxed">
            Inspired by the democratic ideals of "We the People," our platform reimagines how collective voices are heard in the Web3 era. We move beyond simple signatures. Here, social consensus is recorded immutably through Memes—digital artifacts that capture the zeitgeist of the community at any given moment.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col gap-4"
        >
          <div className="w-12 h-12 rounded-xl bg-surface-dark border border-white/10 flex items-center justify-center text-blue-400 mb-2">
            <FlaskConical className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-white">Onchain Culture Experiment</h3>
          <p className="text-slate-400 leading-relaxed">
            While Polymarket asks "Who will win?", We the Penguin asks "What matters?". We are a cultural prediction layer where users stake on relevance. It's an experiment in turning attention into a measurable, tradeable asset class, validating what the community deems important.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col gap-4"
        >
          <div className="w-12 h-12 rounded-xl bg-surface-dark border border-white/10 flex items-center justify-center text-red-400 mb-2">
            <Flame className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-white">Mechanism - Proposal Burn</h3>
          <p className="text-slate-400 leading-relaxed">
            Quality is maintained through scarcity and consequence. Ideas that fail to gain traction aren't just ignored; they are burned. Inactive proposals slowly lose their stake and visibility, fading away from the platform to ensure only the most resonant ideas occupy our collective attention span.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col gap-4"
        >
          <div className="w-12 h-12 rounded-xl bg-surface-dark border border-white/10 flex items-center justify-center text-primary mb-2">
            <Rocket className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-white">Mechanism - Proposal Meme</h3>
          <p className="text-slate-400 leading-relaxed">
            When a proposal crosses the consensus threshold, it transforms. It launches as a Meme asset with our unique Anchor distribution model, rewarding early believers and creators. This transition from abstract idea to tradeable asset creates a powerful incentive loop for high-quality contributions.
          </p>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-auto py-12 border-t border-white/5 relative overflow-hidden rounded-3xl bg-surface-dark/30 border border-white/5"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 opacity-50"></div>
        <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="relative z-10 px-8 lg:px-12 text-center">
          <span className="text-4xl text-primary/40 mb-6 block font-serif">"</span>
          <h2 className="text-2xl md:text-4xl font-display font-medium text-white italic leading-relaxed">
            "Ideas that fail to attract collective attention will fade.<br className="hidden md:block"/>
            <span className="text-primary">Ideas that gather enough will become culture.</span>"
          </h2>
          <div className="mt-8 flex items-center justify-center gap-2">
            <div className="h-px w-12 bg-white/20"></div>
            <span className="text-xs uppercase tracking-widest text-slate-500">The Penguin Protocol</span>
            <div className="h-px w-12 bg-white/20"></div>
          </div>
        </div>
      </motion.div>
      <div className="h-10"></div>
    </div>
  );
}
