export const metricsData = [
  { label: 'TOTAL FLIGHTS', value: '128', trend: '+8 vs yesterday', icon: 'Plane' },
  { label: 'ON TIME PERFORMANCE', value: '87.6%', trend: '+5.3% vs yesterday', icon: 'Clock' },
  { label: 'PASSENGERS TODAY', value: '18,752', trend: '+12.1% vs yesterday', icon: 'Users' },
  { label: 'REVENUE TODAY', value: '$1.28M', trend: '+9.4% vs yesterday', icon: 'DollarSign' },
  { label: 'FLEET IN SERVICE', value: '36 / 39', trend: '92.3% Availability', icon: 'Settings' },
  { label: 'SAFETY INDEX', value: '99.7%', trend: 'Excellent', icon: 'ShieldCheck' },
];

export const delayPredictionData = [
  { time: '00:00', risk: 10 },
  { time: '04:00', risk: 15 },
  { time: '08:00', risk: 45 },
  { time: '12:00', risk: 30 },
  { time: '16:00', risk: 65 },
  { time: '20:00', risk: 25 },
  { time: '24:00', risk: 12 },
];

export const passengerGrowthData = [
  { time: '00:00', value: 20 },
  { time: '04:00', value: 15 },
  { time: '08:00', value: 45 },
  { time: '12:00', value: 85 },
  { time: '16:00', value: 70 },
  { time: '20:00', value: 55 },
  { time: '24:00', value: 30 },
];

export const delayFactors = [
  { name: 'Weather', value: 34 },
  { name: 'Air Traffic', value: 28 },
  { name: 'Airport Congestion', value: 22 },
  { name: 'Technical', value: 16 },
];

export const popularRoutes = [
  { from: 'TUN', to: 'CDG', passengers: '1,248', growth: '+12%' },
  { from: 'TUN', to: 'ORY', passengers: '1,102', growth: '+8%' },
  { from: 'TUN', to: 'IST', passengers: '976', growth: '+9%' },
  { from: 'TUN', to: 'LYN', passengers: '812', growth: '+6%' },
  { from: 'TUN', to: 'MRS', passengers: '721', growth: '+7%' },
];

export const liveFlights = [
  { id: 'TU720', origin: [10.22, 36.85], destination: [2.35, 48.85], status: 'En Route', progress: 0.6 },
  { id: 'TU901', origin: [10.22, 36.85], destination: [28.97, 41.01], status: 'En Route', progress: 0.4 },
  { id: 'TU344', origin: [-0.12, 51.50], destination: [10.22, 36.85], status: 'En Route', progress: 0.75 },
  { id: 'TU211', origin: [9.18, 45.46], destination: [10.22, 36.85], status: 'En Route', progress: 0.3 },
  { id: 'TU800', origin: [10.22, 36.85], destination: [12.49, 41.90], status: 'En Route', progress: 0.8 },
];
