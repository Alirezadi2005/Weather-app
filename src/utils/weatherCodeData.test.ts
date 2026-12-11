import { describe, it, expect } from 'vitest';
import { getWeatherCodeData } from './weatherCodeData';

describe('test get weather code data function', () => {
  it('test numbers', () => {
    expect(getWeatherCodeData(1)).toEqual({
      icon: '☀',
      text: 'Sunny'
    });

    expect(getWeatherCodeData(1, 0)).toEqual({
      icon: '☾',
      text: 'Moonlight'
    });

    const num = 1;
    expect(getWeatherCodeData(num, 0)).toEqual({
      icon: '☾',
      text: 'Moonlight'
    });

    expect(getWeatherCodeData(99)).toEqual({
      icon: '🌩',
      text: 'Stormy'
    });

    expect(getWeatherCodeData(4, 0)).toEqual({
      icon: '☁',
      text: 'Foggy'
    });

    expect(getWeatherCodeData(101)).toEqual({
      icon: undefined,
      text: undefined
    });
  });

  it('work with negative numbers and 0', () => {
    expect(getWeatherCodeData(0)).toEqual({
      icon: '☀',
      text: 'Sunny'
    });

    expect(getWeatherCodeData(-88)).toEqual({
      icon: '☀',
      text: 'Sunny'
    });
  });

  it('works with decimal numbers', () => {
    expect(getWeatherCodeData(0.005)).toEqual({
      icon: '☀',
      text: 'Sunny'
    });

    expect(getWeatherCodeData(1.00777707, 0)).toEqual({
      text: "Cloudy",
      icon: "☁"
    });

    expect(getWeatherCodeData(Math.round(3.00111), 0)).toEqual({
      text: "Cloudy",
      icon: "☁"
    });
  });
});