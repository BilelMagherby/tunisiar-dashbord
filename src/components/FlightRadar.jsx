import React from 'react';
import { 
  ComposableMap, 
  Geographies, 
  Geography, 
  Marker, 
  Line,
  ZoomableGroup
} from 'react-simple-maps';
import { motion } from 'framer-motion';
import { Plane, Maximize2, Crosshair, Map as MapIcon } from 'lucide-react';
import { liveFlights } from '../data/mockData';

const geoUrl = "https://raw.githubusercontent.com/lotusms/world-map-data/main/world.json";

const FlightRadar = () => {
  return (
    <div className="glass-panel h-full relative overflow-hidden flex flex-col">
      <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-center z-10 bg-gradient-to-b from-black/60 to-transparent pointer-events-none">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          <h3 className="text-sm font-bold text-white tracking-widest uppercase flex items-center gap-2">
            LIVE FLIGHT RADAR <span className="text-tunisair-red bg-tunisair-red/10 px-2 py-0.5 rounded-full text-[10px]">24 Live Now</span>
          </h3>
        </div>
        <div className="flex items-center gap-2 pointer-events-auto">
          <button className="glass-card p-2 hover:bg-white/10 transition-colors">
            <Maximize2 size={14} className="text-gray-400" />
          </button>
          <button className="glass-card p-2 hover:bg-white/10 transition-colors text-tunisair-red border-tunisair-red/30">
            <Crosshair size={14} />
          </button>
          <button className="glass-card px-3 py-1 flex items-center gap-2 text-[10px] font-bold text-white uppercase">
            <MapIcon size={12} className="text-tunisair-gold" />
            3D View
          </button>
        </div>
      </div>

      <div className="flex-1 bg-[#050505] relative cursor-crosshair">
        {/* Subtle grid overlay */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '50px 50px' }} 
        />

        <ComposableMap
          projection="geoAzimuthalEqualArea"
          projectionConfig={{
            rotate: [-10, -35, 0],
            scale: 600,
          }}
          className="w-full h-full absolute inset-0"
        >
          <ZoomableGroup zoom={1} maxZoom={8}>
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill="#111115"
                    stroke="#222228"
                    strokeWidth={0.5}
                    style={{
                      default: { outline: "none" },
                      hover: { fill: "#1a1a20", outline: "none" },
                      pressed: { outline: "none" },
                    }}
                  />
                )
              )}
            </Geographies>

            {liveFlights.map((flight, i) => {
              const [startX, startY] = flight.origin;
              const [endX, endY] = flight.destination;
              
              // Calculate current position based on progress
              const currentX = startX + (endX - startX) * flight.progress;
              const currentY = startY + (endY - startY) * flight.progress;

              return (
                <React.Fragment key={flight.id}>
                  <Line
                    from={flight.origin}
                    to={flight.destination}
                    stroke={i === 0 ? "#EC1C2C" : "#C5A059"}
                    strokeWidth={1}
                    strokeDasharray="4 4"
                    opacity={0.3}
                  />
                  <Marker coordinates={[currentX, currentY]}>
                    <motion.g
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      whileHover={{ scale: 1.2 }}
                    >
                      <circle r={2} fill={i === 0 ? "#EC1C2C" : "#C5A059"} />
                      <g transform={`rotate(${Math.atan2(endY - startY, endX - startX) * (180 / Math.PI) + 90})`}>
                         <Plane size={14} className={i === 0 ? "text-tunisair-red" : "text-tunisair-gold"} fill="currentColor" />
                      </g>
                      <text
                        textAnchor="middle"
                        y={-12}
                        style={{ fontSize: "6px", fontWeight: "bold", fill: "#E2E2E2" }}
                      >
                        {flight.id}
                      </text>
                    </motion.g>
                  </Marker>
                </React.Fragment>
              );
            })}

            <Marker coordinates={[10.22, 36.85]}>
              <circle r={4} fill="#EC1C2C" className="animate-pulse" />
              <circle r={8} stroke="#EC1C2C" strokeWidth={1} fill="transparent" className="animate-ping" />
              <text
                textAnchor="middle"
                y={-15}
                style={{ fontSize: "8px", fontWeight: "bold", fill: "#EC1C2C", textTransform: 'uppercase', letterSpacing: '1px' }}
              >
                TUNIS HUB
              </text>
            </Marker>
          </ZoomableGroup>
        </ComposableMap>

        {/* Legend/Overlay */}
        <div className="absolute bottom-6 right-6 glass-card p-4 bg-black/60 w-48">
           <p className="text-[10px] text-tunisair-gold font-bold mb-3 tracking-widest">WEATHER OVERVIEW</p>
           <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] text-gray-400">Tunis</span>
              <span className="text-xs font-bold text-white">22°C</span>
           </div>
           <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
              <div className="w-3/4 h-full bg-tunisair-red shadow-glow-red" />
           </div>
           <p className="text-[9px] text-gray-500 mt-2 font-medium">Wind: 12 km/h • Clear Sky</p>
        </div>
      </div>
    </div>
  );
};

export default FlightRadar;
