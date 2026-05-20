export function getRiskColor(riskLevel, colors) {
  if (riskLevel === 'high') {
    return colors.danger;
  }

  if (riskLevel === 'medium') {
    return colors.warning;
  }

  return colors.success;
}

export function getRiskLabel(riskLevel) {
  if (riskLevel === 'high') {
    return 'Risco alto';
  }

  if (riskLevel === 'medium') {
    return 'Atencao';
  }

  return 'Seguro';
}

export function calculateMotionIntensity(acceleration) {
  if (!acceleration) {
    return 0;
  }

  const { x = 0, y = 0, z = 0 } = acceleration;
  return Math.sqrt(x * x + y * y + z * z);
}

export function detectImpact(acceleration, threshold = 2.8) {
  return calculateMotionIntensity(acceleration) >= threshold;
}

export function calculateRiskLevel({ acceleration, lightLevel, airQuality, weather }) {
  let riskPoints = 0;

  if (detectImpact(acceleration)) {
    riskPoints += 3;
  }

  if (typeof lightLevel === 'number' && lightLevel < 15) {
    riskPoints += 2;
  }

  if ((airQuality?.pm25 ?? 0) > 25 || (airQuality?.pm10 ?? 0) > 50) {
    riskPoints += 2;
  }

  if ((weather?.rain ?? 0) > 0) {
    riskPoints += 1;
  }

  if (riskPoints >= 4) {
    return 'high';
  }

  if (riskPoints >= 2) {
    return 'medium';
  }

  return 'low';
}
