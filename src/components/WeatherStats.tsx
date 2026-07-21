/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Wind, Navigation, Droplets, ThermometerSnowflake, CloudRain, Sun } from 'lucide-react';
import { CurrentWeather, DailyForecast } from '../types';

interface WeatherStatsProps {
  current: CurrentWeather;
  todayForecast: DailyForecast | undefined;
  humidity: number; // calculated from current hour index
  apparentTemp?: number;
}

export function WeatherStats({ current, todayForecast, humidity, apparentTemp }: WeatherStatsProps) {
  const windDir = current.winddirection;
  const maxWind = todayForecast?.windspeedMax || current.windspeed;
  const rainSum = todayForecast?.precipitationSum || 0;

  const stats = [
    {
      id: "stat-temp-range",
      title: "Today's Range",
      value: todayForecast ? `${Math.round(todayForecast.tempMin)}°C to ${Math.round(todayForecast.tempMax)}°C` : '--',
      subtitle: "Min / Max temperature",
      icon: <ThermometerSnowflake className="w-5 h-5 text-indigo-400" />,
      borderColor: "border-l-indigo-500",
    },
    {
      id: "stat-feels-like",
      title: "Feels Like",
      value: apparentTemp !== undefined ? `${Math.round(apparentTemp)}°C` : `${Math.round(current.temperature)}°C`,
      subtitle: "Apparent temperature",
      icon: <Sun className="w-5 h-5 text-amber-400" />,
      borderColor: "border-l-amber-500",
    },
    {
      id: "stat-wind",
      title: "Wind & Direction",
      value: `${Math.round(current.windspeed)} km/h`,
      subtitle: `Gusts up to ${Math.round(maxWind)} km/h`,
      icon: (
        <div className="relative">
          <Wind className="w-5 h-5 text-teal-400" />
          <Navigation
            className="w-3 h-3 text-teal-300 absolute -top-1 -right-1 transition-transform duration-500"
            style={{ transform: `rotate(${windDir}deg)` }}
          />
        </div>
      ),
      borderColor: "border-l-teal-500",
    },
    {
      id: "stat-precipitation",
      title: "Precipitation",
      value: `${rainSum.toFixed(1)} mm`,
      subtitle: "Total expected sum today",
      icon: <CloudRain className="w-5 h-5 text-blue-400" />,
      borderColor: "border-l-blue-500",
    },
    {
      id: "stat-humidity",
      title: "Humidity",
      value: `${Math.round(humidity)}%`,
      subtitle: "Relative atmospheric humidity",
      icon: <Droplets className="w-5 h-5 text-purple-400" />,
      borderColor: "border-l-purple-500",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4" id="weather-stats-grid">
      {stats.map((stat) => (
        <div
          key={stat.id}
          id={stat.id}
          className={`p-4 rounded-3xl glass-panel border-l-4 ${stat.borderColor} flex flex-col justify-between shadow-lg hover:bg-slate-800/60 hover:scale-[1.02] transition-all duration-300`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              {stat.title}
            </span>
            <div className="p-1.5 bg-slate-900/50 rounded-xl border border-white/5">
              {stat.icon}
            </div>
          </div>
          <div className="mt-4">
            <div className="text-xl md:text-2xl font-black text-white tracking-tight">
              {stat.value}
            </div>
            <p className="text-[10px] md:text-xs text-slate-400 mt-1 font-medium truncate">
              {stat.subtitle}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
