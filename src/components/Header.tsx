import React from 'react';
import { Bell, Settings, ArrowLeft, Share2 } from 'lucide-react';

interface HeaderProps {
  title: string;
  showBack?: boolean;
  onBack?: () => void;
  showShare?: boolean;
}

export default function Header({ title, showBack, onBack, showShare }: HeaderProps) {
  return (
    <header className="w-full h-20 flex items-center justify-between px-6 lg:px-10 z-20 sticky top-0 bg-[#181611]/80 backdrop-blur-md border-b border-white/5 shrink-0">
      <div className="flex items-center gap-4">
        {showBack && (
          <button 
            onClick={onBack}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/5 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        )}
        <h2 className="text-xl font-bold text-white tracking-tight">{title}</h2>
      </div>
      
      <div className="flex items-center gap-4">
        {showShare && (
          <button className="w-10 h-10 rounded-full bg-surface-dark border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
        )}
        <button className="w-10 h-10 rounded-full bg-surface-dark border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors relative">
          <span className="w-2 h-2 bg-red-500 rounded-full absolute top-2.5 right-2.5 border border-surface-dark"></span>
          <Bell className="w-5 h-5" />
        </button>
        <button className="w-10 h-10 rounded-full bg-surface-dark border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors">
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
