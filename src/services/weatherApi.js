const BASE_URL = "https://api.openweathermap.org/data/2.5";

export async function fetchWeather(city, unit) {
  const res = await fetch(
    `${BASE_URL}/weather?q=${city}&units=${unit}&appid=${import.meta.env.VITE_WEATHER_KEY}`,
  );
  return res.json();
}
