import React from 'react';
import ViewWrapper from './ui/ViewWrapper';
import { Settings, Shield, Bell, Database, Monitor } from 'lucide-react';

const SettingsSection = ({ title, icon: Icon, children }) => (
  <div className="glass-card p-6 mb-6">
    <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-4">
      <Icon className="text-tunisair-red" size={20} />
      <h3 className="text-sm font-bold text-white tracking-widest uppercase">{title}</h3>
    </div>
    <div className="space-y-4">
      {children}
    </div>
  </div>
);

const ToggleSwitch = ({ label, description, defaultChecked }) => (
  <div className="flex items-center justify-between">
     <div>
        <p className="text-xs font-bold text-white">{label}</p>
        <p className="text-[10px] text-gray-500 font-medium">{description}</p>
     </div>
     <div className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${defaultChecked ? 'bg-tunisair-red shadow-glow-red' : 'bg-white/10'}`}>
        <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${defaultChecked ? 'left-5' : 'left-0.5'}`} />
     </div>
  </div>
);

const SettingsView = () => {
  return (
    <ViewWrapper title="System Configuration">
      <div className="grid grid-cols-12 gap-6 h-[600px] overflow-y-auto custom-scrollbar pr-2">
         <div className="col-span-8">
            <SettingsSection title="Display & Interface" icon={Monitor}>
               <ToggleSwitch label="Cinematic Mode" description="Enable particle effects and advanced 3D shaders." defaultChecked={true} />
               <ToggleSwitch label="High Contrast Data" description="Increase contrast on charts for better legibility." defaultChecked={false} />
            </SettingsSection>
            
            <SettingsSection title="Security & Access" icon={Shield}>
               <ToggleSwitch label="Biometric Authentication required for Emergency Mode" description="Require thumbprint or FaceID to access destructive protocols." defaultChecked={true} />
               <ToggleSwitch label="Two-Factor Authentication" description="Require 2FA for all command center operator logins." defaultChecked={true} />
            </SettingsSection>
         </div>
         
         <div className="col-span-4">
            <SettingsSection title="Telemetry Sync" icon={Database}>
               <div className="text-center py-4">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse mx-auto mb-2" />
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-1">Server Status</p>
                  <p className="text-xl font-black text-white">CONNECTED</p>
                  <p className="text-[10px] text-gray-500 mt-2">Ping: 12ms</p>
               </div>
               <button className="w-full mt-4 py-2 glass-card border border-white/10 hover:bg-white/5 text-[10px] font-bold text-white uppercase tracking-widest transition-colors">
                  Force Sync Now
               </button>
            </SettingsSection>

            <SettingsSection title="Alerts" icon={Bell}>
               <ToggleSwitch label="Audio Alarms" description="Play sounds for critical alerts." defaultChecked={false} />
            </SettingsSection>
         </div>
      </div>
    </ViewWrapper>
  );
};

export default SettingsView;
