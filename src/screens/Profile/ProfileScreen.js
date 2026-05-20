import { Ionicons } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { GlassCard } from '../../components/cards/GlassCard';
import { GoalCard } from '../../components/cards/GoalCard';
import { MetricCard } from '../../components/cards/MetricCard';
import { colors, radius, spacing, typography } from '../../constants/theme';
import { useRun } from '../../context/RunContext';
import { useSensorData } from '../../context/SensorContext';
import { useUser } from '../../context/UserContext';
import { globalStyles } from '../../styles/globalStyles';
import { formatDistance } from '../../utils/formatters';

export function ProfileScreen() {
  const { user } = useUser();
  const { history } = useRun();
  const { steps } = useSensorData();
  const totalDistance = history.reduce((total, activity) => total + activity.distance, 0);
  const bestScore = history.reduce((best, activity) => Math.max(best, activity.runScore ?? 0), 0);

  return (
    <SafeAreaView style={globalStyles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View>
          <Text style={styles.kicker}>Conta</Text>
          <Text style={styles.title}>Perfil</Text>
        </View>

        <GlassCard style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user.name.slice(0, 2).toUpperCase()}</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.name}>{user.name}</Text>
            <Text style={styles.subtitle}>Modo escuro premium - React Native + Expo</Text>
          </View>
        </GlassCard>

        <View style={styles.metricGrid}>
          <MetricCard icon="trophy-outline" label="Melhor score" value={bestScore || '--'} />
          <MetricCard accent={colors.success} icon="trail-sign-outline" label="Total" value={formatDistance(totalDistance)} />
        </View>

        <GoalCard current={steps} label="Meta de passos" target={user.dailyGoal} />

        <GlassCard style={styles.settingsCard}>
          <Text style={styles.sectionTitle}>Configuracoes</Text>
          <ProfileRow icon="body-outline" label="Peso base" value={`${user.weight} kg`} />
          <ProfileRow icon="flag-outline" label="Meta semanal" value={formatDistance(user.weeklyGoal)} />
          <ProfileRow icon="moon-outline" label="Tema" value="Dark" />
        </GlassCard>
      </ScrollView>
    </SafeAreaView>
  );
}

function ProfileRow({ icon, label, value }) {
  return (
    <View style={styles.profileRow}>
      <View style={styles.rowIcon}>
        <Ionicons color={colors.primaryLight} name={icon} size={18} />
      </View>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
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
  profileCard: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.md,
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    height: 64,
    justifyContent: 'center',
    width: 64,
  },
  avatarText: {
    color: colors.white,
    fontSize: 20,
    fontWeight: '900',
  },
  profileInfo: {
    flex: 1,
  },
  name: {
    color: colors.textPrimary,
    fontSize: 20,
    fontWeight: '900',
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 13,
    lineHeight: 19,
    marginTop: spacing.xs,
  },
  metricGrid: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  settingsCard: {
    gap: spacing.md,
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '900',
  },
  profileRow: {
    alignItems: 'center',
    borderTopColor: colors.border,
    borderTopWidth: 1,
    flexDirection: 'row',
    gap: spacing.md,
    paddingTop: spacing.md,
  },
  rowIcon: {
    alignItems: 'center',
    backgroundColor: colors.overlay,
    borderRadius: radius.full,
    height: 34,
    justifyContent: 'center',
    width: 34,
  },
  rowLabel: {
    color: colors.textSecondary,
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
  },
  rowValue: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: '800',
  },
});
