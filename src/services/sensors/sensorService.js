import * as Sensors from 'expo-sensors';

const { Accelerometer, Gyroscope, LightSensor, Pedometer } = Sensors;

export function configureSensorIntervals() {
  Accelerometer?.setUpdateInterval?.(100);
  Gyroscope?.setUpdateInterval?.(150);
  LightSensor?.setUpdateInterval?.(500);
}

export function subscribeToMotionSensors({ onAccelerometer, onGyroscope, onLight }) {
  configureSensorIntervals();

  const subscriptions = [];

  if (Accelerometer?.addListener) {
    subscriptions.push(Accelerometer.addListener(onAccelerometer));
  }

  if (Gyroscope?.addListener) {
    subscriptions.push(Gyroscope.addListener(onGyroscope));
  }

  if (LightSensor?.addListener) {
    subscriptions.push(LightSensor.addListener(onLight));
  }

  return () => {
    subscriptions.forEach((subscription) => subscription?.remove?.());
  };
}

export async function watchSteps(onUpdate) {
  const isAvailable = await Pedometer?.isAvailableAsync?.();

  if (!isAvailable || !Pedometer?.watchStepCount) {
    return {
      available: false,
      subscription: null,
    };
  }

  const subscription = Pedometer.watchStepCount(onUpdate);

  return {
    available: true,
    subscription,
  };
}
