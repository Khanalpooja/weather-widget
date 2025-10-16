// Simple WeatherAPI wrapper (Forecast + Current)
const API = 'https://api.weatherapi.com/v1';

export async function fetchWeather(q, days = 4) {
  console.log('Fetching weather for', q);
  const key = import.meta.env.VITE_WEATHER_API_KEY;
  if (!key) throw new Error('Missing VITE_WEATHER_API_KEY');

  const url = `${API}/forecast.json?key=${key}&q=${encodeURIComponent(q)}&days=${days}&aqi=no&alerts=no`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`WeatherAPI error: ${res.status}`);
  const json = await res.json();

  // Normalize a tiny slice of what we need
  const { location, current, forecast } = json;
  return {
    query: q,
    location: {
      name: location.name,
      region: location.region,
      country: location.country,
      tz: location.tz_id,
      lat: location.lat,
      lon: location.lon,
      localtime: location.localtime,
    },
    current: {
      temp_c: current.temp_c,
      temp_f: current.temp_f,
      condition: current.condition?.text,
      icon: current.condition?.icon,
      humidity: current.humidity,
      wind_kph: current.wind_kph,
      wind_dir: current.wind_dir,
      feelslike_c: current.feelslike_c,
      feelslike_f: current.feelslike_f,
    },
    forecastDays: (forecast?.forecastday || []).map(d => ({
      date: d.date,
      max_c: d.day?.maxtemp_c,
      max_f: d.day?.maxtemp_f,
      min_c: d.day?.mintemp_c,
      min_f: d.day?.mintemp_f,
      condition: d.day?.condition?.text,
      icon: d.day?.condition?.icon,
    })),
  };
}
