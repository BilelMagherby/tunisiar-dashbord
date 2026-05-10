import React from 'react';
import ViewWrapper from './ui/ViewWrapper';
import AnalyticsGrid from './AnalyticsGrid';

const AIAnalyticsView = () => {
  return (
    <ViewWrapper title="AI Predictive Analytics">
      <div className="space-y-6">
        <AnalyticsGrid />
        <div className="glass-panel p-6">
           <h3 className="text-sm font-bold text-white tracking-widest uppercase mb-4">Deep Learning Insight Summary</h3>
           <p className="text-sm text-gray-400 leading-relaxed">
             The neural network indicates a 14% increase in on-time performance over the last quarter. Weather prediction models suggest minor turbulence over the Mediterranean corridor in the next 48 hours, recommending slight routing adjustments for flights departing from TUN towards CDG and ORY. Overall fleet readiness is at an optimal 92.3%, exceeding the seasonal average.
           </p>
        </div>
      </div>
    </ViewWrapper>
  );
};

export default AIAnalyticsView;
