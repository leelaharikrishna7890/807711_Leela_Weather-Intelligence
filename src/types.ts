/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface City {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin1?: string; // State / Region
  country_code?: string;
  timezone?: string;
}

export interface CurrentWeather {
  temperature: number;
  windspeed: number;
  winddirection: number;
  weathercode: number;
  is_day: number;
  time: string;
}

export interface DailyForecast {
  date: string;
  weathercode: number;
  tempMax: number;
  tempMin: number;
  precipitationSum?: number;
  windspeedMax?: number;
}

export interface HourlyForecast {
  time: string;
  temperature: number;
  precipitationProbability: number;
  precipitation: number;
  weathercode: number;
}

export interface WeatherData {
  city: City;
  current: CurrentWeather;
  daily: DailyForecast[];
  hourly: HourlyForecast[];
  timezone: string;
}

export interface ActivitySuitability {
  name: string;
  icon: string;
  score: number; // 0 - 100
  status: 'Excellent' | 'Good' | 'Fair' | 'Poor';
  color: string;
  reason: string;
}

export interface WeatherInsights {
  clothing: {
    title: string;
    description: string;
    items: string[];
    necessities: string[];
  };
  alerts: {
    type: 'warning' | 'info' | 'success';
    title: string;
    message: string;
  }[];
  activities: ActivitySuitability[];
  bestTime?: {
    time: string;
    temp: number;
    description: string;
  };
}
