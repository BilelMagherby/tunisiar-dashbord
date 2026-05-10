import React from 'react';
import ViewWrapper from './ui/ViewWrapper';
import { motion } from 'framer-motion';

const PlaceholderView = ({ title, icon: Icon }) => {
  return (
    <ViewWrapper title={title}>
      <div className="glass-panel h-[600px] flex flex-col items-center justify-center relative overflow-hidden group">
        {/* Background Animation */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            className="w-[800px] h-[800px] border border-white/5 rounded-full border-dashed"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute w-[600px] h-[600px] border border-tunisair-red/10 rounded-full border-dashed"
          />
          <div className="absolute w-[400px] h-[400px] bg-tunisair-red/5 blur-[100px] rounded-full" />
        </div>

        <div className="z-10 flex flex-col items-center text-center max-w-md">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="w-24 h-24 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 shadow-glow-red relative overflow-hidden"
          >
             <div className="absolute inset-0 bg-gradient-to-br from-tunisair-red/20 to-transparent" />
             {Icon && <Icon size={48} className="text-tunisair-red relative z-10" />}
          </motion.div>
          <h3 className="text-2xl font-black text-white tracking-widest uppercase mb-2">MODULE INITIALIZING</h3>
          <p className="text-sm text-gray-400 font-medium leading-relaxed">
            The {title} module is currently syncing with Tunisair central command servers. Detailed analytics and live data streams will be available shortly.
          </p>
          
          <div className="mt-8 flex items-center gap-4">
             <div className="flex gap-1">
                <motion.div animate={{ height: [8, 24, 8] }} transition={{ duration: 1, repeat: Infinity, delay: 0 }} className="w-1 bg-tunisair-red rounded-full" />
                <motion.div animate={{ height: [8, 32, 8] }} transition={{ duration: 1, repeat: Infinity, delay: 0.2 }} className="w-1 bg-tunisair-red rounded-full shadow-glow-red" />
                <motion.div animate={{ height: [8, 16, 8] }} transition={{ duration: 1, repeat: Infinity, delay: 0.4 }} className="w-1 bg-tunisair-red rounded-full" />
             </div>
             <span className="text-[10px] text-tunisair-gold font-bold uppercase tracking-[0.2em]">Establishing Connection...</span>
          </div>
        </div>
      </div>
    </ViewWrapper>
  );
};

export default PlaceholderView;
