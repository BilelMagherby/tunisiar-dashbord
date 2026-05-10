import React from 'react';
import { Plane, Clock, Users, CircleDollarSign, Settings, ShieldCheck, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { metricsData } from '../data/mockData';

const iconMap = {
  Plane,
  Clock,
  Users,
  DollarSign: CircleDollarSign,
  Settings,
  ShieldCheck,
};

const MetricCard = ({ label, value, trend, icon, index }) => {
  const Icon = iconMap[icon] || Plane;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="glass-panel p-5 group cursor-default overflow-hidden relative"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-tunisair-red/5 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-tunisair-red/10 transition-colors" />
      
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-tunisair-red/30 group-hover:bg-tunisair-red/5 transition-all">
          <Icon className="text-tunisair-gold group-hover:text-tunisair-red transition-colors" size={20} />
        </div>
        <div className="flex items-center gap-1 text-[10px] font-bold text-green-500 bg-green-500/10 px-2 py-1 rounded-full">
          <TrendingUp size={10} />
          {trend.split(' ')[0]}
        </div>
      </div>
      
      <div>
        <p className="text-[10px] text-gray-400 font-bold tracking-widest mb-1 uppercase">{label}</p>
        <div className="flex items-baseline gap-2">
          <h3 className="text-2xl font-bold text-white tracking-tighter">{value}</h3>
        </div>
        <p className="text-[10px] text-gray-500 mt-1 font-medium">{trend}</p>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-tunisair-red/30 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
    </motion.div>
  );
};

const MetricsGrid = () => {
  return (
    <div className="grid grid-cols-6 gap-4 p-6 pt-0">
      {metricsData.map((metric, index) => (
        <MetricCard key={metric.label} {...metric} index={index} />
      ))}
    </div>
  );
};

export default MetricsGrid;
