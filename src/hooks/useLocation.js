import { useCallback, useEffect, useRef, useState } from 'react';

import { getCurrentPosition, watchRunPosition } from '../services/location/locationService';

export function useLocation({ enabled = false, onPosition } = {}) {
  const [coords, setCoords] = useState(null);
  const [route, setRoute] = useState([]);
  const [speed, setSpeed] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const subscriptionRef = useRef(null);

  const loadCurrentPosition = useCallback(async () => {
    setLoading(true);
    const result = await getCurrentPosition();
    setLoading(false);
    setError(result.error);

    if (result.coords) {
      setCoords(result.coords);
    }
  }, []);

  useEffect(() => {
    loadCurrentPosition();
  }, [loadCurrentPosition]);

  useEffect(() => {
    if (!enabled) {
      subscriptionRef.current?.remove?.();
      subscriptionRef.current = null;
      return undefined;
    }

    let isMounted = true;

    watchRunPosition((position) => {
      if (!isMounted) {
        return;
      }

      const nextCoords = position.coords;
      setCoords(nextCoords);
      setSpeed(Math.max(0, nextCoords.speed ?? 0));
      setRoute((currentRoute) => [...currentRoute, nextCoords]);
      onPosition?.(nextCoords);
    }).then((result) => {
      if (!isMounted) {
        result.subscription?.remove?.();
        return;
      }

      subscriptionRef.current = result.subscription;
      setError(result.error);
    });

    return () => {
      isMounted = false;
      subscriptionRef.current?.remove?.();
      subscriptionRef.current = null;
    };
  }, [enabled, onPosition]);

  return {
    coords,
    route,
    speed,
    loading,
    error,
    refresh: loadCurrentPosition,
  };
}
