import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { colors, spacing } from '../../constants/theme';
import { GlassCard } from './GlassCard';

export function WeatherCard({ weather, airQuality, loading }) {
  return (
    <GlassCard style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>Ambiente</Text>
          <Text style={styles.title}>{loading ? 'Atualizando' : weather?.condition ?? 'Clima local'}</Text>
        </View>
        <Ionicons name="partly-sunny-outline" size={26} color={colors.primaryLight} />
      </View>

      <View style={styles.metrics}>
        <View>
          <Text style={styles.metric}>{weather?.temp ?? '--'}°</Text>
          <Text style={styles.label}>Temperatura</Text>
        </View>
        <View>
          <Text style={styles.metric}>{airQuality?.label ?? '--'}</Text>
          <Text style={styles.label}>Ar</Text>
        </View>
        <View>
          <Text style={styles.metric}>{weather?.humidity ?? '--'}%</Text>
          <Text style={styles.label}>Umidade</Text>
        </View>
      </View>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.lg,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  eyebrow: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  title: {
    color: colors.textPrimary,
    fontSize: 20,
    fontWeight: '800',
    marginTop: spacing.xs,
    textTransform: 'capitalize',
  },
  metrics: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metric: {
    color: colors.textPrimary,
    fontSize: 22,
    fontWeight: '800',
  },
  label: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: spacing.xs,
  },
});
