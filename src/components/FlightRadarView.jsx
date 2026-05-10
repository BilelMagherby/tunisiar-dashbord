import React from 'react';
import ViewWrapper from './ui/ViewWrapper';
import FlightRadar from './FlightRadar';

const FlightRadarView = () => {
  return (
    <ViewWrapper title="Global Flight Radar">
      <div className="h-[700px] w-full">
        <FlightRadar />
      </div>
    </ViewWrapper>
  );
};

export default FlightRadarView;
