export const colors = {
  background: '#0B0B0B',
  surface: '#151515',
  surfaceElevated: '#1E1E1E',
  surfaceSoft: '#242424',
  primary: '#3B82F6',
  primaryLight: '#60A5FA',
  success: '#10B981',
  successLight: '#34D399',
  danger: '#EF4444',
  dangerLight: '#F87171',
  warning: '#F59E0B',
  white: '#FFFFFF',
  textPrimary: '#FFFFFF',
  textSecondary: '#9CA3AF',
  textMuted: '#6B7280',
  border: 'rgba(255,255,255,0.09)',
  overlay: 'rgba(255,255,255,0.06)',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radius = {
  sm: 8,
  md: 16,
  lg: 24,
  full: 999,
};

export const typography = {
  display: 48,
  heading: 28,
  title: 20,
  body: 16,
  caption: 12,
};

export const shadows = {
  card: {
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 8 },
    elevation: 5,
  },
  glow: {
    shadowColor: colors.primary,
    shadowOpacity: 0.4,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 0 },
    elevation: 8,
  },
};

export const gradients = {
  primary: [colors.primary, colors.primaryLight],
  safety: [colors.success, colors.successLight],
  alert: [colors.danger, colors.dangerLight],
  dark: ['#151515', '#0B0B0B'],
};
