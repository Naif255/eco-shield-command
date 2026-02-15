import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Cloud, CloudRain, Sun, Wind, Droplets, Gauge, Clock } from 'lucide-react';
import { useWeather, getWeatherCondition } from '@/hooks/useWeather';

const StatusPanel: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  // Use TanStack Query for weather data with caching and retry logic
  const { data: weather, isLoading: loading, isError } = useWeather();

  // Real-time clock
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const getWeatherIcon = (description: string) => {
    const condition = getWeatherCondition(description);
    switch (condition) {
      case 'rain':
        return <CloudRain className="w-12 h-12 text-mission-floods" />;
      case 'cloud':
        return <Cloud className="w-12 h-12 text-muted-foreground" />;
      default:
        return <Sun className="w-12 h-12 text-yellow-500" />;
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
  };

  const formatDate = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    };
    return date.toLocaleDateString('en-US', options);
  };

  const formatDateAr = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    };
    return date.toLocaleDateString('ar-SA', options);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Weather Widget */}
      <motion.div
        className="glass-card p-5 rounded-xl border border-border/30 relative overflow-hidden group hover:border-mission-floods/50 transition-all duration-300"
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        whileHover={{ scale: 1.02, y: -2 }}
      >
        {/* Animated background */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-5"
          animate={{
            background: [
              'radial-gradient(circle at 0% 0%, #00d4ff, transparent)',
              'radial-gradient(circle at 100% 100%, #00d4ff, transparent)',
              'radial-gradient(circle at 0% 0%, #00d4ff, transparent)',
            ],
          }}
          transition={{ duration: 5, repeat: Infinity }}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-1">
                Weather | الطقس
              </h3>
              <p className="text-xs text-muted-foreground">Ha'il, Saudi Arabia</p>
              <p className="text-xs text-muted-foreground arabic" dir="rtl">حائل، السعودية</p>
            </div>
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              {loading ? (
                <div className="w-12 h-12 border-4 border-mission-floods/30 border-t-mission-floods rounded-full animate-spin" />
              ) : (
                getWeatherIcon(weather?.description || '')
              )}
            </motion.div>
          </div>

          {!loading && weather && (
            <>
              {/* Temperature */}
              <motion.div
                className="text-4xl font-bold mb-3"
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {weather.temp}
                <span className="text-xl text-muted-foreground">°C</span>
              </motion.div>

              {/* Weather details */}
              <div className="grid grid-cols-3 gap-2 text-xs">
                <motion.div
                  className="glass-card p-2 rounded-lg hover:bg-white/5 transition-colors"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="flex items-center gap-1 mb-1">
                    <Gauge className="w-3 h-3 text-mission-fires" />
                    <span className="text-muted-foreground">Feels</span>
                  </div>
                  <p className="font-semibold">{weather.feels_like}°C</p>
                </motion.div>

                <motion.div
                  className="glass-card p-2 rounded-lg hover:bg-white/5 transition-colors"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="flex items-center gap-1 mb-1">
                    <Droplets className="w-3 h-3 text-mission-floods" />
                    <span className="text-muted-foreground">Humidity</span>
                  </div>
                  <p className="font-semibold">{weather.humidity}%</p>
                </motion.div>

                <motion.div
                  className="glass-card p-2 rounded-lg hover:bg-white/5 transition-colors"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="flex items-center gap-1 mb-1">
                    <Wind className="w-3 h-3 text-mission-pests" />
                    <span className="text-muted-foreground">Wind</span>
                  </div>
                  <p className="font-semibold">{weather.wind_speed} km/h</p>
                </motion.div>
              </div>

              <p className="text-xs text-muted-foreground capitalize mt-3 text-center">
                {weather.description}
              </p>
            </>
          )}
        </div>
      </motion.div>

      {/* Real-Time Clock */}
      <motion.div
        className="glass-card p-5 rounded-xl border border-border/30 relative overflow-hidden group hover:border-mission-pests/50 transition-all duration-300"
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        whileHover={{ scale: 1.02, y: -2 }}
      >
        {/* Animated background */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-5"
          animate={{
            background: [
              'radial-gradient(circle at 0% 0%, #39ff14, transparent)',
              'radial-gradient(circle at 100% 100%, #39ff14, transparent)',
              'radial-gradient(circle at 0% 0%, #39ff14, transparent)',
            ],
          }}
          transition={{ duration: 5, repeat: Infinity }}
        />

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="w-4 h-4 text-mission-pests" />
            <h3 className="text-sm font-medium text-muted-foreground">
              System Time | وقت النظام
            </h3>
          </div>

          {/* Digital Clock */}
          <motion.div
            className="text-3xl md:text-4xl font-bold text-mission-pests mb-2 font-mono tracking-wider"
            animate={{ textShadow: ['0 0 10px #39ff14', '0 0 20px #39ff14', '0 0 10px #39ff14'] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {formatTime(currentTime)}
          </motion.div>

          <p className="text-xs text-muted-foreground mb-1">{formatDate(currentTime)}</p>
          <p className="text-xs text-muted-foreground arabic" dir="rtl">
            {formatDateAr(currentTime)}
          </p>
        </div>
      </motion.div>

      {/* System Readiness */}
      <motion.div
        className="glass-card p-5 rounded-xl border border-border/30 relative overflow-hidden group hover:border-mission-fires/50 transition-all duration-300"
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        whileHover={{ scale: 1.02, y: -2 }}
      >
        {/* Animated background */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-5"
          animate={{
            background: [
              'radial-gradient(circle at 0% 0%, #ff073a, transparent)',
              'radial-gradient(circle at 100% 100%, #ff073a, transparent)',
              'radial-gradient(circle at 0% 0%, #ff073a, transparent)',
            ],
          }}
          transition={{ duration: 5, repeat: Infinity }}
        />

        <div className="relative z-10">
          <h3 className="text-sm font-medium text-muted-foreground mb-4">
            System Readiness | جاهزية النظام
          </h3>

          {/* Gauge */}
          <div className="relative w-24 h-24 mx-auto mb-4">
            <svg className="transform -rotate-90 w-24 h-24">
              <circle
                cx="48"
                cy="48"
                r="42"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="6"
                fill="none"
              />
              <motion.circle
                cx="48"
                cy="48"
                r="42"
                stroke="#22c55e"
                strokeWidth="6"
                fill="none"
                strokeLinecap="round"
                initial={{ strokeDasharray: '0 264' }}
                animate={{ strokeDasharray: '259 264' }}
                transition={{ duration: 2, ease: 'easeOut' }}
                style={{ filter: 'drop-shadow(0 0 8px #22c55e)' }}
              />
            </svg>
            <motion.div
              className="absolute inset-0 flex items-center justify-center flex-col"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
            >
              <span className="text-2xl font-bold text-green-500">98</span>
              <span className="text-xs text-muted-foreground">%</span>
            </motion.div>
          </div>

          <div className="flex items-center justify-center gap-2">
            <motion.div
              className="w-2 h-2 rounded-full bg-green-500"
              animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <p className="text-sm font-semibold text-green-500">System Online</p>
          </div>
          <p className="text-xs text-center text-muted-foreground arabic mt-1" dir="rtl">
            النظام متصل
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default StatusPanel;