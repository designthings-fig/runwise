import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';

import { useRunTracking } from '../hooks/useRunTracking';
import { demoActivities } from '../utils/mockData';
import { useUser } from './UserContext';

const HISTORY_STORAGE_KEY = '@runwise/history';

const RunContext = createContext(null);

export function RunProvider({ children }) {
  const { user } = useUser();
  const [history, setHistory] = useState(demoActivities);

  useEffect(() => {
    AsyncStorage.getItem(HISTORY_STORAGE_KEY).then((storedHistory) => {
      if (storedHistory) {
        setHistory(JSON.parse(storedHistory));
      }
    });
  }, []);

  const persistHistory = async (nextHistory) => {
    setHistory(nextHistory);
    await AsyncStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(nextHistory));
  };

  const tracking = useRunTracking({
    userWeight: user.weight,
    onFinish: (activity) => {
      persistHistory([activity, ...history]);
    },
  });

  const value = useMemo(
    () => ({
      ...tracking,
      history,
      saveActivity: (activity) => persistHistory([activity, ...history]),
    }),
    [history, tracking],
  );

  return <RunContext.Provider value={value}>{children}</RunContext.Provider>;
}

export function useRun() {
  const context = useContext(RunContext);

  if (!context) {
    throw new Error('useRun must be used inside RunProvider');
  }

  return context;
}
