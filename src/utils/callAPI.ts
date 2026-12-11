export async function getWeatherData(city: string) {
  const urlCd = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;
  const responseCd = await fetch(urlCd);
  if (!responseCd.ok) throw new Error("Server error. please try again.");
  const dataCd = await responseCd.json();
  if (!dataCd.results) throw new Error("City not found. please try again.");
  const coordinates = dataCd.results[0];

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${coordinates.latitude}&longitude=${coordinates.longitude}`
    + `&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,is_day,wind_speed_10m`
    + `&hourly=temperature_2m,apparent_temperature,relative_humidity_2m,dew_point_2m,uv_index,wind_speed_10m,weather_code,is_day`
    + `&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,uv_index_max,wind_speed_10m_max,sunrise,sunset`
    + `&forecast_days=7&timezone=auto`;

  const response = await fetch(url);
  if (!response.ok) throw new Error("Server error. please try again.");
  const data = await response.json();
  return data;
}


