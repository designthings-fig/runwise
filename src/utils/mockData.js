export const demoWeather = {
  temp: 24,
  humidity: 58,
  condition: 'Ceu limpo',
  wind: 9,
  rain: 0,
  uvIndex: 4,
  source: 'demo',
};

export const demoAirQuality = {
  pm25: 8,
  pm10: 18,
  ozone: 31,
  co2: null,
  label: 'Boa',
  source: 'demo',
};

export const demoActivities = [
  {
    id: 'demo-1',
    date: new Date(Date.now() - 86400000).toISOString(),
    duration: 1860,
    distance: 4820,
    steps: 6220,
    calories: 310,
    averageSpeed: 2.59,
    riskLevel: 'low',
    runScore: 87,
  },
  {
    id: 'demo-2',
    date: new Date(Date.now() - 86400000 * 3).toISOString(),
    duration: 2240,
    distance: 6100,
    steps: 7900,
    calories: 420,
    averageSpeed: 2.72,
    riskLevel: 'medium',
    runScore: 74,
  },
  {
    id: 'demo-3',
    date: new Date(Date.now() - 86400000 * 6).toISOString(),
    duration: 1520,
    distance: 3600,
    steps: 4710,
    calories: 230,
    averageSpeed: 2.37,
    riskLevel: 'low',
    runScore: 82,
  },
];
