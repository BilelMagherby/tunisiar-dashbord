import React from 'react';
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Cell, PieChart, Pie
} from 'recharts';
import { motion } from 'framer-motion';
import { BrainCircuit, TrendingUp, Users, Globe, Building2, UserCheck, Star, MapPin } from 'lucide-react';
import { 
  delayPredictionData, 
  delayFactors, 
  passengerGrowthData,
  popularRoutes 
} from '../data/mockData';

const CardHeader = ({ icon: Icon, title, subtitle, color = "text-tunisair-red" }) => (
  <div className="flex items-center justify-between mb-4">
    <div className="flex items-center gap-3">
      <div className={`p-2 rounded-lg bg-white/5 border border-white/10 ${color}`}>
        <Icon size={16} />
      </div>
      <div>
        <h4 className="text-[11px] font-bold text-white tracking-widest uppercase">{title}</h4>
        {subtitle && <p className="text-[9px] text-gray-500 font-medium">{subtitle}</p>}
      </div>
    </div>
  </div>
);

const AnalyticsGrid = () => {
  return (
    <div className="grid grid-cols-4 gap-4 p-6 pt-0">
      {/* AI Delay Prediction */}
      <motion.div whileHover={{ scale: 1.01 }} className="glass-panel p-5 h-64 flex flex-col">
        <CardHeader 
          icon={BrainCircuit} 
          title="AI DELAY PREDICTION" 
          subtitle="Risk of Delay (Next 24h)" 
        />
        <div className="flex-1">
          <div className="mb-4">
            <h3 className="text-3xl font-bold text-white tracking-tighter">18%</h3>
            <p className="text-[10px] text-green-500 font-bold uppercase">Low Risk</p>
          </div>
          <ResponsiveContainer width="100%" height="60%">
            <AreaChart data={delayPredictionData}>
              <defs>
                <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EC1C2C" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#EC1C2C" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="risk" stroke="#EC1C2C" fillOpacity={1} fill="url(#colorRisk)" />
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '10px' }}
                itemStyle={{ color: '#fff' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Delay Factors */}
      <motion.div whileHover={{ scale: 1.01 }} className="glass-panel p-5 h-64 flex flex-col">
        <CardHeader 
          icon={TrendingUp} 
          title="TOP DELAY FACTORS" 
        />
        <div className="flex-1 flex flex-col justify-center gap-4">
          {delayFactors.map((factor) => (
            <div key={factor.name}>
              <div className="flex justify-between text-[10px] font-bold text-gray-400 mb-1 uppercase tracking-tight">
                <span>{factor.name}</span>
                <span className="text-white">{factor.value}%</span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${factor.value}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-full bg-tunisair-red shadow-glow-red" 
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Revenue Heatmap Placeholder */}
      <motion.div whileHover={{ scale: 1.01 }} className="glass-panel p-5 h-64 flex flex-col overflow-hidden relative">
        <CardHeader 
          icon={Globe} 
          title="REVENUE & BOOKING HEATMAP" 
          color="text-tunisair-gold"
        />
        <div className="flex-1 flex items-center justify-center relative">
           <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-contain bg-center bg-no-repeat opacity-10 invert" />
           <div className="relative w-full h-full">
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3 + i, repeat: Infinity }}
                  className="absolute w-4 h-4 rounded-full bg-tunisair-red/40 blur-md"
                  style={{ 
                    top: `${Math.random() * 80}%`, 
                    left: `${Math.random() * 80}%` 
                  }}
                />
              ))}
           </div>
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-[8px] text-gray-500 font-bold tracking-widest uppercase">
          <span>Low</span>
          <div className="flex-1 mx-4 h-1 bg-gradient-to-r from-transparent via-tunisair-red to-tunisair-gold" />
          <span>High</span>
        </div>
      </motion.div>

      {/* Passenger Analytics */}
      <motion.div whileHover={{ scale: 1.01 }} className="glass-panel p-5 h-64 flex flex-col">
        <CardHeader 
          icon={Users} 
          title="PASSENGER ANALYTICS" 
          subtitle="Load Factor"
        />
        <div className="flex-1">
          <div className="mb-4">
            <h3 className="text-3xl font-bold text-white tracking-tighter">78.3%</h3>
            <p className="text-[10px] text-green-500 font-bold uppercase">+6.2% vs yesterday</p>
          </div>
          <ResponsiveContainer width="100%" height="50%">
            <BarChart data={passengerGrowthData}>
              <Bar dataKey="value" fill="#EC1C2C" radius={[2, 2, 0, 0]}>
                {passengerGrowthData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 4 ? '#C5A059' : '#EC1C2C'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Row 2 */}
      {/* Airport Operations */}
      <motion.div whileHover={{ scale: 1.01 }} className="glass-panel p-5 h-64 flex flex-col">
        <CardHeader 
          icon={Building2} 
          title="AIRPORT OPERATIONS" 
          subtitle="Tunis Carthage (TUN)"
        />
        <div className="flex-1 flex flex-col justify-between py-2">
          <div className="grid grid-cols-2 gap-4">
             <div>
                <p className="text-[10px] text-gray-500 font-bold uppercase mb-1">Departures</p>
                <p className="text-2xl font-bold text-white">42</p>
                <div className="flex items-center gap-2 mt-1">
                   <span className="text-[9px] text-green-500 font-bold">On Time: 33</span>
                   <span className="text-[9px] text-tunisair-red font-bold">Delayed: 9</span>
                </div>
             </div>
             <div>
                <p className="text-[10px] text-gray-500 font-bold uppercase mb-1">Arrivals</p>
                <p className="text-2xl font-bold text-white">41</p>
                <div className="flex items-center gap-2 mt-1">
                   <span className="text-[9px] text-green-500 font-bold">On Time: 31</span>
                   <span className="text-[9px] text-tunisair-red font-bold">Delayed: 10</span>
                </div>
             </div>
          </div>
          <div className="mt-4 rounded-xl overflow-hidden border border-white/10 h-16 bg-black/40 flex items-center justify-center">
             <Building2 size={32} className="text-white/10" />
             <span className="text-[10px] text-gray-600 font-bold absolute uppercase">Terminal Visual Live</span>
          </div>
        </div>
      </motion.div>

      {/* Crew Scheduling */}
      <motion.div whileHover={{ scale: 1.01 }} className="glass-panel p-5 h-64 flex flex-col">
        <CardHeader 
          icon={UserCheck} 
          title="CREW SCHEDULING" 
        />
        <div className="flex-1 flex flex-col justify-center">
           <div className="flex items-center gap-6 mb-6">
              <div className="relative w-16 h-16">
                 <svg className="w-full h-full -rotate-90">
                    <circle cx="32" cy="32" r="28" stroke="rgba(255,255,255,0.05)" strokeWidth="4" fill="transparent" />
                    <circle cx="32" cy="32" r="28" stroke="#EC1C2C" strokeWidth="4" fill="transparent" strokeDasharray="175.8" strokeDashoffset="14" strokeLinecap="round" />
                 </svg>
                 <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xs font-bold text-white">92%</span>
                 </div>
              </div>
              <div>
                 <p className="text-[10px] text-gray-400 font-bold uppercase">Today's Coverage</p>
                 <p className="text-sm font-bold text-green-500 uppercase">All Shifts Covered</p>
              </div>
           </div>
           <div className="flex -space-x-3">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-white/5 border-2 border-tunisair-dark flex items-center justify-center overflow-hidden">
                   <UserCheck size={14} className="text-gray-400" />
                </div>
              ))}
              <div className="w-8 h-8 rounded-full bg-tunisair-red flex items-center justify-center border-2 border-tunisair-dark">
                 <span className="text-[10px] font-bold text-white">+28</span>
              </div>
           </div>
        </div>
      </motion.div>

      {/* Popular Routes */}
      <motion.div whileHover={{ scale: 1.01 }} className="glass-panel p-5 h-64 flex flex-col">
        <CardHeader 
          icon={MapPin} 
          title="POPULAR ROUTES (TODAY)" 
          color="text-blue-400"
        />
        <div className="flex-1 overflow-y-auto custom-scrollbar pr-2">
           {popularRoutes.map((route, i) => (
             <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                <div className="flex items-center gap-2">
                   <span className="text-[10px] font-bold text-white">{route.from}</span>
                   <div className="w-4 h-px bg-white/20" />
                   <span className="text-[10px] font-bold text-white">{route.to}</span>
                </div>
                <div className="text-right">
                   <p className="text-[10px] font-bold text-white">{route.passengers}</p>
                   <p className="text-[8px] text-green-500 font-bold">{route.growth}</p>
                </div>
             </div>
           ))}
        </div>
      </motion.div>

      {/* VIP Lounge Analytics */}
      <motion.div whileHover={{ scale: 1.01 }} className="glass-panel p-5 h-64 flex flex-col">
        <CardHeader 
          icon={Star} 
          title="VIP LOUNGE ANALYTICS" 
          color="text-tunisair-gold"
        />
        <div className="flex-1">
           <p className="text-[10px] text-gray-500 font-bold uppercase mb-1">Total Guests Today</p>
           <div className="flex items-baseline gap-2 mb-4">
              <h3 className="text-3xl font-bold text-white tracking-tighter">312</h3>
              <span className="text-[10px] text-tunisair-gold font-bold">+15% vs yesterday</span>
           </div>
           <div className="grid grid-cols-3 gap-2">
              <div className="glass-card p-2 text-center">
                 <p className="text-[8px] text-gray-500 font-bold uppercase mb-1">Capacity</p>
                 <p className="text-xs font-bold text-white">450</p>
              </div>
              <div className="glass-card p-2 text-center">
                 <p className="text-[8px] text-gray-500 font-bold uppercase mb-1">Utilization</p>
                 <p className="text-xs font-bold text-white">69%</p>
              </div>
              <div className="glass-card p-2 text-center">
                 <p className="text-[8px] text-gray-500 font-bold uppercase mb-1">Satisfaction</p>
                 <p className="text-xs font-bold text-tunisair-gold">4.8/5</p>
              </div>
           </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AnalyticsGrid;
