import React from 'react';
import ViewWrapper from './ui/ViewWrapper';
import { Building2, PlaneTakeoff, PlaneLanding, Settings2 } from 'lucide-react';
import { motion } from 'framer-motion';

const TerminalGate = ({ id, status, flight, destination }) => {
  const getStatusColor = () => {
    switch(status) {
      case 'Boarding': return 'text-tunisair-gold border-tunisair-gold shadow-glow-gold';
      case 'Departed': return 'text-green-500 border-green-500';
      case 'Delayed': return 'text-tunisair-red border-tunisair-red shadow-glow-red';
      default: return 'text-gray-400 border-gray-600';
    }
  };

  return (
    <div className="glass-card p-4 flex flex-col justify-between h-32 relative overflow-hidden group">
      <div className={`absolute top-0 right-0 w-16 h-16 blur-2xl -mr-8 -mt-8 rounded-full ${status === 'Boarding' ? 'bg-tunisair-gold/20' : status === 'Delayed' ? 'bg-tunisair-red/20' : 'bg-transparent'}`} />
      
      <div className="flex justify-between items-start z-10">
        <div>
          <h4 className="text-2xl font-black text-white">{id}</h4>
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Gate</p>
        </div>
        <div className={`px-2 py-1 rounded border text-[9px] font-bold uppercase tracking-wider ${getStatusColor()}`}>
          {status}
        </div>
      </div>
      
      {flight ? (
        <div className="z-10 mt-auto">
          <p className="text-sm font-bold text-white flex items-center gap-2">
            <PlaneTakeoff size={14} className="text-gray-400" />
            {flight}
          </p>
          <p className="text-[10px] text-tunisair-gold font-bold uppercase tracking-wider">{destination}</p>
        </div>
      ) : (
        <div className="z-10 mt-auto">
          <p className="text-[10px] text-gray-500 font-bold uppercase">Standby / Empty</p>
        </div>
      )}
    </div>
  );
};

const AirportOpsView = () => {
  const gates = [
    { id: 'T1-A1', status: 'Boarding', flight: 'TU720', destination: 'Paris (ORY)' },
    { id: 'T1-A2', status: 'Available', flight: null, destination: null },
    { id: 'T1-A3', status: 'Delayed', flight: 'TU344', destination: 'London (LHR)' },
    { id: 'T1-A4', status: 'Departed', flight: 'TU901', destination: 'Marseille (MRS)' },
    { id: 'T2-B1', status: 'Boarding', flight: 'TU211', destination: 'Milan (MXP)' },
    { id: 'T2-B2', status: 'Available', flight: null, destination: null },
    { id: 'T2-B3', status: 'Boarding', flight: 'TU800', destination: 'Rome (FCO)' },
    { id: 'T2-B4', status: 'Available', flight: null, destination: null },
  ];

  return (
    <ViewWrapper title="Airport Operations">
      <div className="grid grid-cols-12 gap-6">
        
        {/* Main Terminal Overview */}
        <div className="col-span-8 glass-panel p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-bold text-white tracking-widest uppercase flex items-center gap-2">
              <Building2 size={16} className="text-tunisair-red" />
              Tunis Carthage Terminal Overview
            </h3>
            <button className="glass-card p-2 hover:bg-white/10 transition-colors">
              <Settings2 size={14} className="text-gray-400" />
            </button>
          </div>

          <div className="grid grid-cols-4 gap-4">
            {gates.map(gate => (
              <TerminalGate key={gate.id} {...gate} />
            ))}
          </div>
        </div>

        {/* Quick Stats Sidebar */}
        <div className="col-span-4 flex flex-col gap-6">
          <div className="glass-panel p-6 flex-1 flex flex-col">
            <h3 className="text-[10px] font-bold text-gray-400 tracking-widest uppercase mb-6">Baggage Handling</h3>
            
            <div className="space-y-6 flex-1">
              <div>
                <div className="flex justify-between text-[10px] font-bold text-white mb-2 uppercase">
                  <span>Belt 1 (Arrivals)</span>
                  <span className="text-green-500">Active</span>
                </div>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                   <motion.div animate={{ x: ['-100%', '100%'] }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }} className="h-full w-1/2 bg-gradient-to-r from-transparent via-tunisair-gold to-transparent" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[10px] font-bold text-white mb-2 uppercase">
                  <span>Belt 2 (Arrivals)</span>
                  <span className="text-green-500">Active</span>
                </div>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                   <motion.div animate={{ x: ['-100%', '100%'] }} transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }} className="h-full w-1/2 bg-gradient-to-r from-transparent via-tunisair-gold to-transparent" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[10px] font-bold text-white mb-2 uppercase">
                  <span>Belt 3 (Maintenance)</span>
                  <span className="text-tunisair-red">Offline</span>
                </div>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden border border-tunisair-red/30">
                   <div className="h-full w-full bg-tunisair-red/10" />
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 bg-gradient-to-br from-tunisair-red/10 to-transparent border-tunisair-red/20 shadow-glow-red flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold text-tunisair-red tracking-widest uppercase mb-1">Security Queue Wait Time</p>
              <p className="text-3xl font-black text-white">12 <span className="text-sm font-bold text-gray-500 uppercase">min</span></p>
            </div>
            <div className="w-12 h-12 rounded-full border-4 border-tunisair-red border-t-transparent animate-spin" />
          </div>
        </div>

      </div>
    </ViewWrapper>
  );
};

export default AirportOpsView;
