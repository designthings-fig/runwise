import { Ionicons } from '@expo/vector-icons';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { colors, radius } from '../constants/theme';
import { routes } from '../constants/routes';
import { HistoryScreen } from '../screens/History/HistoryScreen';
import { HomeScreen } from '../screens/Home/HomeScreen';
import { ProfileScreen } from '../screens/Profile/ProfileScreen';
import { RunScreen } from '../screens/Run/RunScreen';
import { SafetyScreen } from '../screens/Safety/SafetyScreen';

const Tab = createBottomTabNavigator();

const navigationTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.background,
    card: colors.background,
    primary: colors.primary,
    text: colors.textPrimary,
    border: colors.border,
  },
};

const tabIcons = {
  [routes.HOME]: 'grid-outline',
  [routes.RUN]: 'play-circle-outline',
  [routes.SAFETY]: 'shield-checkmark-outline',
  [routes.HISTORY]: 'stats-chart-outline',
  [routes.PROFILE]: 'person-circle-outline',
};

const tabLabels = {
  [routes.HOME]: 'Home',
  [routes.RUN]: 'Run',
  [routes.SAFETY]: 'Safety',
  [routes.HISTORY]: 'History',
  [routes.PROFILE]: 'Profile',
};

export function AppNavigator() {
  return (
    <NavigationContainer theme={navigationTheme}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: colors.primaryLight,
          tabBarInactiveTintColor: colors.textMuted,
          tabBarLabel: tabLabels[route.name],
          tabBarStyle: {
            backgroundColor: colors.surface,
            borderColor: colors.border,
            borderRadius: radius.lg,
            borderTopWidth: 1,
            bottom: 12,
            height: 70,
            left: 12,
            paddingBottom: 10,
            paddingTop: 10,
            position: 'absolute',
            right: 12,
          },
          tabBarIcon: ({ color, size }) => <Ionicons color={color} name={tabIcons[route.name]} size={size} />,
        })}
      >
        <Tab.Screen component={HomeScreen} name={routes.HOME} />
        <Tab.Screen component={RunScreen} name={routes.RUN} />
        <Tab.Screen component={SafetyScreen} name={routes.SAFETY} />
        <Tab.Screen component={HistoryScreen} name={routes.HISTORY} />
        <Tab.Screen component={ProfileScreen} name={routes.PROFILE} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
