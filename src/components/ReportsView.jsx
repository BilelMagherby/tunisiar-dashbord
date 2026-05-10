import React from 'react';
import ViewWrapper from './ui/ViewWrapper';
import { FileBarChart, Download, FileText, Database } from 'lucide-react';

const reports = [
  { name: 'Daily Fleet Health Diagnostic', time: 'Generated 02:00 AM', size: '2.4 MB', format: 'PDF' },
  { name: 'Financial Revenue Summary Q2', time: 'Generated Yesterday', size: '15.1 MB', format: 'XLSX' },
  { name: 'Crew Readiness & Compliance', time: 'Generated 06:00 AM', size: '1.8 MB', format: 'PDF' },
  { name: 'Global Delay Factor Analysis', time: 'Generated 01:30 AM', size: '4.2 MB', format: 'CSV' },
  { name: 'Passenger Load Factor (Monthly)', time: 'Generated 3 Days Ago', size: '8.4 MB', format: 'PDF' },
];

const ReportsView = () => {
  return (
    <ViewWrapper title="System Reports & Archives">
      <div className="grid grid-cols-12 gap-6 h-[600px]">
         <div className="col-span-8 glass-panel p-6 flex flex-col">
            <div className="flex justify-between items-center mb-6">
               <h3 className="text-sm font-bold text-white tracking-widest uppercase flex items-center gap-2">
                 <FileBarChart size={16} className="text-tunisair-red" />
                 Automated Reports Archive
               </h3>
               <button className="px-4 py-2 glass-card text-[10px] font-bold text-white uppercase flex items-center gap-2 hover:bg-tunisair-red/20 hover:border-tunisair-red/50 transition-colors">
                  <Database size={12} /> Sync Database
               </button>
            </div>
            
            <div className="flex-1 space-y-2 overflow-y-auto custom-scrollbar pr-2">
               {reports.map((report, i) => (
                 <div key={i} className="glass-card p-4 flex justify-between items-center group cursor-pointer hover:border-white/30">
                    <div className="flex items-center gap-4">
                       <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 group-hover:text-tunisair-red transition-colors">
                          <FileText size={20} />
                       </div>
                       <div>
                          <h4 className="text-sm font-bold text-white">{report.name}</h4>
                          <p className="text-[10px] text-gray-500 font-medium">{report.time}</p>
                       </div>
                    </div>
                    <div className="flex items-center gap-6">
                       <span className="text-[10px] font-bold text-gray-400 uppercase">{report.size} • {report.format}</span>
                       <button className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 text-white transition-colors">
                          <Download size={14} />
                       </button>
                    </div>
                 </div>
               ))}
            </div>
         </div>

         <div className="col-span-4 flex flex-col gap-6">
            <div className="glass-panel p-6 border-tunisair-red/20 shadow-glow-red flex-1 flex items-center justify-center text-center">
               <div>
                  <div className="w-16 h-16 rounded-full bg-tunisair-red/10 border border-tunisair-red/30 flex items-center justify-center mx-auto mb-4">
                     <Database className="text-tunisair-red animate-pulse" size={24} />
                  </div>
                  <h4 className="text-lg font-black text-white uppercase tracking-widest mb-1">Generate Custom Report</h4>
                  <p className="text-[10px] text-gray-400 font-medium">Use the AI query engine to construct bespoke data matrices.</p>
               </div>
            </div>
         </div>
      </div>
    </ViewWrapper>
  );
};

export default ReportsView;
