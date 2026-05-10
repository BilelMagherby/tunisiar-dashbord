import React from 'react';
import { motion } from 'framer-motion';
import { Info, Fuel, Zap, Fan, Shield, ChevronRight } from 'lucide-react';

const StatCircle = ({ label, value, color }) => (
  <div className="flex flex-col items-center gap-1">
    <div className="relative w-12 h-12 flex items-center justify-center">
      <svg className="w-full h-full -rotate-90">
        <circle
          cx="24"
          cy="24"
          r="20"
          stroke="currentColor"
          strokeWidth="3"
          fill="transparent"
          className="text-white/5"
        />
        <circle
          cx="24"
          cy="24"
          r="20"
          stroke="currentColor"
          strokeWidth="3"
          fill="transparent"
          strokeDasharray="125.6"
          strokeDashoffset={125.6 * (1 - value / 100)}
          className={color}
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute text-[10px] font-bold text-white">{value}%</span>
    </div>
    <span className="text-[9px] text-gray-500 font-bold uppercase tracking-tight">{label}</span>
  </div>
);

const FleetHealth = ({ onViewFleet }) => {
  return (
    <div className="glass-panel h-full p-6 flex flex-col relative group">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-white tracking-widest uppercase">FLEET HEALTH MONITORING</h3>
        <button 
          onClick={onViewFleet}
          className="text-[10px] text-tunisair-red font-bold flex items-center gap-1 hover:underline cursor-pointer"
        >
          VIEW FLEET <ChevronRight size={12} />
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center py-4">
        <div className="text-center mb-6">
          <p className="text-xs text-gray-500 font-bold mb-1">TS-IMK</p>
          <h4 className="text-lg font-bold text-white tracking-tighter">AIRBUS A320neo</h4>
          <div className="inline-flex items-center gap-2 bg-green-500/10 text-green-500 px-3 py-1 rounded-full text-[10px] font-bold mt-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            EXCELLENT
          </div>
        </div>

        <div className="relative w-full aspect-video mb-8 flex items-center justify-center">
          {/* Futuristic Airplane Visual Placeholder */}
          <motion.div 
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-full flex items-center justify-center"
          >
            <div className="w-64 h-32 bg-gradient-to-r from-transparent via-white/5 to-transparent relative rounded-full blur-xl animate-pulse" />
            <PlaneVisual />
          </motion.div>
          
          {/* Callouts */}
          <div className="absolute top-0 left-0 glass-card p-2 scale-90 border-green-500/30">
            <p className="text-[8px] text-gray-500 font-bold">HEALTH SCORE</p>
            <p className="text-xs font-bold text-white">96.4%</p>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-4 w-full">
          <StatCircle label="ENGINES" value={98} color="text-tunisair-red" />
          <StatCircle label="FUEL SYSTEM" value={97} color="text-tunisair-gold" />
          <StatCircle label="AVIONICS" value={95} color="text-blue-500" />
          <StatCircle label="STRUCTURE" value={97} color="text-green-500" />
          <StatCircle label="CABIN" value={94} color="text-purple-500" />
        </div>
      </div>
    </div>
  );
};

const PlaneVisual = () => (
  <svg viewBox="0 0 200 100" className="w-64 h-auto drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
    <path 
      d="M20,50 Q20,40 40,40 L120,40 Q160,40 180,50 Q160,60 120,60 L40,60 Q20,60 20,50" 
      fill="#1a1a1f" 
      stroke="#333" 
      strokeWidth="1" 
    />
    <path 
      d="M60,40 L50,10 L80,40" 
      fill="#222" 
      stroke="#444" 
    />
    <path 
      d="M60,60 L50,90 L80,60" 
      fill="#222" 
      stroke="#444" 
    />
    <path 
      d="M170,40 L190,20 L190,50" 
      fill="#222" 
      stroke="#444" 
    />
    <rect x="70" y="45" width="60" height="2" fill="#EC1C2C" opacity="0.8" />
    <text x="75" y="52" fill="#EC1C2C" fontSize="5" fontWeight="bold">TUNISAIR</text>
    {/* Glowing points */}
    <circle cx="90" cy="40" r="1.5" fill="#22c55e" className="animate-pulse" />
    <circle cx="110" cy="60" r="1.5" fill="#22c55e" className="animate-pulse" />
  </svg>
);

export default FleetHealth;
