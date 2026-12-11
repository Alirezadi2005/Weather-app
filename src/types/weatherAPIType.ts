export interface Weather {
  current: {
    time: string,
    weather_code: number,
    is_day: number,
    apparent_temperature: number,
    temperature_2m: number,
    relative_humidity_2m: number,
    wind_speed_10m: number
  },
  hourly: {
    time: string[],
    temperature_2m: number[],
    weather_code: number[],
    is_day: number[],
    dew_point_2m: number[],
    uv_index: number[]
  },
  daily: {
    time: string[],
    temperature_2m_max: number[],
    weather_code: number[]
  }
}