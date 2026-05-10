import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Power } from 'lucide-react';

const EmergencyPanel = () => {
  return (
    <div className="glass-panel p-6 h-full flex flex-col items-center justify-center relative overflow-hidden group border-tunisair-red/20">
      <div className="absolute inset-0 bg-gradient-to-br from-tunisair-red/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Radar Animation Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
        <motion.div
          animate={{ scale: [1, 2.5], opacity: [0.5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="absolute w-32 h-32 border-2 border-tunisair-red rounded-full"
        />
        <motion.div
          animate={{ scale: [1, 2.5], opacity: [0.5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 1 }}
          className="absolute w-32 h-32 border-2 border-tunisair-red rounded-full"
        />
      </div>

      <div className="z-10 text-center">
        <div className="w-16 h-16 rounded-full bg-tunisair-red/10 border border-tunisair-red/30 flex items-center justify-center mx-auto mb-4 relative">
          <AlertTriangle className="text-tunisair-red animate-pulse" size={32} />
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border border-dashed border-tunisair-red/50 rounded-full"
          />
        </div>
        
        <h3 className="text-lg font-black text-white tracking-[0.2em] mb-1">EMERGENCY OPERATIONS MODE</h3>
        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-6">Restricted Protocol Access</p>
        
        <div className="flex items-center justify-center gap-4 mb-8">
           <div className="text-right">
              <p className="text-[9px] text-gray-500 font-bold uppercase">System Status</p>
              <p className="text-sm font-black text-tunisair-red tracking-widest uppercase">Standby</p>
           </div>
           <div className="w-px h-8 bg-white/10" />
           <div className="text-left">
              <p className="text-[9px] text-gray-500 font-bold uppercase">Encryption</p>
              <p className="text-sm font-black text-white tracking-widest uppercase">AES-256</p>
           </div>
        </div>

        <button className="group relative px-8 py-3 bg-tunisair-red/10 border border-tunisair-red/50 rounded-full overflow-hidden transition-all hover:bg-tunisair-red hover:shadow-[0_0_30px_rgba(236,28,44,0.5)] active:scale-95">
           <span className="relative z-10 flex items-center gap-2 text-xs font-black text-tunisair-red group-hover:text-white tracking-[0.1em]">
              <Power size={14} />
              INITIATE PROTOCOL
           </span>
           <motion.div 
             className="absolute inset-0 bg-tunisair-red -translate-x-full group-hover:translate-x-0 transition-transform duration-300" 
           />
        </button>
      </div>

      {/* Decorative corners */}
      <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-tunisair-red/30" />
      <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-tunisair-red/30" />
      <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-tunisair-red/30" />
      <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-tunisair-red/30" />
    </div>
  );
};

export default EmergencyPanel;
