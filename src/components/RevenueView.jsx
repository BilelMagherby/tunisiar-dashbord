import React from 'react';
import ViewWrapper from './ui/ViewWrapper';
import { CircleDollarSign, TrendingUp, CreditCard, Wallet } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const revenueData = [
  { month: 'Jan', revenue: 4200000 },
  { month: 'Feb', revenue: 3800000 },
  { month: 'Mar', revenue: 5100000 },
  { month: 'Apr', revenue: 4900000 },
  { month: 'May', revenue: 6200000 },
  { month: 'Jun', revenue: 7500000 },
];

const StatCard = ({ title, value, subtitle, icon: Icon, color = "text-tunisair-red" }) => (
  <div className="glass-card p-6 flex flex-col justify-between">
     <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl bg-white/5 border border-white/10 ${color}`}>
           <Icon size={20} />
        </div>
        <span className="text-[10px] font-bold text-green-500 bg-green-500/10 px-2 py-1 rounded-full">+12.4%</span>
     </div>
     <div>
        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{title}</p>
        <h4 className="text-3xl font-black text-white tracking-tighter">{value}</h4>
        <p className="text-[10px] font-bold text-gray-400 mt-1">{subtitle}</p>
     </div>
  </div>
);

const RevenueView = () => {
  return (
    <ViewWrapper title="Financial Operations">
      <div className="grid grid-cols-12 gap-6 h-[600px]">
         <div className="col-span-12 grid grid-cols-4 gap-6 h-40">
            <StatCard title="Total Revenue (YTD)" value="$31.7M" subtitle="Ahead of projection by $2.1M" icon={CircleDollarSign} />
            <StatCard title="Ancillary Revenue" value="$4.2M" subtitle="Baggage, Upgrades, Meals" icon={Wallet} color="text-tunisair-gold" />
            <StatCard title="Average Ticket Value" value="$485" subtitle="Across all classes" icon={CreditCard} color="text-blue-500" />
            <StatCard title="Operating Margin" value="14.2%" subtitle="Industry average: 9.8%" icon={TrendingUp} color="text-green-500" />
         </div>

         <div className="col-span-12 glass-panel p-6 h-[calc(600px-160px-24px)] flex flex-col">
            <div className="flex justify-between items-center mb-6">
               <h3 className="text-sm font-bold text-white tracking-widest uppercase">Revenue Trajectory</h3>
               <div className="flex gap-2">
                  <button className="px-3 py-1 glass-card text-[10px] font-bold uppercase text-white">YTD</button>
                  <button className="px-3 py-1 glass-card text-[10px] font-bold uppercase text-tunisair-red border-tunisair-red/50 shadow-glow-red">6 Months</button>
               </div>
            </div>
            <div className="flex-1 w-full">
               <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={revenueData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                   <defs>
                     <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor="#C5A059" stopOpacity={0.8}/>
                       <stop offset="95%" stopColor="#C5A059" stopOpacity={0}/>
                     </linearGradient>
                   </defs>
                   <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                   <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 10, fontWeight: 'bold' }} dy={10} />
                   <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 10, fontWeight: 'bold' }} tickFormatter={(value) => `$${value / 1000000}M`} />
                   <Tooltip 
                     contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '10px' }} 
                     itemStyle={{ color: '#fff' }}
                     formatter={(value) => [`$${(value / 1000000).toFixed(1)}M`, 'Revenue']}
                   />
                   <Area type="monotone" dataKey="revenue" stroke="#C5A059" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                 </AreaChart>
               </ResponsiveContainer>
            </div>
         </div>
      </div>
    </ViewWrapper>
  );
};

export default RevenueView;
