import React from 'react';
import ViewWrapper from './ui/ViewWrapper';
import FleetHealth from './FleetHealth';

const FleetHealthView = () => {
  return (
    <ViewWrapper title="Fleet Health Diagnostic">
      <div className="grid grid-cols-2 gap-6 h-[600px]">
        <FleetHealth />
        <div className="glass-panel p-6 flex items-center justify-center text-gray-500 font-bold uppercase tracking-widest text-sm">
          Select an aircraft from the fleet directory to view detailed telemetry
        </div>
      </div>
    </ViewWrapper>
  );
};

export default FleetHealthView;
