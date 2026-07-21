/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Clock, LineChart as ChartIcon, ListFilter, CloudRain, Sun, CalendarDays } from 'lucide-react';
import { HourlyForecast as HourlyType } from '../types';
import { getWeatherCodeDetails } from '../utils/weatherUtils';
import { WeatherIcon } from './WeatherIcon';

interface HourlyForecastProps {
  hourly: HourlyType[];
}

export function HourlyForecast({ hourly }: HourlyForecastProps) {
  const [activeTab, setActiveTab] = useState<'timeline' | 'chart'>('timeline');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Take next 24 hours of forecast
  const next24Hours = hourly.slice(0, 24);

  // Math for custom SVG chart
  const temps = next24Hours.map(h => h.temperature);
  const minTemp = Math.min(...temps);
  const maxTemp = Math.max(...temps);
  const tempRange = maxTemp - minTemp || 1;

  const svgWidth = 800;
  const svgHeight = 160;
  const paddingX = 40;
  const paddingY = 25;

  const getCoordinates = () => {
    const width = svgWidth - paddingX * 2;
    const height = svgHeight - paddingY * 2;
    const stepX = width / 23;

    return next24Hours.map((h, i) => {
      const x = paddingX + i * stepX;
      // Map temperature to Y coord (invert so higher temp is at top)
      const ratio = (h.temperature - minTemp) / tempRange;
      const y = svgHeight - paddingY - ratio * height;
      return { x, y, temp: h.temperature, prob: h.precipitationProbability, time: h.time };
    });
  };

  const coords = getCoordinates();

  // Create SVG path for temperature line
  let dPath = '';
  let areaPath = '';
  if (coords.length > 0) {
    dPath = `M ${coords[0].x} ${coords[0].y}`;
    coords.slice(1).forEach(c => {
      dPath += ` L ${c.x} ${c.y}`;
    });

    // For filled area under line
    areaPath = `${dPath} L ${coords[coords.length - 1].x} ${svgHeight - paddingY} L ${coords[0].x} ${svgHeight - paddingY} Z`;
  }

  const formatHour = (timeStr: string) => {
    const date = new Date(timeStr);
    return date.toLocaleTimeString([], { hour: 'numeric', hour12: true });
  };

  return (
    <div className="glass-panel rounded-3xl border border-slate-800/80 shadow-xl p-6" id="hourly-forecast-container">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-indigo-500/15 text-indigo-400 rounded-xl border border-indigo-500/10">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-black text-white text-lg tracking-tight">Hourly Planning</h3>
            <p className="text-xs text-slate-400 font-semibold mt-0.5">Detailed temperature & rain predictions for the next 24 hours</p>
          </div>
        </div>

        <div className="flex bg-slate-950/50 border border-slate-800 p-0.5 rounded-xl self-start sm:self-auto">
          <button
            id="hourly-tab-timeline"
            onClick={() => setActiveTab('timeline')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
              activeTab === 'timeline'
                ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <ListFilter className="w-3.5 h-3.5" />
            Timeline View
          </button>
          <button
            id="hourly-tab-chart"
            onClick={() => setActiveTab('chart')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
              activeTab === 'chart'
                ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <ChartIcon className="w-3.5 h-3.5" />
            Trend Chart
          </button>
        </div>
      </div>

      {activeTab === 'timeline' ? (
        <div className="relative overflow-x-auto scrollbar-hide -mx-6 px-6" id="hourly-timeline-scroll">
          <div className="flex gap-3 pb-2 min-w-max">
            {next24Hours.map((hour, index) => {
              const details = getWeatherCodeDetails(hour.weathercode);
              const isFirstToday = index === 0;
              const dateObj = new Date(hour.time);
              const isMidnight = dateObj.getHours() === 0;

              return (
                <div
                  key={hour.time}
                  id={`hourly-card-${index}`}
                  className={`w-24 p-3.5 rounded-2xl border flex flex-col items-center justify-between text-center transition-all duration-300 transform hover:-translate-y-1 ${
                    isFirstToday
                      ? 'bg-indigo-500/15 border-indigo-500/30 text-indigo-200 shadow-lg ring-1 ring-indigo-500/20'
                      : 'bg-slate-900/10 border-slate-800/60 hover:bg-slate-900/30 hover:border-slate-700/50 hover:shadow-lg text-slate-300'
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] font-bold tracking-wide uppercase text-slate-400">
                      {isFirstToday ? 'Now' : formatHour(hour.time)}
                    </span>
                    {isMidnight && (
                      <span className="text-[9px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded-md font-bold mt-1">
                        {dateObj.toLocaleDateString([], { month: 'short', day: 'numeric' })}
                      </span>
                    )}
                  </div>

                  <div className="my-4 relative">
                    <WeatherIcon
                      name={details.iconName}
                      className={`w-8 h-8 ${
                        isFirstToday ? 'text-indigo-400' : 'text-slate-400'
                      }`}
                    />
                    {hour.precipitationProbability > 0 && (
                      <div className="absolute -bottom-1 -right-2 flex items-center gap-0.5 bg-indigo-950 border border-indigo-800/60 text-indigo-300 text-[8px] font-extrabold px-1 py-0.2 rounded-full">
                        <CloudRain className="w-2 h-2 text-indigo-400 shrink-0" />
                        <span>{hour.precipitationProbability}%</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col items-center">
                    <span className="text-base font-black tracking-tight">
                      {Math.round(hour.temperature)}°C
                    </span>
                    <span className="text-[9px] text-slate-400 mt-0.5 font-bold truncate max-w-[80px]">
                      {details.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="relative overflow-x-auto" id="hourly-chart-container">
          <div className="min-w-[800px] select-none p-2">
            <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full h-auto overflow-visible">
              <defs>
                <linearGradient id="chartTempGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#818cf8" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#818cf8" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="barRainGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.1" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line
                x1={paddingX}
                y1={paddingY}
                x2={svgWidth - paddingX}
                y2={paddingY}
                className="stroke-slate-800/40"
                strokeWidth="1"
                strokeDasharray="4"
              />
              <line
                x1={paddingX}
                y1={(svgHeight - paddingY * 2) / 2 + paddingY}
                x2={svgWidth - paddingX}
                y2={(svgHeight - paddingY * 2) / 2 + paddingY}
                className="stroke-slate-800/40"
                strokeWidth="1"
                strokeDasharray="4"
              />
              <line
                x1={paddingX}
                y1={svgHeight - paddingY}
                x2={svgWidth - paddingX}
                y2={svgHeight - paddingY}
                className="stroke-slate-800"
                strokeWidth="1"
              />

              {/* Rain bars (rendered in background) */}
              {coords.map((c, i) => {
                const barWidth = 14;
                const barHeight = (c.prob / 100) * (svgHeight - paddingY * 2);
                const x = c.x - barWidth / 2;
                const y = svgHeight - paddingY - barHeight;

                return (
                  <g key={`rain-bar-${i}`}>
                    {c.prob > 0 && (
                      <rect
                        x={x}
                        y={y}
                        width={barWidth}
                        height={barHeight}
                        rx="3"
                        fill="url(#barRainGrad)"
                        className="transition-all duration-300"
                      />
                    )}
                  </g>
                );
              })}

              {/* Temperature Filled Area */}
              <path d={areaPath} fill="url(#chartTempGrad)" />

              {/* Temperature Line */}
              <path
                d={dPath}
                fill="none"
                className="stroke-indigo-400"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Coordinate circles & labels */}
              {coords.map((c, i) => {
                const isHovered = hoveredIndex === i;
                const showLabel = i % 3 === 0 || isHovered;
                const barHeight = (c.prob / 100) * (svgHeight - paddingY * 2);

                return (
                  <g key={`coord-point-${i}`} className="cursor-pointer">
                    {/* Hover vertical line */}
                    {isHovered && (
                      <line
                        x1={c.x}
                        y1={paddingY}
                        x2={c.x}
                        y2={svgHeight - paddingY}
                        className="stroke-indigo-500/40"
                        strokeWidth="1"
                        strokeDasharray="3"
                      />
                    )}

                    {/* Outer trigger zone */}
                    <rect
                      x={c.x - 15}
                      y={paddingY}
                      width="30"
                      height={svgHeight - paddingY * 2}
                      fill="transparent"
                      onMouseEnter={() => setHoveredIndex(i)}
                      onMouseLeave={() => setHoveredIndex(null)}
                    />

                    {/* Node Circle */}
                    <circle
                      cx={c.x}
                      cy={c.y}
                      r={isHovered ? 6 : 3.5}
                      className={`${
                        isHovered ? 'fill-indigo-400 stroke-slate-900' : 'fill-slate-900 stroke-indigo-400'
                      } transition-all duration-150`}
                      strokeWidth="2"
                    />

                    {/* Temp text */}
                    {showLabel && (
                      <text
                        x={c.x}
                        y={c.y - 10}
                        textAnchor="middle"
                        className="fill-slate-200 font-extrabold text-[11px]"
                      >
                        {Math.round(c.temp)}°
                      </text>
                    )}

                    {/* Rain text floating */}
                    {isHovered && c.prob > 0 && (
                      <text
                        x={c.x}
                        y={svgHeight - paddingY - barHeight - 6}
                        textAnchor="middle"
                        className="fill-indigo-300 font-bold text-[9px]"
                      >
                        {c.prob}% rain
                      </text>
                    )}

                    {/* X-axis labels (Hours) */}
                    {(i % 2 === 0) && (
                      <text
                        x={c.x}
                        y={svgHeight - 6}
                        textAnchor="middle"
                        className="fill-slate-400 font-semibold text-[10px]"
                      >
                        {formatHour(c.time)}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="flex items-center justify-center gap-6 mt-2 text-xs font-semibold text-slate-400">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-indigo-400 inline-block rounded-full"></span>
              <span>Temperature Curve (°C)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 bg-blue-500/40 inline-block rounded-xs border border-blue-500/20"></span>
              <span>Precipitation probability (%)</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
