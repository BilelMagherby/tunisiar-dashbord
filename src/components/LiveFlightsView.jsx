import React, { useState } from 'react';
import ViewWrapper from './ui/ViewWrapper';
import { Plane, ArrowRight, Clock, MapPin, X, Activity, Info, Map } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const flights = [
  { id: 'TU720', route: 'TUN - ORY', status: 'En Route', time: '10:45', delay: null, progress: 65, altitude: '36,000 ft', speed: '450 kts', aircraft: 'Airbus A320neo', captain: 'Capt. Youssef K.', gate: 'T1-A1', runway: '28L' },
  { id: 'TU901', route: 'TUN - MRS', status: 'Boarding', time: '11:15', delay: null, progress: 0, altitude: '-', speed: '-', aircraft: 'Boeing 737-800', captain: 'Capt. Leila M.', gate: 'T1-A4', runway: '01R' },
  { id: 'TU344', route: 'LHR - TUN', status: 'Delayed', time: '12:00', delay: '+45m', progress: 0, altitude: '-', speed: '-', aircraft: 'Airbus A330-200', captain: 'Capt. Sami T.', gate: 'T1-A3', runway: '28R' },
  { id: 'TU211', route: 'MXP - TUN', status: 'Approaching', time: '10:30', delay: null, progress: 92, altitude: '12,000 ft', speed: '280 kts', aircraft: 'Airbus A320-200', captain: 'FO. Amira B.', gate: 'T2-B1', runway: '19L' },
  { id: 'TU800', route: 'TUN - FCO', status: 'En Route', time: '10:50', delay: null, progress: 40, altitude: '32,000 ft', speed: '420 kts', aircraft: 'Airbus A320neo', captain: 'Capt. Hassen R.', gate: 'T2-B3', runway: '28L' },
  { id: 'TU455', route: 'FRA - TUN', status: 'Scheduled', time: '14:30', delay: null, progress: 0, altitude: '-', speed: '-', aircraft: 'Boeing 737-700', captain: 'Capt. Nabil C.', gate: 'T1-B2', runway: '01L' },
];

const StatusBadge = ({ status }) => {
  const colors = {
    'En Route': 'bg-blue-500/20 text-blue-500 border-blue-500/50',
    'Boarding': 'bg-tunisair-gold/20 text-tunisair-gold border-tunisair-gold/50',
    'Delayed': 'bg-tunisair-red/20 text-tunisair-red border-tunisair-red/50 shadow-glow-red',
    'Approaching': 'bg-green-500/20 text-green-500 border-green-500/50',
    'Scheduled': 'bg-white/10 text-gray-400 border-white/20',
  };
  return (
    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase border ${colors[status]}`}>
      {status}
    </span>
  );
};

const FlightModal = ({ flight, onClose }) => {
  if (!flight) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="glass-panel w-full max-w-3xl overflow-hidden border-tunisair-red/30 shadow-glow-red relative flex flex-col"
      >
         {/* Header */}
         <div className="p-6 border-b border-white/10 flex justify-between items-center bg-gradient-to-r from-tunisair-red/10 to-transparent relative overflow-hidden">
            <div className="absolute right-0 top-0 w-64 h-64 bg-tunisair-red/10 blur-[60px] rounded-full pointer-events-none" />
            <div className="flex items-center gap-4 z-10">
               <div className="w-12 h-12 rounded-xl bg-tunisair-red flex items-center justify-center shadow-glow-red">
                  <Plane className="text-white" size={24} />
               </div>
               <div>
                  <h2 className="text-3xl font-black text-white tracking-tighter">{flight.id}</h2>
                  <p className="text-[10px] font-bold text-tunisair-gold uppercase tracking-widest">Tunisair Flight Dossier</p>
               </div>
            </div>
            <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors z-10">
               <X size={16} className="text-white" />
            </button>
         </div>

         {/* Body */}
         <div className="p-8 grid grid-cols-2 gap-8 relative z-10">
            {/* Left Col */}
            <div className="space-y-8">
               <div>
                  <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3 flex items-center gap-2"><Map size={14}/> Routing Information</h4>
                  <div className="glass-card p-4 flex items-center justify-between">
                     <div className="text-center">
                        <p className="text-2xl font-black text-white">{flight.route.split(' - ')[0]}</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase">Origin</p>
                     </div>
                     <div className="flex-1 flex flex-col items-center px-4">
                        <Plane size={16} className="text-tunisair-red mb-1" />
                        <div className="w-full h-px bg-gradient-to-r from-transparent via-tunisair-red/50 to-transparent border-dashed" />
                        <p className="text-[9px] text-gray-500 font-bold uppercase mt-1">Direct</p>
                     </div>
                     <div className="text-center">
                        <p className="text-2xl font-black text-white">{flight.route.split(' - ')[1]}</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase">Destination</p>
                     </div>
                  </div>
               </div>

               <div>
                  <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3 flex items-center gap-2"><Clock size={14}/> Schedule & Status</h4>
                  <div className="grid grid-cols-2 gap-4">
                     <div className="glass-card p-4">
                        <p className="text-[9px] text-gray-500 font-bold uppercase mb-1">Scheduled Time</p>
                        <p className="text-xl font-bold text-white">{flight.time}</p>
                     </div>
                     <div className="glass-card p-4">
                        <p className="text-[9px] text-gray-500 font-bold uppercase mb-1">Current Status</p>
                        <StatusBadge status={flight.status} />
                        {flight.delay && <p className="text-[10px] text-tunisair-red font-bold mt-2">{flight.delay} delay</p>}
                     </div>
                  </div>
               </div>
            </div>

            {/* Right Col */}
            <div className="space-y-8">
               <div>
                  <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3 flex items-center gap-2"><Info size={14}/> Aircraft Details</h4>
                  <div className="glass-card p-4 space-y-3">
                     <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-400 font-bold">Equipment</span>
                        <span className="text-xs text-white font-bold">{flight.aircraft}</span>
                     </div>
                     <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-400 font-bold">Captain</span>
                        <span className="text-xs text-white font-bold">{flight.captain}</span>
                     </div>
                     <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-400 font-bold">Gate / Runway</span>
                        <span className="text-xs text-white font-bold">{flight.gate} / {flight.runway}</span>
                     </div>
                  </div>
               </div>

               <div>
                  <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3 flex items-center gap-2"><Activity size={14}/> Live Telemetry</h4>
                  <div className="glass-card p-4 bg-black/40 border-tunisair-gold/20">
                     <div className="flex justify-between mb-2">
                        <span className="text-[10px] text-tunisair-gold font-bold uppercase tracking-widest">Flight Progress</span>
                        <span className="text-[10px] text-white font-bold">{flight.progress}%</span>
                     </div>
                     <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden mb-4">
                        <div className="h-full bg-tunisair-gold shadow-glow-gold rounded-full" style={{ width: `${flight.progress}%` }} />
                     </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div>
                           <p className="text-[9px] text-gray-500 font-bold uppercase mb-1">Altitude</p>
                           <p className="text-lg font-mono text-white">{flight.altitude}</p>
                        </div>
                        <div>
                           <p className="text-[9px] text-gray-500 font-bold uppercase mb-1">Speed</p>
                           <p className="text-lg font-mono text-white">{flight.speed}</p>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </motion.div>
    </motion.div>
  );
};

const LiveFlightsView = () => {
  const [selectedFlight, setSelectedFlight] = useState(null);

  return (
    <ViewWrapper title="Live Flights Registry">
      <div className="glass-panel p-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                <th className="pb-4 pl-4">Flight</th>
                <th className="pb-4">Route</th>
                <th className="pb-4">Status</th>
                <th className="pb-4">Time</th>
                <th className="pb-4">Altitude / Speed</th>
                <th className="pb-4 w-1/4">Progress</th>
              </tr>
            </thead>
            <tbody>
              {flights.map((flight, i) => (
                <tr 
                  key={i} 
                  onClick={() => setSelectedFlight(flight)}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors group cursor-pointer"
                >
                  <td className="py-4 pl-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-tunisair-red/10 border border-tunisair-red/30 flex items-center justify-center group-hover:bg-tunisair-red transition-colors">
                        <Plane size={14} className="text-tunisair-red group-hover:text-white" />
                      </div>
                      <span className="font-bold text-white tracking-wider">{flight.id}</span>
                    </div>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center gap-2 text-sm text-gray-300 font-medium">
                      <MapPin size={12} className="text-tunisair-gold" />
                      {flight.route.split(' - ')[0]}
                      <ArrowRight size={12} className="text-gray-500 mx-1" />
                      {flight.route.split(' - ')[1]}
                    </div>
                  </td>
                  <td className="py-4">
                    <StatusBadge status={flight.status} />
                  </td>
                  <td className="py-4">
                    <div className="flex flex-col">
                      <span className="text-white font-bold flex items-center gap-2">
                        <Clock size={12} className="text-gray-500" />
                        {flight.time}
                      </span>
                      {flight.delay && <span className="text-[10px] text-tunisair-red font-bold">{flight.delay}</span>}
                    </div>
                  </td>
                  <td className="py-4">
                    <div className="flex flex-col">
                      <span className="text-[11px] text-white font-mono">{flight.altitude}</span>
                      <span className="text-[9px] text-gray-500 font-mono">{flight.speed}</span>
                    </div>
                  </td>
                  <td className="py-4 pr-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-tunisair-red shadow-glow-red rounded-full" 
                          style={{ width: `${flight.progress}%` }} 
                        />
                      </div>
                      <span className="text-[10px] text-gray-400 font-bold w-8 text-right">{flight.progress}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {selectedFlight && (
          <FlightModal flight={selectedFlight} onClose={() => setSelectedFlight(null)} />
        )}
      </AnimatePresence>
    </ViewWrapper>
  );
};

export default LiveFlightsView;
