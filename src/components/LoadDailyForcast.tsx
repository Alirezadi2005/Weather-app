import { getWeatherCodeData } from "../utils/weatherCodeData";
import type { Weather } from "../types/weatherAPIType";

interface Props { result: Weather }

export function LoadDailyForcast({ result }: Props) {
  const days = [];

  for (let i = 0; i < 7; i++) {
    const date = new Date(result.daily.time[i]);
    const weekday = date.toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" });
    days.push({
      time: result.daily.time[i],
      weekday,
      temperature: result.daily.temperature_2m_max[i],
      weather: result.daily.weather_code[i]
    });
  }

  return (
    <>
      {days.map((dayData, index) => (
        <div className="daily-container" key={index}>
          <div className="daily-day-container">
            <p>
              {dayData.weekday}
            </p>
          </div>
          < div className="daily-date-container" >
            <p>
              {dayData.time}
            </p>
          </div>
          < div className="daily-weather-container" >
            <p>
              {getWeatherCodeData(dayData.weather).text}
            </p>
          </div>
          < div className="daily-weather-icon-container" >
            <p className="daily-weather-icon" >
              {getWeatherCodeData(dayData.weather).icon}
            </p>
          </div>
          < div className="daily-temperature-container" >
            <p>
              {Math.round(dayData.temperature)} &#176;C
            </p>
          </div>
        </div>
      ))}
    </>
  )
}