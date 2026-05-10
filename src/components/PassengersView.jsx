import React from 'react';
import ViewWrapper from './ui/ViewWrapper';
import { Users, UserCheck, UserX, Globe } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { motion } from 'framer-motion';

const demographicsData = [
  { name: 'Business', value: 4500 },
  { name: 'Economy', value: 12000 },
  { name: 'First Class', value: 850 },
  { name: 'Group', value: 3200 },
];

const PassengersView = () => {
  return (
    <ViewWrapper title="Passenger Analytics">
      <div className="grid grid-cols-12 gap-6 h-[600px]">
        {/* Left Column: Quick Stats & Demographics */}
        <div className="col-span-4 flex flex-col gap-6">
          <div className="glass-panel p-6">
             <div className="flex items-center gap-4 mb-4">
               <div className="p-3 bg-tunisair-red/10 rounded-xl border border-tunisair-red/30">
                 <Users className="text-tunisair-red" size={24} />
               </div>
               <div>
                 <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Total Passengers (24h)</p>
                 <h3 className="text-3xl font-black text-white">20,550</h3>
               </div>
             </div>
             <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden mt-4">
                <div className="h-full bg-tunisair-red shadow-glow-red w-[82%]" />
             </div>
             <div className="flex justify-between mt-2">
                <span className="text-[10px] text-gray-400 font-bold">82% Load Factor</span>
                <span className="text-[10px] text-green-500 font-bold">+5.4%</span>
             </div>
          </div>

          <div className="glass-panel p-6 flex-1 flex flex-col">
            <h3 className="text-sm font-bold text-white tracking-widest uppercase mb-6">Class Breakdown</h3>
            <div className="flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={demographicsData} layout="vertical" margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 10, fontWeight: 'bold' }} />
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '10px' }} itemStyle={{ color: '#fff' }} />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={16}>
                    {demographicsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 2 ? '#C5A059' : '#EC1C2C'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Column: Live Check-in Map & Flow */}
        <div className="col-span-8 flex flex-col gap-6">
          <div className="glass-panel p-6 flex-1 relative overflow-hidden flex flex-col">
             <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
                <Globe size={200} />
             </div>
             <h3 className="text-sm font-bold text-white tracking-widest uppercase mb-6">Global Check-in Flow</h3>
             <div className="flex-1 flex items-center justify-center">
                <div className="grid grid-cols-3 gap-8 w-full max-w-2xl relative">
                   {/* Decorative connecting lines */}
                   <div className="absolute top-1/2 left-[16.66%] right-[16.66%] h-px bg-white/10 -translate-y-1/2" />
                   
                   <div className="glass-card p-6 flex flex-col items-center justify-center text-center z-10">
                      <div className="w-12 h-12 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center mb-4">
                         <Globe className="text-blue-500" size={20} />
                      </div>
                      <h4 className="text-2xl font-black text-white">12,400</h4>
                      <p className="text-[10px] font-bold text-gray-500 uppercase">Online Check-in</p>
                   </div>

                   <div className="glass-card p-6 flex flex-col items-center justify-center text-center z-10 border-tunisair-red/30 shadow-glow-red">
                      <div className="w-12 h-12 rounded-full bg-tunisair-red/10 border border-tunisair-red/30 flex items-center justify-center mb-4">
                         <UserCheck className="text-tunisair-red animate-pulse" size={20} />
                      </div>
                      <h4 className="text-2xl font-black text-white">4,850</h4>
                      <p className="text-[10px] font-bold text-gray-500 uppercase">Airport Desk</p>
                   </div>

                   <div className="glass-card p-6 flex flex-col items-center justify-center text-center z-10">
                      <div className="w-12 h-12 rounded-full bg-tunisair-gold/10 border border-tunisair-gold/30 flex items-center justify-center mb-4">
                         <UserX className="text-tunisair-gold" size={20} />
                      </div>
                      <h4 className="text-2xl font-black text-white">3,300</h4>
                      <p className="text-[10px] font-bold text-gray-500 uppercase">Pending</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </ViewWrapper>
  );
};

export default PassengersView;
