import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';

import { colors, radius, spacing } from '../../constants/theme';
import { GlassCard } from '../cards/GlassCard';

export function WeeklyChart({ activities = [] }) {
  const values = activities.slice(0, 7).map((activity) => Number((activity.distance / 1000).toFixed(1)));
  const data = values.length ? values.reverse() : [0, 0, 0, 0, 0, 0, 0];
  const width = Math.max(280, Dimensions.get('window').width - spacing.md * 4);

  return (
    <GlassCard style={styles.card}>
      <View>
        <Text style={styles.title}>Evolucao semanal</Text>
        <Text style={styles.subtitle}>Distancia em km</Text>
      </View>
      <LineChart
        bezier
        chartConfig={chartConfig}
        data={{
          labels: data.map((_, index) => String(index + 1)),
          datasets: [{ data }],
        }}
        height={180}
        style={styles.chart}
        width={width}
        withDots
        withInnerLines={false}
        withOuterLines={false}
      />
    </GlassCard>
  );
}

const chartConfig = {
  backgroundGradientFrom: colors.surface,
  backgroundGradientTo: colors.surface,
  color: (opacity = 1) => `rgba(96, 165, 250, ${opacity})`,
  decimalPlaces: 1,
  labelColor: () => colors.textSecondary,
  propsForDots: {
    r: '4',
    strokeWidth: '2',
    stroke: colors.primary,
  },
};

const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
    overflow: 'hidden',
  },
  title: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '800',
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 13,
    marginTop: spacing.xs,
  },
  chart: {
    borderRadius: radius.md,
    marginLeft: -spacing.md,
  },
});
