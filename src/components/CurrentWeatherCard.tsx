/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Star, MapPin, Wind, Sun, Moon, CloudSun, Calendar } from 'lucide-react';
import { WeatherData } from '../types';
import { getWeatherCodeDetails } from '../utils/weatherUtils';
import { WeatherIcon } from './WeatherIcon';

interface CurrentWeatherCardProps {
  weather: WeatherData;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export function CurrentWeatherCard({ weather, isFavorite, onToggleFavorite }: CurrentWeatherCardProps) {
  const { city, current } = weather;
  const isDay = current.is_day === 1;
  const details = getWeatherCodeDetails(current.weathercode, isDay);

  const formattedDate = new Date().toLocaleDateString([], {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div
      id="current-weather-card"
      className={`relative rounded-3xl overflow-hidden border shadow-md hover:shadow-lg transition-all duration-300 bg-gradient-to-br ${details.gradient} p-6 md:p-8 text-white`}
    >
      {/* Dynamic atmospheric effect overlays */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent to-black/15 pointer-events-none"></div>

      <div className="relative z-10 flex flex-col md:flex-row justify-between gap-6">
        {/* Left column: Location & Date & Temp */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="bg-white/15 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold tracking-wide flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {formattedDate}
            </span>
            {isDay ? (
              <span className="bg-amber-400/25 backdrop-blur-md text-amber-100 border border-amber-300/20 px-3 py-1 rounded-full text-xs font-bold tracking-wide flex items-center gap-1">
                <Sun className="w-3.5 h-3.5 animate-spin-slow" />
                Daylight
              </span>
            ) : (
              <span className="bg-indigo-900/35 backdrop-blur-md text-indigo-200 border border-indigo-700/20 px-3 py-1 rounded-full text-xs font-bold tracking-wide flex items-center gap-1">
                <Moon className="w-3.5 h-3.5" />
                Nighttime
              </span>
            )}
          </div>

          <div>
            <div className="flex items-center gap-2">
              <MapPin className="w-6 h-6 text-white/80" />
              <h1 className="text-2xl md:text-3xl font-black tracking-tight drop-shadow-sm truncate max-w-xs md:max-w-md">
                {city.name}
              </h1>
              <button
                id="bookmark-favorite-btn"
                onClick={onToggleFavorite}
                title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                className="ml-2 p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 transition active:scale-95"
              >
                <Star
                  className={`w-5 h-5 transition-colors ${
                    isFavorite ? 'fill-amber-400 text-amber-400' : 'text-white'
                  }`}
                />
              </button>
            </div>
            <p className="text-xs md:text-sm text-white/80 font-bold mt-1 pl-8">
              {city.admin1 ? `${city.admin1}, ` : ''}
              {city.country}
            </p>
          </div>

          <div className="flex items-baseline gap-1.5 pt-2">
            <span className="text-6xl md:text-7xl font-black tracking-tighter drop-shadow-md">
              {Math.round(current.temperature)}
            </span>
            <span className="text-3xl md:text-4xl font-extrabold text-white/95">°C</span>
          </div>
        </div>

        {/* Right column: Large Weather Icon & Condition */}
        <div className="flex flex-col items-center md:items-end justify-between text-center md:text-right shrink-0">
          <div className="relative p-6 rounded-3xl bg-white/10 backdrop-blur-md border border-white/15 shadow-2xs hover:scale-105 transition duration-300">
            <WeatherIcon name={details.iconName} className="w-20 h-20 text-white drop-shadow-md" />
          </div>

          <div className="mt-4 md:mt-0">
            <div className="text-lg md:text-xl font-bold tracking-tight text-white drop-shadow-xs">
              {details.label}
            </div>
            <div className="text-xs text-white/70 font-semibold mt-1 flex items-center gap-1 justify-center md:justify-end">
              <Wind className="w-3.5 h-3.5" />
              <span>Wind {current.windspeed} km/h</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
