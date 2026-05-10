import React from 'react';
import MetricsGrid from './MetricsGrid';
import FlightRadar from './FlightRadar';
import FleetHealth from './FleetHealth';
import AnalyticsGrid from './AnalyticsGrid';
import EmergencyPanel from './EmergencyPanel';

const CommandCenterView = ({ setActiveTab }) => {
  return (
    <div className="space-y-6">
      {/* Top Row: Metrics */}
      <MetricsGrid />

      {/* Middle Row: Radar & Fleet Health */}
      <div className="grid grid-cols-12 gap-6 h-[450px] px-6">
        <div className="col-span-8">
          <FlightRadar />
        </div>
        <div className="col-span-4">
          <FleetHealth onViewFleet={() => setActiveTab && setActiveTab('fleet-health')} />
        </div>
      </div>

      {/* Bottom Section: Analytics & Emergency */}
      <div className="space-y-6">
        <AnalyticsGrid />
        
        <div className="grid grid-cols-12 gap-6 px-6 pb-6">
          <div className="col-span-8">
            <div className="glass-panel p-8 h-full flex flex-col justify-center bg-gradient-to-r from-tunisair-red/5 to-transparent">
              <h3 className="text-2xl font-black text-white mb-2 tracking-tighter">TUNISAIR WINGS OF TUNISIA</h3>
              <p className="text-sm text-tunisair-gold font-bold tracking-widest uppercase mb-4 opacity-70">Global Connectivity Hub • Tunis Carthage International Airport</p>
              <div className="flex gap-4">
                <div className="glass-card px-4 py-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500" />
                  <span className="text-[10px] font-bold">A STAR ALLIANCE MEMBER</span>
                </div>
                <div className="glass-card px-4 py-2 flex items-center gap-2">
                  <span className="text-[10px] font-bold">PROUDLY CONNECTING TUNISIA SINCE 1948</span>
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-4">
            <EmergencyPanel />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommandCenterView;
