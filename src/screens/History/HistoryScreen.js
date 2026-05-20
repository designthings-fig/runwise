import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ActivityCard } from '../../components/cards/ActivityCard';
import { GlassCard } from '../../components/cards/GlassCard';
import { MetricCard } from '../../components/cards/MetricCard';
import { WeeklyChart } from '../../components/charts/WeeklyChart';
import { colors, spacing, typography } from '../../constants/theme';
import { useRun } from '../../context/RunContext';
import { globalStyles } from '../../styles/globalStyles';
import { formatDistance, formatDuration } from '../../utils/formatters';

export function HistoryScreen() {
  const { history } = useRun();
  const totalDistance = history.reduce((total, activity) => total + activity.distance, 0);
  const totalDuration = history.reduce((total, activity) => total + activity.duration, 0);

  return (
    <SafeAreaView style={globalStyles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View>
          <Text style={styles.kicker}>Dashboard</Text>
          <Text style={styles.title}>Historico</Text>
        </View>

        <View style={styles.metricGrid}>
          <MetricCard icon="map-outline" label="Distancia" value={formatDistance(totalDistance)} />
          <MetricCard accent={colors.success} icon="time-outline" label="Tempo" value={formatDuration(totalDuration)} />
        </View>

        <WeeklyChart activities={history} />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Atividades</Text>
          <Text style={styles.sectionMeta}>{history.length} registros</Text>
        </View>

        {history.length ? (
          history.map((activity) => <ActivityCard activity={activity} key={activity.id} />)
        ) : (
          <GlassCard style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>Nenhuma corrida salva</Text>
            <Text style={styles.emptyText}>Finalize uma atividade para criar seu historico.</Text>
          </GlassCard>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: {
    ...globalStyles.content,
    paddingTop: spacing.md,
    paddingBottom: 110,
  },
  kicker: {
    color: colors.primaryLight,
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  title: {
    color: colors.textPrimary,
    fontSize: typography.heading,
    fontWeight: '900',
    marginTop: spacing.xs,
  },
  metricGrid: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  sectionHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '900',
  },
  sectionMeta: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '700',
  },
  emptyCard: {
    gap: spacing.sm,
  },
  emptyTitle: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '900',
  },
  emptyText: {
    color: colors.textSecondary,
    fontSize: 14,
  },
});
