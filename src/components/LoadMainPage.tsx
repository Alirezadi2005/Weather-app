import { Link } from "react-router";
import { getWeatherCodeData } from "../utils/weatherCodeData";
import type { Weather } from "../types/weatherAPIType";
import { LoadDailyForcast } from "./LoadDailyForcast";
import { LoadHourlyForcast } from "./LoadHourlyForcast";

interface Props { result: Weather, city: string };

export function LoadMainPage({ result, city }: Props) {
  const currentHour = result.current.time.slice(0, 13) + ":00";
  const startHour = result.hourly.time.indexOf(currentHour);

  return (
    <>
      <div className="main-data-container">
        <div className="name-container">
          <p data-testid="city-name" className="name">
            {city}
          </p>
        </div>
        <div className="temperature-container">
          <p data-testid="city-temp" className="temperature">
            {Math.round(result.current.temperature_2m)} &#176;C
          </p>
        </div>
        <div className="weather-container">
          <p data-testid="city-weather" className="weather">
            {getWeatherCodeData(result.current.weather_code, result.current.is_day).text}
          </p>
          <div className="weather-icon-container">
            <p className="weather-icon">
              {getWeatherCodeData(result.current.weather_code, result.current.is_day).icon}
            </p>
          </div>
        </div>
        <div className="apparent-temperature-container">
          <p data-testid="city-apparent-temp" className="apparent-temperature">
            feels like: {Math.round(result.current.apparent_temperature)} &#176;C
          </p>
        </div>
      </div>

      <div className="daily-forcast-container">
        <div className="daily-forcast">
          <LoadHourlyForcast result={result} startHour={startHour} />
        </div>
      </div>

      <div className="additional-data-container">
        <div className="uv-index-container">
          <p data-testid="city-uv-index" className="uv-index">
            UV index: {result.hourly.uv_index[startHour]}
          </p>
        </div>
        <div className="humidity-container">
          <p data-testid="city-humidity" className="humidity">
            Humidity: {result.current.relative_humidity_2m} %
          </p>
        </div>
        <div className="wind-container">
          <p data-testid="city-wind" className="wind">
            Wind: {result.current.wind_speed_10m} km/h
          </p>
        </div>
        <div className="dew-point-container">
          <p data-testid="city-dew-point" className="dew-point">
            Dew point: {result.hourly.dew_point_2m[startHour]} &#176;C
          </p>
        </div>
      </div>

      <div className="weekly-forcast-container">
        <div className="weekly-container">
          <LoadDailyForcast result={result} />
        </div>
      </div>

      <div className="return-link-container">
        <Link className="return-link" to="/">
          return to home page
        </Link>
      </div>
    </>
  )
}

