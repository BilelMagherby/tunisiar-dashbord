import React from 'react';
import ViewWrapper from './ui/ViewWrapper';
import EmergencyPanel from './EmergencyPanel';

const EmergencyModeView = () => {
  return (
    <ViewWrapper title="Emergency Protocol Settings">
      <div className="grid grid-cols-12 gap-6 h-[500px]">
        <div className="col-span-6">
          <EmergencyPanel />
        </div>
        <div className="col-span-6 glass-panel p-8 border-tunisair-red/30">
          <h3 className="text-xl font-black text-tunisair-red tracking-widest uppercase mb-6">Active Protocols Overview</h3>
          <ul className="space-y-4">
             <li className="flex items-center gap-3 text-sm text-gray-300">
                <span className="w-2 h-2 rounded-full bg-tunisair-red animate-pulse shadow-glow-red" />
                Global Ground Stop Override
             </li>
             <li className="flex items-center gap-3 text-sm text-gray-300">
                <span className="w-2 h-2 rounded-full bg-tunisair-red animate-pulse shadow-glow-red" />
                Divert All Inbound Traffic
             </li>
             <li className="flex items-center gap-3 text-sm text-gray-300">
                <span className="w-2 h-2 rounded-full bg-tunisair-red animate-pulse shadow-glow-red" />
                Lockdown Security Perimeters
             </li>
          </ul>
        </div>
      </div>
    </ViewWrapper>
  );
};

export default EmergencyModeView;
