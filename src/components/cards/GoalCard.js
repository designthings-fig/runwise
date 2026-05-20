import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '../../constants/theme';
import { GlassCard } from './GlassCard';

export function GoalCard({ label, current, target }) {
  const progress = Math.min(1, target ? current / target : 0);

  return (
    <GlassCard style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>{label}</Text>
        <Text style={styles.value}>
          {Math.round(progress * 100)}
          %
        </Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${progress * 100}%` }]} />
      </View>
      <Text style={styles.caption}>
        {current.toLocaleString('pt-BR')} de {target.toLocaleString('pt-BR')}
      </Text>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  value: {
    color: colors.primaryLight,
    fontSize: 18,
    fontWeight: '800',
  },
  track: {
    backgroundColor: colors.surfaceSoft,
    borderRadius: radius.full,
    height: 10,
    overflow: 'hidden',
  },
  fill: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    height: '100%',
  },
  caption: {
    color: colors.textSecondary,
    fontSize: 13,
  },
});
