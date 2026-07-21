/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CurrentWeather, DailyForecast, HourlyForecast, WeatherInsights, ActivitySuitability } from '../types';

export interface WeatherCodeDetails {
  label: string;
  iconName: 'Sun' | 'CloudSun' | 'Cloud' | 'CloudFog' | 'CloudDrizzle' | 'CloudRain' | 'CloudSnow' | 'CloudLightning';
  gradient: string; // Tailwind gradient from-to
  cardBg: string; // Tailwind background for cards
  textColor: string;
}

export function getWeatherCodeDetails(code: number, isDay: boolean = true): WeatherCodeDetails {
  // WMO Weather Interpretation Codes (WMO)
  switch (code) {
    case 0: // Clear sky
      return {
        label: 'Clear Sky',
        iconName: 'Sun',
        gradient: isDay ? 'from-amber-400 via-orange-400 to-sky-500' : 'from-slate-900 via-slate-950 to-indigo-950',
        cardBg: isDay ? 'bg-amber-50/80 border-amber-200 text-amber-950' : 'bg-slate-900/80 border-indigo-900 text-indigo-100',
        textColor: isDay ? 'text-amber-800' : 'text-slate-300',
      };
    case 1: // Mainly clear
    case 2: // Partly cloudy
      return {
        label: code === 1 ? 'Mainly Clear' : 'Partly Cloudy',
        iconName: 'CloudSun',
        gradient: isDay ? 'from-sky-400 via-blue-400 to-slate-200' : 'from-slate-950 via-slate-900 to-slate-850',
        cardBg: isDay ? 'bg-sky-50/80 border-sky-100 text-sky-950' : 'bg-slate-900/80 border-slate-800 text-slate-100',
        textColor: isDay ? 'text-sky-800' : 'text-slate-400',
      };
    case 3: // Overcast
      return {
        label: 'Overcast',
        iconName: 'Cloud',
        gradient: 'from-slate-400 via-zinc-400 to-stone-500',
        cardBg: 'bg-zinc-100/90 border-zinc-200 text-zinc-950',
        textColor: 'text-zinc-600',
      };
    case 45: // Fog
    case 48: // Depositing rime fog
      return {
        label: code === 45 ? 'Foggy' : 'Freezing Fog',
        iconName: 'CloudFog',
        gradient: 'from-zinc-300 via-slate-300 to-slate-400',
        cardBg: 'bg-stone-50/90 border-stone-200 text-stone-900',
        textColor: 'text-stone-600',
      };
    case 51: // Drizzle: Light
    case 53: // Drizzle: Moderate
    case 55: // Drizzle: Dense intensity
      return {
        label: 'Drizzle',
        iconName: 'CloudDrizzle',
        gradient: 'from-blue-300 via-teal-200 to-slate-400',
        cardBg: 'bg-teal-50/80 border-teal-100 text-teal-950',
        textColor: 'text-teal-800',
      };
    case 56: // Freezing Drizzle: Light
    case 57: // Freezing Drizzle: Dense intensity
    case 66: // Freezing Rain: Light
    case 67: // Freezing Rain: Heavy intensity
      return {
        label: 'Freezing Rain',
        iconName: 'CloudSnow',
        gradient: 'from-cyan-300 via-blue-200 to-slate-500',
        cardBg: 'bg-blue-50/80 border-blue-200 text-blue-950',
        textColor: 'text-cyan-800',
      };
    case 61: // Rain: Slight
    case 63: // Rain: Moderate
    case 65: // Rain: Heavy intensity
    case 80: // Rain showers: Slight
    case 81: // Rain showers: Moderate
    case 82: // Rain showers: Violent
      return {
        label: code >= 80 ? 'Rain Showers' : 'Rainy',
        iconName: 'CloudRain',
        gradient: 'from-blue-500 via-indigo-500 to-slate-700',
        cardBg: 'bg-blue-50/80 border-blue-200 text-blue-950',
        textColor: 'text-blue-800',
      };
    case 71: // Snow fall: Slight
    case 73: // Snow fall: Moderate
    case 75: // Snow fall: Heavy intensity
    case 77: // Snow grains
    case 85: // Snow showers: Slight
    case 86: // Snow showers: Heavy
      return {
        label: 'Snowfall',
        iconName: 'CloudSnow',
        gradient: 'from-indigo-100 via-sky-100 to-slate-300',
        cardBg: 'bg-sky-50/90 border-sky-200 text-sky-950',
        textColor: 'text-sky-800',
      };
    case 95: // Thunderstorm: Slight or moderate
    case 96: // Thunderstorm with slight hail
    case 99: // Thunderstorm with heavy hail
      return {
        label: 'Thunderstorm',
        iconName: 'CloudLightning',
        gradient: 'from-purple-900 via-slate-800 to-slate-950',
        cardBg: 'bg-purple-950/40 border-purple-900 text-purple-100',
        textColor: 'text-purple-300',
      };
    default:
      return {
        label: 'Cloudy',
        iconName: 'Cloud',
        gradient: 'from-sky-400 via-slate-300 to-slate-500',
        cardBg: 'bg-slate-50/80 border-slate-200 text-slate-900',
        textColor: 'text-slate-600',
      };
  }
}

export function generateIntelligenceInsights(
  current: CurrentWeather,
  daily: DailyForecast[],
  hourly: HourlyForecast[]
): WeatherInsights {
  const alerts: WeatherInsights['alerts'] = [];
  const currentTemp = current.temperature;
  const todayForecast = daily[0];
  const isRainyToday = todayForecast ? [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(todayForecast.weathercode) : false;
  const isSnowyToday = todayForecast ? [71, 73, 75, 77, 85, 86].includes(todayForecast.weathercode) : false;

  // 1. GENERATE ALERTS
  if (isRainyToday) {
    const rainSum = todayForecast?.precipitationSum || 0;
    alerts.push({
      type: 'warning',
      title: 'Precipitation Alert',
      message: `Rain expected today (${rainSum > 0 ? rainSum + ' mm' : 'Showers forecast'}). Keep an umbrella or raincoat handy.`,
    });
  }

  if (isSnowyToday) {
    alerts.push({
      type: 'warning',
      title: 'Snow & Freezing Conditions',
      message: 'Snowfall expected today. Wear thermal layers, sturdy boots, and beware of slick roads or walking pathways.',
    });
  }

  if (currentTemp < 3) {
    alerts.push({
      type: 'warning',
      title: 'Frost Alert',
      message: `Temperatures are close to freezing (${currentTemp}°C). Keep warm and check for slippery ice outside.`,
    });
  } else if (currentTemp > 30) {
    alerts.push({
      type: 'warning',
      title: 'High Temperature Advisory',
      message: `Very warm today (${currentTemp}°C). Stay hydrated, wear sunscreen, and seek shade during peak solar hours.`,
    });
  }

  const maxWindToday = todayForecast?.windspeedMax || current.windspeed;
  if (maxWindToday > 24) {
    alerts.push({
      type: 'info',
      title: 'Gusty Winds',
      message: `Breezy conditions today with wind speeds up to ${maxWindToday} km/h. Great day to fly a kite, but hold on to lightweight outdoor items!`,
    });
  }

  if (alerts.length === 0) {
    alerts.push({
      type: 'success',
      title: 'Fair Weather Conditions',
      message: 'No hazardous weather conditions are predicted. It is a fantastic day to enjoy your planned schedule!',
    });
  }

  // 2. GENERATE CLOTHING RECOMMENDATIONS
  let clothingTitle = '';
  let clothingDesc = '';
  let items: string[] = [];
  let necessities: string[] = [];

  if (currentTemp >= 27) {
    clothingTitle = 'Ultra-Light Summer Wear';
    clothingDesc = 'Stay cool in high temperatures. Prefer lightweight, breathable natural materials like cotton or linen.';
    items = ['Breathable T-Shirt or Tank Top', 'Shorts or light skirt', 'Sandals or breathable sneakers'];
    necessities = ['Sunscreen (SPF 30+)', 'Polarized Sunglasses', 'Refillable Water Bottle', 'Wide-brimmed Hat'];
  } else if (currentTemp >= 19 && currentTemp < 27) {
    clothingTitle = 'Comfortable Casual';
    clothingDesc = 'Warm and pleasant weather. Ideal for shorts/skirts or comfortable trousers and short sleeves.';
    items = ['Polo, lightweight shirt, or T-shirt', 'Chinos, jeans, or summer skirt', 'Casual sneakers or loafers'];
    necessities = ['Sunglasses', 'Light cardigan (if staying out late)'];
  } else if (currentTemp >= 11 && currentTemp < 19) {
    clothingTitle = 'Smart Layers';
    clothingDesc = 'Mild temperatures. Dressing in layers allows you to adjust as the day warms up or cools down.';
    items = ['Long sleeve shirt or Henley', 'Light sweater, sweatshirt, or denim jacket', 'Full trousers or denim jeans'];
    necessities = ['Light jacket or windbreaker'];
  } else if (currentTemp >= 4 && currentTemp < 11) {
    clothingTitle = 'Warm Insulated Wear';
    clothingDesc = 'Chilly weather. Keep comfortable with a proper coat and warm underlayers.';
    items = ['Thermal innerwear or heavy knit sweater', 'Thick trousers or fleece pants', 'Medium insulated jacket or trench coat'];
    necessities = ['Comfortable scarf', 'Closed leather boots or protective shoes'];
  } else {
    clothingTitle = 'Heavy Winter Shielding';
    clothingDesc = 'Very cold. Insulate body heat thoroughly with thermal wool garments and wind-proof outer coats.';
    items = ['Fleece-lined thermal layer', 'Heavy knit wool sweater', 'Wind-proof down parka or winter coat', 'Insulated boots'];
    necessities = ['Wool beanie / winter cap', 'Thick insulated gloves', 'Warm neck gaiter or heavy scarf'];
  }

  // Modifiers based on precipitation
  if (isRainyToday) {
    clothingDesc += ' Weather has high rain probability today, so water resistance is essential.';
    items.push('Waterproof outer shell or raincoat');
    necessities.push('Compact Umbrella', 'Water-resistant footwear');
  }

  // 3. GENERATE OUTDOOR ACTIVITY SUITABILITY
  const activities: ActivitySuitability[] = [];

  // Jogging / Running Suitability
  let runScore = 100;
  let runReason = 'Excellent weather for an energetic outdoor run.';
  if (currentTemp > 28) {
    runScore -= 30;
    runReason = 'Too hot. Risk of rapid dehydration and heat fatigue.';
  } else if (currentTemp < 5) {
    runScore -= 25;
    runReason = 'Chilly air. Ensure you wear breathable windbreakers and warm up well.';
  }
  if (isRainyToday) {
    runScore -= 45;
    runReason = 'Wet pathways, slippery ground, and low visibility. Better to jog indoors on a treadmill.';
  }
  if (current.windspeed > 25) {
    runScore -= 20;
    runReason = 'Stiff headwinds make running significantly more exhausting.';
  }
  runScore = Math.max(0, runScore);
  activities.push({
    name: 'Outdoor Running & Jogging',
    icon: 'Activity',
    score: runScore,
    status: runScore >= 80 ? 'Excellent' : runScore >= 60 ? 'Good' : runScore >= 40 ? 'Fair' : 'Poor',
    color: runScore >= 80 ? 'text-emerald-500 bg-emerald-50 border-emerald-100' : runScore >= 60 ? 'text-amber-500 bg-amber-50 border-amber-100' : 'text-rose-500 bg-rose-50 border-rose-100',
    reason: runReason,
  });

  // Cycling Suitability
  let cycleScore = 100;
  let cycleReason = 'Clear visibility and comfortable roads make cycling spectacular today.';
  if (currentTemp > 30) {
    cycleScore -= 25;
    cycleReason = 'High ambient heat makes strenuous cycling hazardous.';
  } else if (currentTemp < 4) {
    cycleScore -= 35;
    cycleReason = 'Cold handles and stiff joints. Watch for wet/frosty asphalt curves.';
  }
  if (isRainyToday) {
    cycleScore -= 55;
    cycleReason = 'Slick pavement, brake pad performance issues, and spraying rain. Safer to train indoors.';
  }
  if (current.windspeed > 20) {
    cycleScore -= 30;
    cycleReason = 'Strong crosswinds. Wind resistance will make cycling arduous and unstable.';
  }
  cycleScore = Math.max(0, cycleScore);
  activities.push({
    name: 'Road/Mountain Cycling',
    icon: 'Bike',
    score: cycleScore,
    status: cycleScore >= 80 ? 'Excellent' : cycleScore >= 60 ? 'Good' : cycleScore >= 40 ? 'Fair' : 'Poor',
    color: cycleScore >= 80 ? 'text-emerald-500 bg-emerald-50 border-emerald-100' : cycleScore >= 60 ? 'text-amber-500 bg-amber-50 border-amber-100' : 'text-rose-500 bg-rose-50 border-rose-100',
    reason: cycleReason,
  });

  // Stargazing Suitability
  let starsScore = 100;
  let starsReason = 'Perfect clear sky tonight. Great opportunity to observe constellations.';
  // Cloudiness / precipitation code
  if ([3, 45, 48].includes(current.weathercode)) {
    starsScore = 10;
    starsReason = 'Heavily overcast or foggy sky. Complete cloud cover will block stars completely.';
  } else if ([1, 2].includes(current.weathercode)) {
    starsScore = 70;
    starsReason = 'Few passing clouds, wait for intervals of open clear sky.';
  }
  if (isRainyToday || isSnowyToday) {
    starsScore = 5;
    starsReason = 'Active precipitation or heavy storm clouds render stargazing impossible.';
  }
  starsScore = Math.max(0, starsScore);
  activities.push({
    name: 'Astronomy & Stargazing',
    icon: 'Sparkles',
    score: starsScore,
    status: starsScore >= 80 ? 'Excellent' : starsScore >= 60 ? 'Good' : starsScore >= 40 ? 'Fair' : 'Poor',
    color: starsScore >= 80 ? 'text-indigo-500 bg-indigo-50 border-indigo-100' : starsScore >= 60 ? 'text-amber-500 bg-amber-50 border-amber-100' : 'text-rose-500 bg-rose-50 border-rose-100',
    reason: starsReason,
  });

  // Photography & Sightseeing Suitability
  let photoScore = 100;
  let photoReason = 'Beautiful lighting and clear skies provide stunning photography conditions.';
  if (current.weathercode === 3) {
    photoScore -= 30;
    photoReason = 'Flat, overcast lighting. Decent for portrait macros but dull for landscape photography.';
  } else if (current.weathercode === 45) {
    photoScore = 50;
    photoReason = 'Heavy fog provides high-contrast atmospheric/mysterious shots, but low landscape visibility.';
  }
  if (isRainyToday) {
    photoScore -= 50;
    photoReason = 'Need protective rain gear for camera equipment. Light reflections might be beautiful though!';
  }
  photoScore = Math.max(0, photoScore);
  activities.push({
    name: 'Photography & Sightseeing',
    icon: 'Camera',
    score: photoScore,
    status: photoScore >= 80 ? 'Excellent' : photoScore >= 60 ? 'Good' : photoScore >= 40 ? 'Fair' : 'Poor',
    color: photoScore >= 80 ? 'text-emerald-500 bg-emerald-50 border-emerald-100' : photoScore >= 60 ? 'text-amber-500 bg-amber-50 border-amber-100' : 'text-rose-500 bg-rose-50 border-rose-100',
    reason: photoReason,
  });

  // 4. FIND BEST HOUR TODAY
  // Look at next 24 hours of hourly data
  let bestHourIndex = -1;
  let maxHourScore = -1;

  // Let's analyze hourly slots
  const sliceSize = Math.min(24, hourly.length);
  for (let i = 0; i < sliceSize; i++) {
    const hr = hourly[i];
    let hrScore = 100;

    // Penalty for rain/precipitation
    hrScore -= hr.precipitationProbability * 0.8;
    hrScore -= hr.precipitation * 10;

    // Optimal temperatures are between 18°C and 24°C
    const tempDiff = Math.abs(hr.temperature - 21);
    hrScore -= tempDiff * 3;

    // WMO code penalty
    if ([3, 45, 48].includes(hr.weathercode)) hrScore -= 20; // overcast/fog
    if ([61, 63, 65, 80, 81, 82].includes(hr.weathercode)) hrScore -= 50; // rain
    if ([71, 73, 75, 85, 86].includes(hr.weathercode)) hrScore -= 60; // snow
    if ([95, 96, 99].includes(hr.weathercode)) hrScore -= 80; // storm

    // Hour of day factor (prefer daylight hours e.g. 8 AM to 7 PM for generic outdoor planning)
    const dateObj = new Date(hr.time);
    const hourVal = dateObj.getHours();
    if (hourVal < 7 || hourVal > 19) {
      hrScore -= 15; // penalty for night/dark hours
    }

    if (hrScore > maxHourScore) {
      maxHourScore = hrScore;
      bestHourIndex = i;
    }
  }

  let bestTime: WeatherInsights['bestTime'] = undefined;
  if (bestHourIndex !== -1 && hourly[bestHourIndex]) {
    const hr = hourly[bestHourIndex];
    const hrTime = new Date(hr.time);
    const formattedHour = hrTime.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    const weatherDetails = getWeatherCodeDetails(hr.weathercode);
    
    bestTime = {
      time: formattedHour,
      temp: hr.temperature,
      description: `Optimal planning slot with clear/mild conditions (${weatherDetails.label}). Precipitation risk is only ${hr.precipitationProbability}%.`,
    };
  }

  return {
    clothing: {
      title: clothingTitle,
      description: clothingDesc,
      items,
      necessities,
    },
    alerts,
    activities,
    bestTime,
  };
}
