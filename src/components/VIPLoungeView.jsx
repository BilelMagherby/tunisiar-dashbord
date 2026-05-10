import React from 'react';
import ViewWrapper from './ui/ViewWrapper';
import { Star, Coffee, Wifi, Armchair, Wine } from 'lucide-react';
import { motion } from 'framer-motion';

const VIPLoungeView = () => {
  return (
    <ViewWrapper title="Espace Privilège (VIP Lounge)">
      <div className="grid grid-cols-12 gap-6 h-[600px]">
        {/* Main Status */}
        <div className="col-span-8 glass-panel p-8 relative overflow-hidden group">
           <div className="absolute inset-0 bg-gradient-to-br from-tunisair-gold/10 to-transparent opacity-50" />
           <div className="absolute right-0 top-0 w-96 h-96 bg-tunisair-gold/20 blur-[100px] rounded-full pointer-events-none" />
           
           <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                 <h3 className="text-3xl font-black text-white tracking-tighter mb-2">TUNIS CARTHAGE LOUNGE</h3>
                 <p className="text-sm text-tunisair-gold font-bold uppercase tracking-widest flex items-center gap-2">
                    <Star size={16} className="fill-tunisair-gold" /> Exclusive Access
                 </p>
              </div>

              <div className="grid grid-cols-3 gap-6 my-auto">
                 <div className="glass-card p-6 border-tunisair-gold/30">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Current Occupancy</p>
                    <div className="flex items-baseline gap-2">
                       <h4 className="text-5xl font-black text-white">84</h4>
                       <span className="text-sm font-bold text-gray-500">/ 150</span>
                    </div>
                    <div className="w-full h-1 bg-white/10 mt-4 rounded-full overflow-hidden">
                       <motion.div initial={{ width: 0 }} animate={{ width: '56%' }} transition={{ duration: 1.5 }} className="h-full bg-tunisair-gold shadow-glow-gold" />
                    </div>
                 </div>
                 <div className="glass-card p-6">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Average Wait</p>
                    <h4 className="text-5xl font-black text-white">0<span className="text-2xl text-gray-500">m</span></h4>
                 </div>
                 <div className="glass-card p-6">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Guest Satisfaction</p>
                    <h4 className="text-5xl font-black text-tunisair-gold">4.9</h4>
                 </div>
              </div>
           </div>
        </div>

        {/* Amenities Status */}
        <div className="col-span-4 flex flex-col gap-6">
           <div className="glass-panel p-6 flex-1">
              <h3 className="text-[10px] font-bold text-gray-400 tracking-widest uppercase mb-6">Amenity Status</h3>
              <ul className="space-y-4">
                 <li className="flex justify-between items-center glass-card p-3">
                    <div className="flex items-center gap-3">
                       <Coffee className="text-gray-400" size={16} />
                       <span className="text-xs font-bold text-white uppercase">Catering Service</span>
                    </div>
                    <span className="text-[9px] font-bold text-green-500 uppercase">Operational</span>
                 </li>
                 <li className="flex justify-between items-center glass-card p-3 border-tunisair-gold/30">
                    <div className="flex items-center gap-3">
                       <Wine className="text-tunisair-gold" size={16} />
                       <span className="text-xs font-bold text-white uppercase">Premium Bar</span>
                    </div>
                    <span className="text-[9px] font-bold text-tunisair-gold uppercase">High Demand</span>
                 </li>
                 <li className="flex justify-between items-center glass-card p-3">
                    <div className="flex items-center gap-3">
                       <Wifi className="text-gray-400" size={16} />
                       <span className="text-xs font-bold text-white uppercase">High-Speed Wi-Fi</span>
                    </div>
                    <span className="text-[9px] font-bold text-green-500 uppercase">980 Mbps</span>
                 </li>
                 <li className="flex justify-between items-center glass-card p-3">
                    <div className="flex items-center gap-3">
                       <Armchair className="text-gray-400" size={16} />
                       <span className="text-xs font-bold text-white uppercase">Quiet Zones</span>
                    </div>
                    <span className="text-[9px] font-bold text-green-500 uppercase">Available</span>
                 </li>
              </ul>
           </div>
        </div>
      </div>
    </ViewWrapper>
  );
};

export default VIPLoungeView;
