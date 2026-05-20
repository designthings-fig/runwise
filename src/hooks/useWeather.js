import { useCallback, useEffect, useMemo, useState } from 'react';

import { getAirQuality } from '../services/api/airQualityService';
import { getCurrentWeather } from '../services/api/weatherService';
import { calculateRunScore } from '../services/calculations/runCalculations';

export function useWeather(coords, { lightLevel, riskLevel } = {}) {
  const [weather, setWeather] = useState(null);
  const [airQuality, setAirQuality] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);

    const [weatherResult, airQualityResult] = await Promise.all([
      getCurrentWeather(coords),
      getAirQuality(coords),
    ]);

    setWeather(weatherResult);
    setAirQuality(airQualityResult);
    setError(weatherResult.error || airQualityResult.error || null);
    setLoading(false);
  }, [coords]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const runScore = useMemo(
    () =>
      calculateRunScore({
        weather,
        airQuality,
        lightLevel,
        riskLevel,
      }),
    [airQuality, lightLevel, riskLevel, weather],
  );

  return {
    weather,
    airQuality,
    runScore,
    loading,
    error,
    refresh,
  };
}
