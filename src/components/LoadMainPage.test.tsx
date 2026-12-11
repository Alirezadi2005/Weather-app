import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { LoadMainPage } from './LoadMainPage';
import { getWeatherData } from '../utils/callAPI';
import { getWeatherCodeData } from '../utils/weatherCodeData';
import type { Weather } from '../types/weatherAPIType';

describe('load main page component test', () => {
  let city: string;
  let result: Weather;

  beforeEach( async () => {
    city = 'tehran';
    result = await getWeatherData(city);
  });
  it('shows page currectly', async () => {
    render(
      <MemoryRouter>
        <LoadMainPage result={result} city={city} />
      </MemoryRouter>
    );

    const currentHour = result.current.time.slice(0, 13) + ":00";
    const startHour = result.hourly.time.indexOf(currentHour);

    const cityName = await screen.findByTestId('city-name');
    const cityTemp = await screen.findByTestId('city-temp');
    const cityWeather = await screen.findByTestId('city-weather');
    const cityApparentTemp = await screen.findByTestId('city-apparent-temp');
    const cityWind = await screen.findByTestId('city-wind');
    const cityUvIndex = await screen.findByTestId('city-uv-index');
    const cityHumidity = await screen.findByTestId('city-humidity');
    const cityDewPoint = await screen.findByTestId('city-dew-point');

    expect(
      within(cityName)
        .getByText(city)
    ).toBeInTheDocument();
    expect(cityTemp).toHaveTextContent(String(Math.round(result.current.temperature_2m)));
    expect(cityWeather).toHaveTextContent(String(getWeatherCodeData(result.current.weather_code, result.current.is_day).text));
    expect(cityApparentTemp).toHaveTextContent(String(Math.round(result.current.apparent_temperature)));
    expect(cityWind).toHaveTextContent(String(result.current.wind_speed_10m));
    expect(cityDewPoint).toHaveTextContent(String(result.hourly.dew_point_2m[startHour]));
    expect(cityHumidity).toHaveTextContent(String(result.current.relative_humidity_2m));
    expect(cityUvIndex).toHaveTextContent(String(result.hourly.uv_index[startHour]));
  });
})