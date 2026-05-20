import { useEffect, useState } from 'react';

import { subscribeToMotionSensors, watchSteps } from '../services/sensors/sensorService';
import { calculateMotionIntensity, detectImpact } from '../services/calculations/riskService';

const initialVector = { x: 0, y: 0, z: 0 };

export function useSensors({ enabled = true } = {}) {
  const [acceleration, setAcceleration] = useState(initialVector);
  const [gyroscope, setGyroscope] = useState(initialVector);
  const [lightLevel, setLightLevel] = useState(null);
  const [steps, setSteps] = useState(0);
  const [pedometerAvailable, setPedometerAvailable] = useState(null);

  useEffect(() => {
    if (!enabled) {
      return undefined;
    }

    const unsubscribe = subscribeToMotionSensors({
      onAccelerometer: setAcceleration,
      onGyroscope: setGyroscope,
      onLight: (data) => setLightLevel(data?.illuminance ?? null),
    });

    return unsubscribe;
  }, [enabled]);

  useEffect(() => {
    if (!enabled) {
      return undefined;
    }

    let subscription;
    let isMounted = true;

    watchSteps((result) => {
      setSteps(result.steps ?? 0);
    }).then((result) => {
      if (!isMounted) {
        result.subscription?.remove?.();
        return;
      }

      setPedometerAvailable(result.available);
      subscription = result.subscription;
    });

    return () => {
      isMounted = false;
      subscription?.remove?.();
    };
  }, [enabled]);

  return {
    acceleration,
    gyroscope,
    lightLevel,
    steps,
    pedometerAvailable,
    impactDetected: detectImpact(acceleration),
    motionIntensity: calculateMotionIntensity(acceleration),
  };
}
