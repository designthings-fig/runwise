import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { MetricCard } from '../../components/cards/MetricCard';
import { LiveDot } from '../../components/indicators/LiveDot';
import { SafetyCheckModal } from '../../components/modals/SafetyCheckModal';
import { RouteMap } from '../../components/maps/RouteMap';
import { colors, radius, spacing, typography } from '../../constants/theme';
import { useRun } from '../../context/RunContext';
import { useSensorData } from '../../context/SensorContext';
import { useLocation } from '../../hooks/useLocation';
import { globalStyles } from '../../styles/globalStyles';
import { formatDistance, formatDuration, formatPace, formatSpeed } from '../../utils/formatters';

export function RunScreen() {
  const {
    status,
    isRunning,
    isPaused,
    metrics,
    startRun,
    pauseRun,
    finishRun,
    updatePosition,
    updateSteps,
  } = useRun();
  const { steps, impactDetected, pedometerAvailable } = useSensorData();
  const [safetyModalVisible, setSafetyModalVisible] = useState(false);
  const { coords, route, speed, error } = useLocation({
    enabled: isRunning,
    onPosition: updatePosition,
  });

  useEffect(() => {
    if (isRunning) {
      updateSteps(steps);
    }
  }, [isRunning, steps, updateSteps]);

  useEffect(() => {
    if (isRunning && impactDetected) {
      setSafetyModalVisible(true);
    }
  }, [impactDetected, isRunning]);

  const hasStarted = status !== 'idle';

  return (
    <SafeAreaView style={globalStyles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.kicker}>Corrida em tempo real</Text>
            <Text style={styles.title}>{isRunning ? 'Em movimento' : isPaused ? 'Pausada' : 'Pronta'}</Text>
          </View>
          <LiveDot active={isRunning} label={pedometerAvailable === false ? 'GPS' : 'Sensores'} />
        </View>

        <View style={styles.hero}>
          <Text style={styles.timer}>{formatDuration(metrics.duration)}</Text>
          <Text style={styles.heroLabel}>tempo ativo</Text>
          <Text style={styles.speed}>{formatSpeed(speed || metrics.averageSpeed)}</Text>
        </View>

        <RouteMap compact coords={coords} route={route.length ? route : metrics.route} />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <View style={styles.metricGrid}>
          <MetricCard compact icon="navigate-outline" label="Distancia" value={formatDistance(metrics.distance)} />
          <MetricCard compact accent={colors.success} icon="footsteps-outline" label="Passos" value={metrics.steps} />
        </View>
        <View style={styles.metricGrid}>
          <MetricCard compact accent={colors.warning} icon="flame-outline" label="Calorias" value={metrics.calories} />
          <MetricCard compact accent={colors.primaryLight} icon="speedometer-outline" label="Pace" value={formatPace(metrics.averageSpeed)} />
        </View>

        <View style={styles.actions}>
          {!hasStarted ? (
            <PrimaryButton icon="play" label="Iniciar" onPress={startRun} />
          ) : (
            <>
              <Pressable onPress={pauseRun} style={styles.secondaryButton}>
                <Ionicons color={colors.textPrimary} name={isPaused ? 'play-outline' : 'pause-outline'} size={22} />
                <Text style={styles.secondaryLabel}>{isPaused ? 'Retomar' : 'Pausar'}</Text>
              </Pressable>
              <PrimaryButton icon="stop-circle-outline" label="Finalizar" onPress={finishRun} variant="danger" />
            </>
          )}
        </View>
      </ScrollView>

      <SafetyCheckModal
        onConfirm={() => setSafetyModalVisible(false)}
        onEmergency={() => setSafetyModalVisible(false)}
        visible={safetyModalVisible}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: {
    ...globalStyles.content,
    paddingTop: spacing.md,
    paddingBottom: 110,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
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
  hero: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.xl,
  },
  timer: {
    color: colors.textPrimary,
    fontSize: 56,
    fontWeight: '900',
  },
  heroLabel: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  speed: {
    color: colors.primaryLight,
    fontSize: 22,
    fontWeight: '800',
    marginTop: spacing.md,
  },
  error: {
    color: colors.warning,
    fontSize: 13,
  },
  metricGrid: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  actions: {
    gap: spacing.md,
  },
  secondaryButton: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.full,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.sm,
    justifyContent: 'center',
    minHeight: 56,
    paddingHorizontal: spacing.lg,
  },
  secondaryLabel: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '800',
  },
});
