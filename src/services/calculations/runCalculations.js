const EARTH_RADIUS_METERS = 6371000;

function toRadians(value) {
  return (value * Math.PI) / 180;
}

export function calculateDistanceBetween(start, end) {
  if (!start || !end) {
    return 0;
  }

  const latitudeDelta = toRadians(end.latitude - start.latitude);
  const longitudeDelta = toRadians(end.longitude - start.longitude);
  const latitudeStart = toRadians(start.latitude);
  const latitudeEnd = toRadians(end.latitude);

  const haversine =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(latitudeStart) * Math.cos(latitudeEnd) * Math.sin(longitudeDelta / 2) ** 2;

  return 2 * EARTH_RADIUS_METERS * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
}

export function calculateCalories({ distance = 0, weight = 70 }) {
  return Math.round((distance / 1000) * weight * 1.03);
}

export function calculateAverageSpeed(distance = 0, duration = 0) {
  if (!duration) {
    return 0;
  }

  return distance / duration;
}

export function calculateRunScore({ weather, airQuality, lightLevel, riskLevel }) {
  let score = 70;

  if (weather?.temp >= 16 && weather?.temp <= 27) {
    score += 10;
  }

  if (weather?.rain > 0) {
    score -= 10;
  }

  if ((airQuality?.pm25 ?? 0) > 25) {
    score -= 15;
  } else {
    score += 8;
  }

  if (typeof lightLevel === 'number' && lightLevel < 15) {
    score -= 10;
  }

  if (riskLevel === 'high') {
    score -= 18;
  }

  if (riskLevel === 'low') {
    score += 7;
  }

  return Math.max(0, Math.min(100, Math.round(score)));
}
