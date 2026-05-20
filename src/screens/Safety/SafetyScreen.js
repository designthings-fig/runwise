import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { GlassCard } from '../../components/cards/GlassCard';
import { MetricCard } from '../../components/cards/MetricCard';
import { WeatherCard } from '../../components/cards/WeatherCard';
import { RiskIndicator } from '../../components/indicators/RiskIndicator';
import { colors, radius, spacing, typography } from '../../constants/theme';
import { useSensorData } from '../../context/SensorContext';
import { useLocation } from '../../hooks/useLocation';
import { useWeather } from '../../hooks/useWeather';
import { calculateRiskLevel } from '../../services/calculations/riskService';
import { globalStyles } from '../../styles/globalStyles';

export function SafetyScreen() {
  const sensorData = useSensorData();
  const { coords } = useLocation();
  const riskLevel = calculateRiskLevel({
    acceleration: sensorData.acceleration,
    lightLevel: sensorData.lightLevel,
  });
  const { weather, airQuality, loading } = useWeather(coords, {
    lightLevel: sensorData.lightLevel,
    riskLevel,
  });

  const lightLabel = sensorData.lightLevel === null ? '--' : `${Math.round(sensorData.lightLevel)} lx`;
  const stability = Math.max(0, 100 - Math.round(sensorData.motionIntensity * 18));

  return (
    <SafeAreaView style={globalStyles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View>
          <Text style={styles.kicker}>Sistema inteligente</Text>
          <Text style={styles.title}>Seguranca</Text>
        </View>

        <GlassCard style={styles.riskCard}>
          <View style={styles.riskHeader}>
            <View>
              <Text style={styles.riskEyebrow}>Nivel atual</Text>
              <Text style={styles.riskTitle}>Monitoramento ativo</Text>
            </View>
            <RiskIndicator level={riskLevel} />
          </View>
          <Text style={styles.riskCopy}>
            {sensorData.impactDetected
              ? 'Impacto forte detectado. Verifique sua estabilidade.'
              : 'Sensores estao acompanhando luz, movimento e ambiente.'}
          </Text>
        </GlassCard>

        <View style={styles.metricGrid}>
          <MetricCard accent={colors.warning} icon="sunny-outline" label="Luminosidade" value={lightLabel} />
          <MetricCard accent={colors.success} icon="body-outline" label="Estabilidade" value={`${stability}%`} />
        </View>

        <WeatherCard airQuality={airQuality} loading={loading} weather={weather} />

        <GlassCard style={styles.alertList}>
          <Text style={styles.listTitle}>Alertas</Text>
          <View style={styles.alertItem}>
            <View style={[styles.alertDot, { backgroundColor: colors.success }]} />
            <Text style={styles.alertText}>GPS e sensores preparados para a corrida.</Text>
          </View>
          <View style={styles.alertItem}>
            <View style={[styles.alertDot, { backgroundColor: sensorData.lightLevel !== null && sensorData.lightLevel < 15 ? colors.warning : colors.success }]} />
            <Text style={styles.alertText}>
              {sensorData.lightLevel !== null && sensorData.lightLevel < 15
                ? 'Ambiente com pouca luz. Aumente a atencao.'
                : 'Luminosidade dentro de uma faixa segura.'}
            </Text>
          </View>
          <View style={styles.alertItem}>
            <View style={[styles.alertDot, { backgroundColor: sensorData.impactDetected ? colors.danger : colors.success }]} />
            <Text style={styles.alertText}>
              {sensorData.impactDetected ? 'Movimento brusco identificado.' : 'Nenhum impacto forte detectado.'}
            </Text>
          </View>
        </GlassCard>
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
  riskCard: {
    gap: spacing.md,
  },
  riskHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  riskEyebrow: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  riskTitle: {
    color: colors.textPrimary,
    fontSize: 20,
    fontWeight: '900',
    marginTop: spacing.xs,
  },
  riskCopy: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 21,
  },
  metricGrid: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  alertList: {
    gap: spacing.md,
  },
  listTitle: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '900',
  },
  alertItem: {
    alignItems: 'center',
    backgroundColor: colors.overlay,
    borderRadius: radius.md,
    flexDirection: 'row',
    gap: spacing.sm,
    padding: spacing.md,
  },
  alertDot: {
    borderRadius: radius.full,
    height: 10,
    width: 10,
  },
  alertText: {
    color: colors.textSecondary,
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
});
