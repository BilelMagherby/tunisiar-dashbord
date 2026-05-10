import React, { useState } from 'react';
import Sidebar, { menuItems } from './components/Sidebar';
import Header from './components/Header';
import CommandCenterView from './components/CommandCenterView';
import LiveFlightsView from './components/LiveFlightsView';
import AirportOpsView from './components/AirportOpsView';
import FlightRadarView from './components/FlightRadarView';
import FleetHealthView from './components/FleetHealthView';
import AIAnalyticsView from './components/AIAnalyticsView';
import EmergencyModeView from './components/EmergencyModeView';
import PassengersView from './components/PassengersView';
import RevenueView from './components/RevenueView';
import CrewScheduleView from './components/CrewScheduleView';
import WeatherRoutesView from './components/WeatherRoutesView';
import VIPLoungeView from './components/VIPLoungeView';
import ReportsView from './components/ReportsView';
import SettingsView from './components/SettingsView';
import { AnimatePresence } from 'framer-motion';

function App() {
  const [activeTab, setActiveTab] = useState('command-center');

  const renderContent = () => {
    switch (activeTab) {
      case 'command-center': return <CommandCenterView setActiveTab={setActiveTab} />;
      case 'live-flights': return <LiveFlightsView />;
      case 'airport-ops': return <AirportOpsView />;
      case 'flight-radar': return <FlightRadarView />;
      case 'fleet-health': return <FleetHealthView />;
      case 'ai-analytics': return <AIAnalyticsView />;
      case 'emergency-mode': return <EmergencyModeView />;
      case 'passengers': return <PassengersView />;
      case 'revenue': return <RevenueView />;
      case 'crew-schedule': return <CrewScheduleView />;
      case 'weather-routes': return <WeatherRoutesView />;
      case 'vip-lounge': return <VIPLoungeView />;
      case 'reports': return <ReportsView />;
      case 'settings': return <SettingsView />;
      default: return null;
    }
  };

  return (
    <div className="flex h-screen bg-tunisair-dark text-white overflow-hidden font-sans selection:bg-tunisair-red selection:text-white">
      {/* Background Cinematic Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-tunisair-red/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-tunisair-gold/5 blur-[150px] rounded-full" />
        <div className="absolute inset-0 bg-dark-gradient opacity-80" />
      </div>

      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 flex flex-col relative z-10 overflow-hidden">
        <Header />

        <div className="flex-1 overflow-y-auto custom-scrollbar relative">
          <AnimatePresence mode="wait">
            {renderContent()}
          </AnimatePresence>
        </div>

        {/* Footer Ribbon */}
        <footer className="h-10 glass-panel rounded-none border-x-0 border-b-0 px-8 flex items-center justify-between text-[10px] font-bold tracking-widest uppercase text-gray-500 shrink-0">
           <div className="flex items-center gap-4">
              <span className="text-tunisair-red">TUNISAIR</span>
              <span className="opacity-30">|</span>
              <span>A STAR ALLIANCE MEMBER</span>
           </div>
           <div className="flex items-center gap-2">
              <span className="text-green-500">PROUDLY CONNECTING TUNISIA TO THE WORLD SINCE 1948</span>
              <div className="w-4 h-4 rounded-full bg-tunisair-red flex items-center justify-center scale-75 overflow-hidden">
                 <span className="text-white text-[8px]">T</span>
              </div>
           </div>
           <div className="flex items-center gap-4">
              <span>nrbat tunis b'alalam</span>
              <span className="text-tunisair-red">نربط تونس بالعالم</span>
           </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
