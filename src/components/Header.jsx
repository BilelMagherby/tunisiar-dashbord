import React, { useState, useEffect } from 'react';
import { Search, Bell, User, CloudSun } from 'lucide-react';
import { motion } from 'framer-motion';

const Header = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-20 glass-panel rounded-none border-x-0 border-t-0 px-8 flex items-center justify-between z-40">
      <div>
        <h2 className="text-xl font-bold text-white tracking-tight">TUNISAIR OPERATIONS COMMAND CENTER</h2>
        <p className="text-xs text-gray-400">Real-time Overview of Airline Operations</p>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl px-4 py-2">
          <div className="text-right">
            <p className="text-sm font-bold text-white tracking-widest uppercase">
              {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })}
            </p>
            <p className="text-[10px] text-gray-400 uppercase font-semibold">
              {time.toLocaleDateString([], { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
            </p>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="flex items-center gap-3">
            <CloudSun className="text-tunisair-gold" size={20} />
            <div>
              <p className="text-sm font-bold text-white">Tunis, Tunisia</p>
              <p className="text-[10px] text-gray-400">22°C Clear Sky</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="w-10 h-10 glass-card flex items-center justify-center hover:bg-white/10 transition-colors relative">
            <Bell size={20} className="text-gray-400" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-tunisair-red rounded-full shadow-glow-red" />
          </button>

          <div className="flex items-center gap-3 glass-card pl-3 pr-1 py-1 cursor-pointer">
            <div className="text-right">
              <p className="text-xs font-bold text-white">Captain Bilel</p>
              <p className="text-[9px] text-tunisair-gold font-bold uppercase tracking-wider">Operations Director</p>
            </div>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-tunisair-gold/40 to-tunisair-red/40 flex items-center justify-center border border-white/10 overflow-hidden">
              <User size={18} className="text-white" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
