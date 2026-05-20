import { StyleSheet, View } from 'react-native';

import { colors, radius, shadows, spacing } from '../../constants/theme';

export function GlassCard({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    padding: spacing.md,
    ...shadows.card,
  },
});
