const API_KEY = process.env.EXPO_PUBLIC_OPENWEATHER_API_KEY || '';

export async function getWeatherByCity(city) {
  if (!city || !city.trim()) {
    throw new Error('City name is required');
  }
  if (!API_KEY) {
    throw new Error('OpenWeatherMap API key is missing');
  }

  const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city.trim())}` +
    `&appid=${API_KEY}&units=metric`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('City not found or weather service unavailable');
  }

  const data = await response.json();
  const temperature = data.main?.temp;
  const humidity = data.main?.humidity;
  if (!Number.isFinite(temperature) || !Number.isFinite(humidity)) {
    throw new Error('Weather service returned incomplete temperature or humidity data');
  }

  const condition = data.weather?.[0]?.main || 'Unknown';
  const rainChance = condition === 'Rain' || condition === 'Thunderstorm'
    ? 80
    : condition === 'Drizzle' || condition === 'Clouds'
      ? 45
      : 10;

  return {
    temperature: Math.round(temperature),
    humidity: Math.round(humidity),
    rainfallChance: rainChance,
    windSpeed: Math.round((data.wind?.speed ?? 0) * 3.6),
    condition,
  };
}
