/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, AlertTriangle, CheckCircle, Info, Shirt, Tent, Eye, CalendarCheck2 } from 'lucide-react';
import { WeatherInsights, ActivitySuitability } from '../types';
import { WeatherIcon } from './WeatherIcon';

interface IntelligenceInsightsProps {
  insights: WeatherInsights;
}

export function IntelligenceInsights({ insights }: IntelligenceInsightsProps) {
  const [activeSubTab, setActiveSubTab] = useState<'clothing' | 'activities'>('clothing');

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-rose-500 shrink-0" />;
      case 'info':
        return <Info className="w-5 h-5 text-sky-500 shrink-0" />;
      case 'success':
        return <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />;
      default:
        return <Info className="w-5 h-5 text-slate-500 shrink-0" />;
    }
  };

  const getAlertBg = (type: string) => {
    switch (type) {
      case 'warning':
        return 'bg-rose-950/30 border-rose-800/40 text-rose-200';
      case 'info':
        return 'bg-indigo-950/30 border-indigo-800/40 text-indigo-200';
      case 'success':
        return 'bg-emerald-950/30 border-emerald-800/40 text-emerald-200';
      default:
        return 'bg-slate-900/30 border border-slate-800/40 text-slate-200';
    }
  };

  return (
    <div className="space-y-6" id="intelligence-insights-container">
      {/* 1. WEATHER ALERTS BLOCK */}
      <div className="space-y-3">
        {insights.alerts.map((alert, i) => (
          <div
            key={`alert-${i}`}
            id={`insight-alert-${i}`}
            className={`p-4 rounded-3xl border flex items-start gap-3 shadow-lg animate-in fade-in duration-300 ${getAlertBg(alert.type)}`}
          >
            {getAlertIcon(alert.type)}
            <div>
              <h4 className="font-bold text-sm md:text-base leading-none mb-1">
                {alert.title}
              </h4>
              <p className="text-xs md:text-sm opacity-90 leading-relaxed font-medium">
                {alert.message}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* 2. TABBED PLANNING PANEL (CLOTHING VS ACTIVITIES) */}
      <div className="glass-panel rounded-3xl border border-slate-800/80 shadow-xl overflow-hidden">
        <div className="border-b border-slate-850 bg-slate-900/40 p-4 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-500/15 text-indigo-400 rounded-xl border border-indigo-500/10">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-white text-lg tracking-tight">Planning Recommendations</h3>
              <p className="text-xs text-slate-400 font-semibold mt-0.5">Weather-driven smart choices for your day</p>
            </div>
          </div>

          <div className="flex bg-slate-950/50 border border-slate-800 p-0.5 rounded-xl self-start sm:self-auto">
            <button
              id="insight-tab-clothing"
              onClick={() => setActiveSubTab('clothing')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                activeSubTab === 'clothing'
                  ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Shirt className="w-3.5 h-3.5" />
              Clothing Guide
            </button>
            <button
              id="insight-tab-activities"
              onClick={() => setActiveSubTab('activities')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                activeSubTab === 'activities'
                  ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Tent className="w-3.5 h-3.5" />
              Outdoor Meter
            </button>
          </div>
        </div>

        <div className="p-6">
          {activeSubTab === 'clothing' ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6" id="clothing-recommendation-section">
              {/* Clothing descriptive card */}
              <div className="md:col-span-5 bg-gradient-to-br from-amber-950/20 to-orange-950/15 p-5 rounded-2xl border border-amber-500/15 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold tracking-wide uppercase text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 rounded-md">
                    Outfit of the Day
                  </span>
                  <h4 className="text-lg font-black text-amber-200 mt-3 mb-2 tracking-tight">
                    {insights.clothing.title}
                  </h4>
                  <p className="text-xs md:text-sm text-amber-300/80 leading-relaxed font-medium">
                    {insights.clothing.description}
                  </p>
                </div>
                
                <div className="mt-6 flex items-center gap-3 bg-slate-900/30 p-3 rounded-xl border border-slate-800/40">
                  <Shirt className="w-8 h-8 text-amber-400 shrink-0" />
                  <div className="text-[11px] text-amber-300 font-semibold leading-normal">
                    Designed to optimize thermal comfort and weather resistance.
                  </div>
                </div>
              </div>

              {/* Items checklist */}
              <div className="md:col-span-7 space-y-5">
                <div>
                  <h5 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-3">
                    Recommended Apparel
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {insights.clothing.items.map((item, i) => (
                      <div
                        key={`apparel-${i}`}
                        className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-800/60 bg-slate-900/20 text-slate-300 text-xs font-bold hover:bg-slate-900/40 hover:border-slate-700/50 transition animate-in fade-in"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-400"></div>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {insights.clothing.necessities.length > 0 && (
                  <div>
                    <h5 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-3">
                      Necessities & Accessories
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {insights.clothing.necessities.map((item, i) => (
                        <span
                          key={`accessory-${i}`}
                          className="text-xs font-bold text-indigo-300 bg-indigo-950/40 border border-indigo-800/40 px-3 py-1.5 rounded-full"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-6" id="outdoor-activities-section">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {insights.activities.map((act, i) => (
                  <div
                    key={`activity-${i}`}
                    className="p-4 rounded-2xl border border-slate-800/60 bg-slate-900/10 hover:bg-slate-900/30 hover:border-slate-700/50 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2.5">
                        <div className={`p-2 rounded-xl border ${act.color}`}>
                          <WeatherIcon name={act.icon} className="w-4 h-4" />
                        </div>
                        <h4 className="font-bold text-slate-200 text-sm md:text-base">
                          {act.name}
                        </h4>
                      </div>
                      
                      {/* Circle score indicator */}
                      <div className="flex flex-col items-end">
                        <span className={`text-[11px] font-extrabold px-2 py-0.5 rounded-md border ${act.color}`}>
                          {act.status} ({act.score}%)
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-400 font-medium leading-relaxed">
                      {act.reason}
                    </p>

                    {/* Suitability horizontal bar */}
                    <div className="w-full h-1.5 bg-slate-800 rounded-full mt-4 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          act.score >= 80 ? 'bg-emerald-500' : act.score >= 60 ? 'bg-amber-400' : 'bg-rose-500'
                        }`}
                        style={{ width: `${act.score}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 3. OPTIMAL TIME TO GO OUT TODAY */}
      {insights.bestTime && (
        <div
          id="optimal-time-card"
          className="bg-gradient-to-br from-indigo-950 to-slate-950 text-white rounded-3xl border border-indigo-900/50 p-6 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl hover:shadow-2xl transition-all duration-350"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-indigo-500/15 border border-indigo-500/20 text-indigo-400 rounded-2xl shrink-0">
              <CalendarCheck2 className="w-6 h-6 animate-bounce" />
            </div>
            <div>
              <h4 className="font-black text-base md:text-lg text-indigo-200 tracking-tight">Optimal Outdoors Schedule</h4>
              <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-semibold mt-1">
                Our intelligence algorithms analyzed today's hour-by-hour forecast and determined the premier time to step outside.
              </p>
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl flex flex-col items-center justify-center text-center shrink-0 w-full sm:w-44">
            <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">
              Best Slot
            </span>
            <span className="text-xl font-black text-white mt-1">
              {insights.bestTime.time}
            </span>
            <span className="text-sm font-bold text-sky-300 mt-1">
              {Math.round(insights.bestTime.temp)}°C
            </span>
            <p className="text-[9px] text-slate-400 font-semibold mt-2 max-w-[140px]">
              {insights.bestTime.description}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
