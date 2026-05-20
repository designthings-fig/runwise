import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '../../constants/theme';

export function LiveDot({ active, label = 'Sensores' }) {
  return (
    <View style={styles.container}>
      <View style={[styles.dot, { backgroundColor: active ? colors.success : colors.warning }]} />
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
  },
  dot: {
    borderRadius: radius.full,
    height: 8,
    width: 8,
  },
  label: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
});
