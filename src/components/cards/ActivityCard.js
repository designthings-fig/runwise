import { StyleSheet, Text, View } from 'react-native';

import { colors, spacing } from '../../constants/theme';
import { formatDateLabel, formatDistance, formatDuration, formatPace } from '../../utils/formatters';
import { RiskIndicator } from '../indicators/RiskIndicator';
import { GlassCard } from './GlassCard';

export function ActivityCard({ activity }) {
  return (
    <GlassCard style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Corrida</Text>
          <Text style={styles.date}>{formatDateLabel(activity.date)}</Text>
        </View>
        <RiskIndicator level={activity.riskLevel} compact />
      </View>
      <View style={styles.metrics}>
        <View>
          <Text style={styles.metric}>{formatDistance(activity.distance)}</Text>
          <Text style={styles.label}>Distancia</Text>
        </View>
        <View>
          <Text style={styles.metric}>{formatDuration(activity.duration)}</Text>
          <Text style={styles.label}>Tempo</Text>
        </View>
        <View>
          <Text style={styles.metric}>{formatPace(activity.averageSpeed)}</Text>
          <Text style={styles.label}>Pace</Text>
        </View>
      </View>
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
    fontSize: 17,
    fontWeight: '800',
  },
  date: {
    color: colors.textSecondary,
    fontSize: 13,
    marginTop: spacing.xs,
  },
  metrics: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metric: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '800',
  },
  label: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: spacing.xs,
  },
});
