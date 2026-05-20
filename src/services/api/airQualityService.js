import { httpClient } from './httpClient';
import { demoAirQuality } from '../../utils/mockData';

const AIR_QUALITY_URL = 'https://api.openaq.org/v3/latest';

function mapAirQuality(results = []) {
  const measurements = results[0]?.measurements ?? [];
  const findParameter = (parameter) => measurements.find((item) => item.parameter === parameter)?.value ?? null;

  const pm25 = findParameter('pm25') ?? demoAirQuality.pm25;
  const pm10 = findParameter('pm10') ?? demoAirQuality.pm10;

  return {
    pm25,
    pm10,
    ozone: findParameter('o3') ?? demoAirQuality.ozone,
    co2: findParameter('co2'),
    label: pm25 > 25 || pm10 > 50 ? 'Moderada' : 'Boa',
    source: 'openaq',
  };
}

export async function getAirQuality(coords) {
  if (!coords?.latitude || !coords?.longitude) {
    return demoAirQuality;
  }

  try {
    const { data } = await httpClient.get(AIR_QUALITY_URL, {
      params: {
        coordinates: `${coords.latitude},${coords.longitude}`,
        radius: 10000,
        limit: 1,
      },
    });

    return mapAirQuality(data.results);
  } catch (error) {
    return {
      ...demoAirQuality,
      error: 'Nao foi possivel atualizar a qualidade do ar agora.',
    };
  }
}
