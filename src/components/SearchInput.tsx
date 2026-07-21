/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, X, Loader2, Compass } from 'lucide-react';
import { City } from '../types';

interface SearchInputProps {
  onSelectCity: (city: City) => void;
  isLoading: boolean;
  selectedCity: City | null;
}

export function SearchInput({ onSelectCity, isLoading: isWeatherLoading, selectedCity }: SearchInputProps) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<City[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Sync query with selectedCity name when city changes
  useEffect(() => {
    if (selectedCity) {
      setQuery(`${selectedCity.name}, ${selectedCity.country}`);
    }
  }, [selectedCity]);

  const handleSearch = async (val: string) => {
    setQuery(val);
    if (val.trim().length < 2) {
      setSuggestions([]);
      setError(null);
      return;
    }

    setIsSearching(true);
    setError(null);

    try {
      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(val)}&count=5&language=en&format=json`
      );
      if (!response.ok) {
        throw new Error('Geocoding service unavailable');
      }

      const data = await response.json();
      if (data.results && data.results.length > 0) {
        const cities: City[] = data.results.map((item: any) => ({
          id: item.id,
          name: item.name,
          latitude: item.latitude,
          longitude: item.longitude,
          country: item.country,
          admin1: item.admin1,
          country_code: item.country_code,
          timezone: item.timezone,
        }));
        setSuggestions(cities);
        setIsOpen(true);
      } else {
        setSuggestions([]);
        setError('City not found. Try another query.');
        setIsOpen(true);
      }
    } catch (err) {
      console.error(err);
      setError('Failed to fetch cities. Please check connection.');
      setIsOpen(true);
    } finally {
      setIsSearching(false);
    }
  };

  const handleClear = () => {
    setQuery('');
    setSuggestions([]);
    setError(null);
    setIsOpen(false);
  };

  const selectCity = (city: City) => {
    onSelectCity(city);
    setQuery(`${city.name}, ${city.country}`);
    setIsOpen(false);
  };

  const handleGeolocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }

    setIsSearching(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        
        // Reverse-geocode coordinates to get city name if possible
        // We'll use a public osm nominating api or default to "Current Location"
        let name = 'Current Location';
        let country = 'Your GPS';
        let timezone = 'auto';

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
          );
          if (res.ok) {
            const data = await res.json();
            name = data.address.city || data.address.town || data.address.village || data.address.suburb || 'Current Location';
            country = data.address.country || 'Your Coordinates';
          }
        } catch (err) {
          console.warn('Could not reverse geocode coords:', err);
        }

        const geoCity: City = {
          id: Date.now(),
          name,
          latitude,
          longitude,
          country,
          timezone: 'auto',
        };

        selectCity(geoCity);
        setIsSearching(false);
      },
      (error) => {
        console.error('Geolocation error:', error);
        alert('Could not retrieve your location. Please check device permissions.');
        setIsSearching(false);
      }
    );
  };

  return (
    <div className="relative w-full max-w-xl mx-auto" ref={dropdownRef} id="search-container">
      <div className="relative flex items-center bg-slate-900/50 border border-slate-700/60 rounded-full shadow-lg backdrop-blur-md focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all duration-300">
        <div className="pl-4 text-slate-400">
          {isSearching || isWeatherLoading ? (
            <Loader2 className="w-5 h-5 animate-spin text-indigo-500" />
          ) : (
            <Search className="w-5 h-5 text-slate-400" />
          )}
        </div>
        
        <input
          id="city-search-input"
          type="text"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          onFocus={() => {
            if (suggestions.length > 0 || error) setIsOpen(true);
          }}
          placeholder="Search for any city (e.g., Tokyo, Paris, Boston)..."
          className="w-full py-3 px-3 text-white placeholder-slate-400 text-sm md:text-base rounded-full focus:outline-none bg-transparent font-medium"
        />

        {query && (
          <button
            id="clear-search-btn"
            onClick={handleClear}
            className="p-1.5 mr-1 hover:bg-slate-800/60 rounded-full text-slate-400 hover:text-slate-200 transition"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        <div className="h-6 w-[1px] bg-slate-700/60"></div>

        <button
          id="geo-locate-btn"
          onClick={handleGeolocation}
          title="Use current location"
          className="p-3 pr-5 text-indigo-400 hover:text-indigo-300 hover:bg-slate-800/30 rounded-r-full flex items-center gap-1.5 transition text-sm font-medium"
        >
          <Compass className="w-5 h-5 animate-pulse" />
          <span className="hidden sm:inline">Locate</span>
        </button>
      </div>

      {isOpen && (
        <div
          id="search-suggestions"
          className="absolute z-50 w-full mt-2 bg-slate-900/95 border border-slate-800 shadow-2xl rounded-2xl overflow-hidden backdrop-blur-lg animate-in fade-in slide-in-from-top-2 duration-250"
        >
          {error ? (
            <div className="p-4 text-center text-sm text-amber-500 font-semibold">
              {error}
            </div>
          ) : (
            <ul className="divide-y divide-slate-800 max-h-72 overflow-y-auto">
              {suggestions.map((city) => (
                <li key={`${city.id}-${city.latitude}-${city.longitude}`}>
                  <button
                    id={`city-suggest-${city.id}`}
                    onClick={() => selectCity(city)}
                    className="w-full px-5 py-3.5 text-left hover:bg-indigo-950/40 flex items-center justify-between transition group"
                  >
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-slate-500 group-hover:text-indigo-400 mt-0.5 transition" />
                      <div>
                        <div className="font-bold text-slate-200 group-hover:text-white text-sm md:text-base">
                          {city.name}
                        </div>
                        <div className="text-xs text-slate-400 mt-0.5 font-medium">
                          {city.admin1 ? `${city.admin1}, ` : ''}
                          {city.country}
                        </div>
                      </div>
                    </div>
                    {city.country_code && (
                      <span className="text-xs uppercase bg-slate-800 text-slate-300 border border-slate-700 px-2 py-0.5 rounded-md font-bold tracking-wider">
                        {city.country_code}
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
