import { httpClient } from './httpClient';
import { demoWeather } from '../../utils/mockData';

const WEATHER_URL = 'https://api.openweathermap.org/data/2.5/weather';

export async function getCurrentWeather(coords) {
  const apiKey = process.env.EXPO_PUBLIC_OPENWEATHER_API_KEY;

  if (!apiKey || !coords?.latitude || !coords?.longitude) {
    return demoWeather;
  }

  try {
    const { data } = await httpClient.get(WEATHER_URL, {
      params: {
        lat: coords.latitude,
        lon: coords.longitude,
        appid: apiKey,
        units: 'metric',
        lang: 'pt_br',
      },
    });

    return {
      temp: Math.round(data.main?.temp ?? demoWeather.temp),
      humidity: data.main?.humidity ?? demoWeather.humidity,
      condition: data.weather?.[0]?.description ?? demoWeather.condition,
      wind: Math.round((data.wind?.speed ?? 0) * 3.6),
      rain: data.rain?.['1h'] ?? 0,
      uvIndex: demoWeather.uvIndex,
      source: 'openweather',
    };
  } catch (error) {
    return {
      ...demoWeather,
      error: 'Nao foi possivel atualizar o clima agora.',
    };
  }
}
