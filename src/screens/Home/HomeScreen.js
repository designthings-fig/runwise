import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { GoalCard } from '../../components/cards/GoalCard';
import { GlassCard } from '../../components/cards/GlassCard';
import { MetricCard } from '../../components/cards/MetricCard';
import { WeatherCard } from '../../components/cards/WeatherCard';
import { LiveDot } from '../../components/indicators/LiveDot';
import { RiskIndicator } from '../../components/indicators/RiskIndicator';
import { colors, gradients, radius, spacing, typography } from '../../constants/theme';
import { routes } from '../../constants/routes';
import { useRun } from '../../context/RunContext';
import { useSensorData } from '../../context/SensorContext';
import { useUser } from '../../context/UserContext';
import { useLocation } from '../../hooks/useLocation';
import { useWeather } from '../../hooks/useWeather';
import { calculateRiskLevel } from '../../services/calculations/riskService';
import { globalStyles } from '../../styles/globalStyles';
import { formatDistance } from '../../utils/formatters';

export function HomeScreen({ navigation }) {
  const { user } = useUser();
  const { history, startRun, metrics } = useRun();
  const sensorData = useSensorData();
  const { coords, loading: locationLoading } = useLocation();
  const riskLevel = calculateRiskLevel({
    acceleration: sensorData.acceleration,
    lightLevel: sensorData.lightLevel,
  });
  const { weather, airQuality, runScore, loading } = useWeather(coords, {
    lightLevel: sensorData.lightLevel,
    riskLevel,
  });

  const weeklyDistance = history.slice(0, 7).reduce((total, activity) => total + activity.distance, 0);
  const todaySteps = Math.max(sensorData.steps, metrics.steps);

  function handleStartRun() {
    startRun();
    navigation.navigate(routes.RUN);
  }

  return (
    <SafeAreaView style={globalStyles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.kicker}>RunWise</Text>
            <Text style={styles.greeting}>Bom treino, {user.name.split(' ')[0]}</Text>
          </View>
          <LiveDot active={!locationLoading} label="Tempo real" />
        </View>

        <LinearGradient colors={gradients.primary} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.scoreCard}>
          <View style={styles.scoreHeader}>
            <Text style={styles.scoreLabel}>Score de corrida</Text>
            <RiskIndicator compact level={riskLevel} />
          </View>
          <View style={styles.scoreRow}>
            <Text style={styles.scoreValue}>{runScore}</Text>
            <View style={styles.scoreTextWrap}>
              <Text style={styles.scoreTitle}>Condicao inteligente</Text>
              <Text style={styles.scoreCopy}>
                {runScore >= 80 ? 'Cenario forte para correr agora.' : 'Revise ambiente e intensidade antes de sair.'}
              </Text>
            </View>
          </View>
        </LinearGradient>

        <WeatherCard airQuality={airQuality} loading={loading} weather={weather} />

        <View style={styles.metricGrid}>
          <MetricCard accent={colors.success} icon="footsteps-outline" label="Passos hoje" value={todaySteps} />
          <MetricCard accent={colors.primaryLight} icon="map-outline" label="Semana" value={formatDistance(weeklyDistance)} />
        </View>

        <GoalCard current={todaySteps} label="Meta diaria" target={user.dailyGoal} />

        <GlassCard style={styles.insightCard}>
          <View style={styles.insightIcon}>
            <Ionicons color={colors.primaryLight} name="flash-outline" size={22} />
          </View>
          <View style={styles.insightText}>
            <Text style={styles.insightTitle}>Insight rapido</Text>
            <Text style={styles.insightCopy}>
              {airQuality?.pm25 > 25
                ? 'Qualidade do ar pede treino mais leve.'
                : 'Ambiente estavel para monitoramento em tempo real.'}
            </Text>
          </View>
        </GlassCard>

        <PrimaryButton icon="play" label="Iniciar corrida" onPress={handleStartRun} />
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
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  kicker: {
    color: colors.primaryLight,
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  greeting: {
    color: colors.textPrimary,
    fontSize: typography.heading,
    fontWeight: '900',
    marginTop: spacing.xs,
  },
  scoreCard: {
    borderRadius: radius.lg,
    gap: spacing.lg,
    padding: spacing.lg,
  },
  scoreHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  scoreLabel: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '800',
    opacity: 0.9,
    textTransform: 'uppercase',
  },
  scoreRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.lg,
  },
  scoreValue: {
    color: colors.white,
    fontSize: 64,
    fontWeight: '900',
  },
  scoreTextWrap: {
    flex: 1,
  },
  scoreTitle: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '900',
  },
  scoreCopy: {
    color: colors.white,
    fontSize: 14,
    lineHeight: 20,
    marginTop: spacing.xs,
    opacity: 0.86,
  },
  metricGrid: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  insightCard: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.md,
  },
  insightIcon: {
    alignItems: 'center',
    backgroundColor: 'rgba(96,165,250,0.15)',
    borderRadius: radius.full,
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  insightText: {
    flex: 1,
  },
  insightTitle: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '800',
  },
  insightCopy: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
    marginTop: spacing.xs,
  },
});
