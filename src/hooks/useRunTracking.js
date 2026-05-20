import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import {
  calculateAverageSpeed,
  calculateCalories,
  calculateDistanceBetween,
} from '../services/calculations/runCalculations';

export function useRunTracking({ userWeight = 70, onFinish } = {}) {
  const [status, setStatus] = useState('idle');
  const [duration, setDuration] = useState(0);
  const [distance, setDistance] = useState(0);
  const [route, setRoute] = useState([]);
  const [steps, setSteps] = useState(0);
  const intervalRef = useRef(null);

  const isRunning = status === 'running';

  useEffect(() => {
    if (!isRunning) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
      return undefined;
    }

    intervalRef.current = setInterval(() => {
      setDuration((value) => value + 1);
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const startRun = useCallback(() => {
    setStatus('running');
  }, []);

  const pauseRun = useCallback(() => {
    setStatus((current) => (current === 'paused' ? 'running' : 'paused'));
  }, []);

  const resetRun = useCallback(() => {
    setStatus('idle');
    setDuration(0);
    setDistance(0);
    setRoute([]);
    setSteps(0);
  }, []);

  const updatePosition = useCallback((coords) => {
    setRoute((currentRoute) => {
      const previous = currentRoute[currentRoute.length - 1];
      const nextRoute = [...currentRoute, coords];
      const increment = previous ? calculateDistanceBetween(previous, coords) : 0;

      if (increment < 80) {
        setDistance((currentDistance) => currentDistance + increment);
      }

      return nextRoute;
    });
  }, []);

  const updateSteps = useCallback((nextSteps) => {
    setSteps(nextSteps);
  }, []);

  const metrics = useMemo(
    () => ({
      duration,
      distance,
      steps,
      calories: calculateCalories({ distance, weight: userWeight }),
      averageSpeed: calculateAverageSpeed(distance, duration),
      route,
    }),
    [distance, duration, route, steps, userWeight],
  );

  const finishRun = useCallback(() => {
    const activity = {
      id: String(Date.now()),
      date: new Date().toISOString(),
      ...metrics,
    };

    setStatus('finished');
    onFinish?.(activity);
    resetRun();
    return activity;
  }, [metrics, onFinish, resetRun]);

  return {
    status,
    isRunning,
    isPaused: status === 'paused',
    metrics,
    startRun,
    pauseRun,
    finishRun,
    resetRun,
    updatePosition,
    updateSteps,
  };
}
