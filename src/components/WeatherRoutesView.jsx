import React, { useState } from 'react';
import ViewWrapper from './ui/ViewWrapper';
import { CloudSun, CloudLightning, Wind, AlertTriangle, Map as MapIcon, X, Droplets, ThermometerSun } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ComposableMap, Geographies, Geography, ZoomableGroup } from 'react-simple-maps';

const geoUrl = "https://raw.githubusercontent.com/lotusms/world-map-data/main/world.json";

const alerts = [
  { region: 'Mediterranean Basin', type: 'High Winds', level: 'Moderate', icon: Wind, color: 'text-tunisair-gold' },
  { region: 'Northern Europe', type: 'Thunderstorm', level: 'Severe', icon: CloudLightning, color: 'text-tunisair-red' },
  { region: 'Saharan Corridor', type: 'Clear', level: 'Optimal', icon: CloudSun, color: 'text-green-500' },
];

// Mock function to generate random weather based on country name
const generateMockWeather = (countryName) => {
  const conditions = ['Clear Sky', 'Scattered Clouds', 'Heavy Rain', 'Thunderstorms', 'Light Snow', 'Foggy', 'High Winds'];
  const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];
  const temp = Math.floor(Math.random() * 45) - 5; // -5 to 40 C
  const wind = Math.floor(Math.random() * 80) + 5; // 5 to 85 km/h
  const humidity = Math.floor(Math.random() * 60) + 20; // 20 to 80 %
  
  let Icon = CloudSun;
  let color = 'text-green-500';
  
  if (randomCondition.includes('Rain') || randomCondition.includes('Snow')) {
     Icon = Droplets;
     color = 'text-blue-500';
  } else if (randomCondition.includes('Thunder')) {
     Icon = CloudLightning;
     color = 'text-tunisair-red';
  } else if (randomCondition.includes('Wind')) {
     Icon = Wind;
     color = 'text-tunisair-gold';
  }

  return { condition: randomCondition, temp, wind, humidity, Icon, color };
};

const WeatherRoutesView = () => {
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [weatherData, setWeatherData] = useState(null);

  const handleCountryClick = (geo) => {
    const countryName = geo.properties.name;
    setSelectedCountry(countryName);
    setWeatherData(generateMockWeather(countryName));
  };

  return (
    <ViewWrapper title="Weather & Routing Intelligence">
      <div className="grid grid-cols-12 gap-6 h-[600px]">
        {/* Interactive Radar Map */}
        <div className="col-span-8 glass-panel p-6 relative overflow-hidden flex flex-col">
          <div className="flex justify-between items-center mb-4 z-20 relative pointer-events-none">
            <h3 className="text-sm font-bold text-white tracking-widest uppercase flex items-center gap-2">
              <MapIcon size={16} className="text-tunisair-red" />
              Live Meteorological Radar
            </h3>
            <div className="flex gap-2 pointer-events-auto">
               <span className="px-2 py-1 glass-card text-[9px] font-bold text-white uppercase border-tunisair-red/50 text-tunisair-red">Precipitation</span>
               <span className="px-2 py-1 glass-card text-[9px] font-bold text-gray-500 uppercase">Wind</span>
               <span className="px-2 py-1 glass-card text-[9px] font-bold text-gray-500 uppercase">Turbulence</span>
            </div>
          </div>
          
          <div className="flex-1 rounded-xl overflow-hidden relative border border-white/10 bg-[#050505]">
             <ComposableMap
               projection="geoMercator"
               projectionConfig={{ scale: 120 }}
               className="w-full h-full absolute inset-0 cursor-crosshair"
             >
               <ZoomableGroup center={[10, 30]} zoom={2} maxZoom={8}>
                 <Geographies geography={geoUrl}>
                   {({ geographies }) =>
                     geographies.map((geo) => (
                       <Geography
                         key={geo.rsmKey}
                         geography={geo}
                         onClick={() => handleCountryClick(geo)}
                         style={{
                           default: { fill: "#111115", stroke: "#222228", strokeWidth: 0.5, outline: "none", transition: "all 0.3s" },
                           hover: { fill: "#1a1a20", stroke: "#EC1C2C", strokeWidth: 1, outline: "none", cursor: "pointer" },
                           pressed: { fill: "#EC1C2C", outline: "none" },
                         }}
                       />
                     ))
                   }
                 </Geographies>
               </ZoomableGroup>
             </ComposableMap>

             {/* Animated Weather Overlay (Decorative) */}
             <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <motion.div 
                  animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2], rotate: 360 }} 
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="absolute top-[20%] left-[30%] w-96 h-96 bg-tunisair-red/20 blur-3xl rounded-full mix-blend-screen" 
                />
                <motion.div 
                  animate={{ x: ['-100%', '200%'] }} 
                  transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                  className="absolute top-[40%] w-[800px] h-2 bg-gradient-to-r from-transparent via-white/10 to-transparent blur-[4px] rotate-12" 
                />
             </div>

             <div className="absolute bottom-4 right-4 glass-card p-3 bg-black/60 pointer-events-none">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Scan Status</p>
                <div className="flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                   <span className="text-xs font-bold text-white">Interactive Map Active</span>
                </div>
             </div>
          </div>
        </div>

        {/* Sidebar Panel */}
        <div className="col-span-4 flex flex-col gap-6 relative">
          <AnimatePresence mode="wait">
            {selectedCountry && weatherData ? (
              <motion.div 
                key="weather-details"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass-panel p-6 flex-1 flex flex-col border-tunisair-gold/30 shadow-glow-gold relative overflow-hidden"
              >
                 <button 
                   onClick={() => setSelectedCountry(null)}
                   className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors z-10"
                 >
                   <X size={16} />
                 </button>
                 
                 <div className="absolute top-0 right-0 w-48 h-48 bg-tunisair-gold/10 blur-[50px] rounded-full pointer-events-none" />

                 <h3 className="text-[10px] font-bold text-tunisair-gold tracking-widest uppercase mb-2">Selected Region</h3>
                 <h2 className="text-3xl font-black text-white tracking-tighter mb-8 leading-none">{selectedCountry}</h2>
                 
                 <div className="flex-1 flex flex-col justify-center items-center text-center">
                    <div className={`w-24 h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 shadow-lg ${weatherData.color}`}>
                       <weatherData.Icon size={40} className="drop-shadow-lg" />
                    </div>
                    <h1 className="text-6xl font-black text-white mb-2">{weatherData.temp}°<span className="text-2xl text-gray-500">C</span></h1>
                    <p className={`text-lg font-bold tracking-widest uppercase ${weatherData.color}`}>{weatherData.condition}</p>
                 </div>

                 <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-white/10">
                    <div>
                       <p className="text-[10px] font-bold text-gray-500 uppercase flex items-center gap-2 mb-1"><Wind size={12} /> Wind Speed</p>
                       <p className="text-xl font-bold text-white">{weatherData.wind} <span className="text-[10px] text-gray-400">km/h</span></p>
                    </div>
                    <div>
                       <p className="text-[10px] font-bold text-gray-500 uppercase flex items-center gap-2 mb-1"><Droplets size={12} /> Humidity</p>
                       <p className="text-xl font-bold text-white">{weatherData.humidity} <span className="text-[10px] text-gray-400">%</span></p>
                    </div>
                 </div>
              </motion.div>
            ) : (
              <motion.div 
                key="default-alerts"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col gap-6 h-full"
              >
                <div className="glass-panel p-6 flex-1">
                   <h3 className="text-sm font-bold text-white tracking-widest uppercase mb-6 flex items-center gap-2">
                     <AlertTriangle size={16} className="text-tunisair-gold" />
                     Aviation Weather Alerts
                   </h3>
                   <div className="space-y-4">
                     {alerts.map((alert, i) => (
                       <div key={i} className="glass-card p-4 border-l-4 border-l-transparent hover:border-l-tunisair-red transition-all">
                          <div className="flex justify-between items-start mb-2">
                             <div className="flex items-center gap-2">
                                <alert.icon size={16} className={alert.color} />
                                <h4 className="text-xs font-bold text-white">{alert.region}</h4>
                             </div>
                             <span className={`text-[9px] font-bold uppercase ${alert.color}`}>{alert.level}</span>
                          </div>
                          <p className="text-[10px] text-gray-400 font-medium">{alert.type} detected. Routing algorithms are active and adjusting paths.</p>
                       </div>
                     ))}
                   </div>
                </div>
                <div className="glass-panel p-6 border-tunisair-red/30 relative overflow-hidden group">
                   <div className="absolute inset-0 bg-tunisair-red/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                   <h3 className="text-[10px] font-bold text-gray-400 tracking-widest uppercase mb-2 relative z-10">AI Route Optimization</h3>
                   <p className="text-2xl font-black text-white mb-1 relative z-10">12</p>
                   <p className="text-xs text-green-500 font-bold relative z-10">Routes automatically adjusted to avoid severe weather today.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </ViewWrapper>
  );
};

export default WeatherRoutesView;
