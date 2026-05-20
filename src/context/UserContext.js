import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const USER_STORAGE_KEY = '@runwise/user';

const defaultUser = {
  name: 'Atleta RunWise',
  age: 28,
  weight: 70,
  dailyGoal: 8000,
  weeklyGoal: 22000,
  preferredTheme: 'dark',
};

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUser] = useState(defaultUser);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(USER_STORAGE_KEY)
      .then((storedUser) => {
        if (storedUser) {
          setUser({ ...defaultUser, ...JSON.parse(storedUser) });
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const updateUser = async (nextUser) => {
    const mergedUser = { ...user, ...nextUser };
    setUser(mergedUser);
    await AsyncStorage.setItem(USER_STORAGE_KEY, JSON.stringify(mergedUser));
  };

  const value = useMemo(
    () => ({
      user,
      loading,
      updateUser,
    }),
    [loading, user],
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error('useUser must be used inside UserProvider');
  }

  return context;
}
