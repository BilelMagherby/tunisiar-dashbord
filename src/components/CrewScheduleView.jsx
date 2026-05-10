import React from 'react';
import ViewWrapper from './ui/ViewWrapper';
import { Calendar as CalendarIcon, UserCheck, Plane, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const crewMembers = [
  { id: 'C-821', name: 'Capt. Youssef K.', role: 'Pilot in Command', status: 'On Duty', flight: 'TU720', nextRest: 'In 4h 30m' },
  { id: 'C-442', name: 'FO. Amira B.', role: 'First Officer', status: 'Standby', flight: null, nextRest: '-' },
  { id: 'C-109', name: 'CC. Sami T.', role: 'Cabin Chief', status: 'Rest Period', flight: null, nextRest: 'Ends in 2h 15m' },
  { id: 'C-881', name: 'Capt. Leila M.', role: 'Pilot in Command', status: 'On Duty', flight: 'TU901', nextRest: 'In 1h 20m' },
  { id: 'C-223', name: 'FA. Karim S.', role: 'Flight Attendant', status: 'Briefing', flight: 'TU344', nextRest: 'In 8h 00m' },
];

const CrewCard = ({ member, index }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'On Duty': return 'bg-green-500/20 text-green-500 border-green-500/50';
      case 'Standby': return 'bg-tunisair-gold/20 text-tunisair-gold border-tunisair-gold/50';
      case 'Rest Period': return 'bg-white/10 text-gray-400 border-white/20';
      case 'Briefing': return 'bg-blue-500/20 text-blue-500 border-blue-500/50';
      default: return 'bg-white/10 text-white';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="glass-card p-4 flex flex-col justify-between group"
    >
       <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
                <UserCheck size={20} className="text-gray-400" />
             </div>
             <div>
                <h4 className="text-sm font-black text-white">{member.name}</h4>
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{member.role}</p>
             </div>
          </div>
          <span className={`px-2 py-1 rounded text-[9px] font-bold uppercase ${getStatusColor(member.status)}`}>
             {member.status}
          </span>
       </div>

       <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-white/5">
          <div>
             <p className="text-[9px] font-bold text-gray-500 uppercase flex items-center gap-1"><Plane size={10} /> Assignment</p>
             <p className="text-xs font-bold text-white">{member.flight || 'None'}</p>
          </div>
          <div>
             <p className="text-[9px] font-bold text-gray-500 uppercase flex items-center gap-1"><Clock size={10} /> Status Detail</p>
             <p className="text-xs font-bold text-white">{member.nextRest}</p>
          </div>
       </div>
    </motion.div>
  );
};

const CrewScheduleView = () => {
  return (
    <ViewWrapper title="Crew Roster & Scheduling">
      <div className="grid grid-cols-12 gap-6 h-[600px]">
        
        {/* Main Roster List */}
        <div className="col-span-8 glass-panel p-6 flex flex-col">
           <div className="flex justify-between items-center mb-6">
              <h3 className="text-sm font-bold text-white tracking-widest uppercase flex items-center gap-2">
                <CalendarIcon size={16} className="text-tunisair-red" />
                Active Roster (Tunis Base)
              </h3>
              <input 
                type="text" 
                placeholder="Search Crew ID or Name..." 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-xs font-medium text-white focus:outline-none focus:border-tunisair-red/50 transition-colors"
              />
           </div>
           
           <div className="flex-1 grid grid-cols-2 gap-4 overflow-y-auto custom-scrollbar pr-2">
              {crewMembers.map((member, index) => (
                 <CrewCard key={member.id} member={member} index={index} />
              ))}
              {/* Duplicate for visual fullness */}
              {crewMembers.map((member, index) => (
                 <CrewCard key={`${member.id}-2`} member={member} index={index + 5} />
              ))}
           </div>
        </div>

        {/* Status Summary */}
        <div className="col-span-4 flex flex-col gap-6">
           <div className="glass-panel p-6">
              <h3 className="text-[10px] font-bold text-gray-400 tracking-widest uppercase mb-6">Readiness Overview</h3>
              <div className="relative w-full aspect-square flex items-center justify-center mb-4">
                 <svg className="w-48 h-48 -rotate-90">
                    <circle cx="96" cy="96" r="80" stroke="rgba(255,255,255,0.05)" strokeWidth="12" fill="transparent" />
                    {/* Rest */}
                    <circle cx="96" cy="96" r="80" stroke="rgba(255,255,255,0.2)" strokeWidth="12" fill="transparent" strokeDasharray="502" strokeDashoffset="400" />
                    {/* Standby */}
                    <circle cx="96" cy="96" r="80" stroke="#C5A059" strokeWidth="12" fill="transparent" strokeDasharray="502" strokeDashoffset="300" />
                    {/* On Duty */}
                    <circle cx="96" cy="96" r="80" stroke="#22c55e" strokeWidth="12" fill="transparent" strokeDasharray="502" strokeDashoffset="150" />
                 </svg>
                 <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <h4 className="text-3xl font-black text-white">94%</h4>
                    <p className="text-[10px] font-bold text-gray-500 uppercase">Coverage</p>
                 </div>
              </div>
              <ul className="space-y-3">
                 <li className="flex justify-between items-center text-[10px] font-bold uppercase"><span className="flex items-center gap-2"><span className="w-2 h-2 bg-green-500 rounded-full" /> On Duty</span> <span className="text-white">124</span></li>
                 <li className="flex justify-between items-center text-[10px] font-bold uppercase"><span className="flex items-center gap-2"><span className="w-2 h-2 bg-tunisair-gold rounded-full" /> Standby</span> <span className="text-white">42</span></li>
                 <li className="flex justify-between items-center text-[10px] font-bold uppercase"><span className="flex items-center gap-2"><span className="w-2 h-2 bg-white/20 rounded-full" /> Rest</span> <span className="text-white">86</span></li>
              </ul>
           </div>
        </div>
      </div>
    </ViewWrapper>
  );
};

export default CrewScheduleView;
