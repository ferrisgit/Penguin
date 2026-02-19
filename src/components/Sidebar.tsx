import React from 'react';
import { 
  LayoutDashboard, 
  Compass, 
  PlusCircle, 
  Gift, 
  Info, 
  Wallet, 
  ChevronDown,
  PawPrint
} from 'lucide-react';
import { Page } from '../types';
import { motion } from 'motion/react';

interface SidebarProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
}

export default function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'create', label: 'Create', icon: PlusCircle },
    { id: 'nft-claim', label: 'NFT Claim', icon: Gift, badge: 'LIVE' },
    { id: 'about', label: 'About', icon: Info },
  ];

  return (
    <aside className="w-20 lg:w-64 h-screen flex flex-col border-r border-white/5 bg-[#181611] shrink-0 transition-all duration-300 z-50">
      <div className="h-20 flex items-center px-4 lg:px-6 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
            <PawPrint className="text-[#181611] w-6 h-6" />
          </div>
          <div className="hidden lg:flex flex-col">
            <h1 className="text-white text-base font-bold leading-none">We the Penguin</h1>
            <p className="text-white/40 text-xs mt-1">BNB Chain Consensus</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-6 flex flex-col gap-2 px-3">
        {navItems.map((item) => {
          const isActive = currentPage === item.id || (item.id === 'explore' && currentPage === 'proposal-details');
          const Icon = item.icon;
          
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id as Page)}
              className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all relative group w-full text-left ${
                isActive 
                  ? 'bg-primary/10 text-primary border border-primary/20' 
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              {isActive && (
                <motion.div 
                  layoutId="active-pill"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-primary rounded-r-full"
                />
              )}
              <Icon className={`w-5 h-5 ${isActive ? 'ml-2' : ''} group-hover:scale-110 transition-transform`} />
              <span className={`hidden lg:block text-sm ${isActive ? 'font-bold' : 'font-medium'}`}>
                {item.label}
              </span>
              {item.badge && (
                <span className="hidden lg:flex ml-auto text-[10px] font-bold bg-primary text-black px-2 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/5">
        <button className="w-full flex items-center justify-center lg:justify-start gap-3 p-2 rounded-xl bg-surface-dark hover:bg-surface-lighter transition-colors group border border-white/5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-orange-500 flex items-center justify-center text-[#181611]">
            <Wallet className="w-4 h-4" />
          </div>
          <div className="hidden lg:flex flex-col items-start">
            <span className="text-sm font-medium text-white group-hover:text-primary transition-colors">0x24...8A9</span>
            <span className="text-xs text-white/40">Connected</span>
          </div>
          <ChevronDown className="hidden lg:block ml-auto text-white/40 w-4 h-4" />
        </button>
      </div>
    </aside>
  );
}
