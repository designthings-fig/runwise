import { Modal, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '../../constants/theme';
import { PrimaryButton } from '../buttons/PrimaryButton';

export function SafetyCheckModal({ visible, onConfirm, onEmergency }) {
  return (
    <Modal animationType="fade" transparent visible={visible}>
      <View style={styles.backdrop}>
        <View style={styles.modal}>
          <Text style={styles.title}>Voce esta bem?</Text>
          <Text style={styles.body}>
            Um impacto forte foi detectado. Confirme seu estado para encerrar o alerta de seguranca.
          </Text>
          <View style={styles.actions}>
            <PrimaryButton label="Estou bem" icon="checkmark-circle-outline" onPress={onConfirm} variant="success" />
            <PrimaryButton label="Emergencia" icon="alert-circle-outline" onPress={onEmergency} variant="danger" />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.72)',
    flex: 1,
    justifyContent: 'center',
    padding: spacing.lg,
  },
  modal: {
    backgroundColor: colors.surfaceElevated,
    borderColor: colors.danger,
    borderRadius: radius.lg,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.lg,
    width: '100%',
  },
  title: {
    color: colors.textPrimary,
    fontSize: 24,
    fontWeight: '900',
  },
  body: {
    color: colors.textSecondary,
    fontSize: 15,
    lineHeight: 22,
  },
  actions: {
    gap: spacing.sm,
  },
});
