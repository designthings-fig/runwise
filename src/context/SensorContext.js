import { createContext, useContext, useMemo } from 'react';

import { useSensors } from '../hooks/useSensors';

const SensorContext = createContext(null);

export function SensorProvider({ children }) {
  const sensors = useSensors({ enabled: true });
  const value = useMemo(() => sensors, [sensors]);

  return <SensorContext.Provider value={value}>{children}</SensorContext.Provider>;
}

export function useSensorData() {
  const context = useContext(SensorContext);

  if (!context) {
    throw new Error('useSensorData must be used inside SensorProvider');
  }

  return context;
}
