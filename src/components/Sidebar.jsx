import React from 'react';
import { 
  LayoutDashboard, Plane, Map as MapIcon, Activity, BrainCircuit, Building2, 
  Users, CircleDollarSign, Calendar, CloudSun, Beer, AlertTriangle, 
  FileBarChart, Settings 
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'framer-motion';

export const menuItems = [
  { id: 'command-center', icon: LayoutDashboard, label: 'Command Center' },
  { id: 'live-flights', icon: Plane, label: 'Live Flights' },
  { id: 'flight-radar', icon: MapIcon, label: 'Flight Radar' },
  { id: 'fleet-health', icon: Activity, label: 'Fleet Health' },
  { id: 'ai-analytics', icon: BrainCircuit, label: 'AI Analytics' },
  { id: 'airport-ops', icon: Building2, label: 'Airport Ops' },
  { id: 'passengers', icon: Users, label: 'Passengers' },
  { id: 'revenue', icon: CircleDollarSign, label: 'Revenue' },
  { id: 'crew-schedule', icon: Calendar, label: 'Crew & Schedule' },
  { id: 'weather-routes', icon: CloudSun, label: 'Weather & Routes' },
  { id: 'vip-lounge', icon: Beer, label: 'VIP Lounge' },
  { id: 'emergency-mode', icon: AlertTriangle, label: 'Emergency Mode', color: 'text-tunisair-red' },
  { id: 'reports', icon: FileBarChart, label: 'Reports' },
  { id: 'settings', icon: Settings, label: 'Settings' },
];

const Sidebar = ({ activeTab, setActiveTab }) => {
  return (
    <div className="w-64 h-screen glass-panel rounded-none border-y-0 border-l-0 flex flex-col z-50">
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-tunisair-red rounded-lg flex items-center justify-center shadow-glow-red">
            <Plane className="text-white fill-white" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tighter text-white">TUNISAIR</h1>
            <p className="text-[10px] text-tunisair-gold tracking-[0.2em] font-semibold uppercase">Operations</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 py-2 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <motion.button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              whileHover={{ x: 5 }}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 mb-1 group",
                isActive 
                  ? "bg-tunisair-red/10 text-white border border-tunisair-red/20 shadow-glow-red" 
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon size={20} className={cn(
                "transition-colors",
                isActive ? "text-tunisair-red" : "group-hover:text-tunisair-red",
                item.color
              )} />
              <span className="text-sm font-medium">{item.label}</span>
              {isActive && (
                <motion.div 
                  layoutId="activeIndicator"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-tunisair-red shadow-[0_0_8px_#EC1C2C]" 
                />
              )}
            </motion.button>
          );
        })}
      </nav>

      <div className="p-6 border-t border-white/5">
        <div className="glass-card p-4 bg-gradient-to-br from-tunisair-red/10 to-transparent">
          <p className="text-[10px] text-tunisair-gold font-bold tracking-widest mb-2">SYSTEM STATUS</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs text-white font-medium">All Systems Nominal</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
