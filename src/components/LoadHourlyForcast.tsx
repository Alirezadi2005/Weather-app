import { getWeatherCodeData } from "../utils/weatherCodeData";
import type { Weather } from "../types/weatherAPIType";

interface Props { result: Weather, startHour: number };

export function LoadHourlyForcast({ result, startHour }: Props ) {
  const hours = [];
  for (let i = startHour; i < startHour + 24; i++) {
    hours.push({
      time: result.hourly.time[i].slice(11, 16),
      temperature: result.hourly.temperature_2m[i],
      weather: getWeatherCodeData(result.hourly.weather_code[i], result.hourly.is_day[i])
    });
  }

  return (
    <>
      {hours.map((hourData, index) => (
        <div className="hourly-forcast-container" key={index}>
          <p className="hourly-time">
            {hourData.time}
          </p>
          <p className="hourly-icon">
            {hourData.weather.icon}
          </p>
          <p className="hourly-temperature">
            {Math.round(hourData.temperature)} &#176;C
          </p>
          <p className="hourly-weather">
            {hourData.weather.text}
          </p>
        </div>
      ))}
    </>
  )
}