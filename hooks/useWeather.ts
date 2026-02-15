/**
 * Weather data hook using TanStack Query
 * Fetches weather data for Ha'il, Saudi Arabia
 */

import { useQuery } from '@tanstack/react-query';

// Ha'il coordinates
const HAIL_LAT = 27.5219;
const HAIL_LON = 41.6965;

// OpenWeather API key (free tier)
const API_KEY = 'f4b8d991c82f93dc8893ec1a860e3362';

export interface WeatherData {
  temp: number;
  feels_like: number;
  humidity: number;
  wind_speed: number;
  description: string;
  icon: string;
}

interface OpenWeatherResponse {
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
  };
  wind: {
    speed: number;
  };
  weather: Array<{
    description: string;
    icon: string;
  }>;
}

/**
 * Fetch weather data from OpenWeather API
 */
async function fetchWeather(): Promise<WeatherData> {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${HAIL_LAT}&lon=${HAIL_LON}&units=metric&appid=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error(`Weather API error: ${response.status}`);
  }

  const data: OpenWeatherResponse = await response.json();

  return {
    temp: Math.round(data.main.temp),
    feels_like: Math.round(data.main.feels_like),
    humidity: data.main.humidity,
    wind_speed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
    description: data.weather[0].description,
    icon: data.weather[0].icon,
  };
}

/**
 * Fallback weather data for when API fails
 */
const FALLBACK_WEATHER: WeatherData = {
  temp: 28,
  feels_like: 30,
  humidity: 25,
  wind_speed: 12,
  description: 'clear sky',
  icon: '01d',
};

/**
 * Hook for fetching weather data
 * Uses TanStack Query for caching, retry logic, and stale time management
 */
export function useWeather() {
  return useQuery({
    queryKey: ['weather', 'hail'],
    queryFn: fetchWeather,
    // Data is considered fresh for 5 minutes
    staleTime: 5 * 60 * 1000,
    // Keep data in cache for 30 minutes
    gcTime: 30 * 60 * 1000,
    // Retry 3 times with exponential backoff
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    // Refetch every 10 minutes in background
    refetchInterval: 10 * 60 * 1000,
    // Don't refetch on window focus (weather doesn't change that fast)
    refetchOnWindowFocus: false,
    // Provide fallback data on error
    placeholderData: FALLBACK_WEATHER,
  });
}

/**
 * Get weather condition type for icon selection
 */
export function getWeatherCondition(description: string): 'rain' | 'cloud' | 'clear' {
  const desc = description.toLowerCase();
  if (desc.includes('rain') || desc.includes('drizzle') || desc.includes('thunder')) {
    return 'rain';
  }
  if (desc.includes('cloud') || desc.includes('overcast') || desc.includes('mist') || desc.includes('fog')) {
    return 'cloud';
  }
  return 'clear';
}

export default useWeather;
