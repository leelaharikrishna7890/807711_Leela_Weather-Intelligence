/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CalendarDays, CloudRain, ShieldCheck } from 'lucide-react';
import { DailyForecast } from '../types';
import { getWeatherCodeDetails } from '../utils/weatherUtils';
import { WeatherIcon } from './WeatherIcon';

interface WeeklyForecastProps {
  daily: DailyForecast[];
}

export function WeeklyForecast({ daily }: WeeklyForecastProps) {
  // Find global min & max temp across all 7 days to size the relative slider bar
  const maxTemps = daily.map(d => d.tempMax);
  const minTemps = daily.map(d => d.tempMin);
  const globalMax = Math.max(...maxTemps);
  const globalMin = Math.min(...minTemps);
  const globalRange = globalMax - globalMin || 1;

  const formatDate = (dateStr: string, index: number) => {
    const date = new Date(dateStr);
    if (index === 0) return { day: 'Today', date: date.toLocaleDateString([], { month: 'short', day: 'numeric' }) };
    if (index === 1) return { day: 'Tomorrow', date: date.toLocaleDateString([], { month: 'short', day: 'numeric' }) };
    
    return {
      day: date.toLocaleDateString([], { weekday: 'long' }),
      date: date.toLocaleDateString([], { month: 'short', day: 'numeric' })
    };
  };

  return (
    <div className="glass-panel rounded-3xl border border-slate-800/80 shadow-xl p-6" id="weekly-forecast-container">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-indigo-500/15 text-indigo-400 rounded-xl border border-indigo-500/10">
          <CalendarDays className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-black text-white text-lg tracking-tight">7-Day Forecast</h3>
          <p className="text-xs text-slate-400 font-semibold mt-0.5">Daily temperature extremes and weather progressions</p>
        </div>
      </div>

      <div className="space-y-4" id="weekly-days-list">
        {daily.map((day, index) => {
          const { day: dayName, date: dateFormatted } = formatDate(day.date, index);
          const details = getWeatherCodeDetails(day.weathercode);

          // Calculate percentage slider range
          const leftPercent = ((day.tempMin - globalMin) / globalRange) * 100;
          const rightPercent = ((day.tempMax - globalMin) / globalRange) * 100;
          const widthPercent = rightPercent - leftPercent;

          return (
            <div
              key={day.date}
              id={`weekly-day-${index}`}
              className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl border border-slate-800/60 bg-slate-900/10 hover:bg-slate-900/30 hover:border-slate-700/50 transition-all duration-300 gap-4"
            >
              {/* Date & Day */}
              <div className="flex items-center gap-4 sm:w-1/4">
                <div className="text-center sm:text-left">
                  <div className="font-bold text-slate-200 text-sm md:text-base leading-tight">
                    {dayName}
                  </div>
                  <div className="text-xs text-slate-400 font-semibold mt-0.5">
                    {dateFormatted}
                  </div>
                </div>
              </div>

              {/* Weather Status Badge */}
              <div className="flex items-center gap-3 sm:w-1/4">
                <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300">
                  <WeatherIcon name={details.iconName} className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <div className="font-semibold text-slate-300 text-sm">
                    {details.label}
                  </div>
                  {day.precipitationSum !== undefined && day.precipitationSum > 0 && (
                    <div className="flex items-center gap-1 text-[10px] text-blue-400 font-bold mt-0.5">
                      <CloudRain className="w-3 h-3" />
                      <span>{day.precipitationSum.toFixed(1)} mm</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Temperature Range Slider */}
              <div className="flex items-center gap-3 flex-1 sm:w-2/4 justify-end">
                <span className="text-xs font-bold text-slate-400 w-8 text-right">
                  {Math.round(day.tempMin)}°
                </span>
                
                {/* Custom sliding bar indicator */}
                <div className="relative h-2 bg-slate-950 rounded-full flex-1 max-w-[160px] overflow-hidden">
                  <div
                    className="absolute h-full rounded-full bg-gradient-to-r from-sky-400 to-amber-400"
                    style={{
                      left: `${leftPercent}%`,
                      width: `${Math.max(8, widthPercent)}%`,
                    }}
                  ></div>
                </div>

                <span className="text-xs font-bold text-slate-200 w-8 text-left">
                  {Math.round(day.tempMax)}°
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
