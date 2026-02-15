import React from 'react';
import { Thermometer, Droplets, Wind, Compass, Navigation } from 'lucide-react';
import { ZoneProperties, missionColors, getWindDirectionLabel } from '@/data/geoJsonData';
import TrendChart from './TrendChart';

interface FireReportProps {
  zone: ZoneProperties;
}

const FireReport: React.FC<FireReportProps> = ({ zone }) => {
  const color = missionColors.fires;

  return (
    <>
      {/* Primary Metrics */}
      <div className="grid grid-cols-2 gap-3">
        <div className="glass-card p-4 rounded-xl border border-border/30">
          <div className="flex items-center gap-2 mb-2">
            <Thermometer className="w-4 h-4 text-muted-foreground" />
            <p className="text-xs text-muted-foreground">Temperature</p>
          </div>
          <p className="text-2xl font-bold" style={{ color }}>
            {zone.temperature}
          </p>
          <p className="text-xs arabic text-muted-foreground/70 font-bold" dir="rtl">
            درجة الحرارة
          </p>
        </div>
        <div className="glass-card p-4 rounded-xl border border-border/30">
          <div className="flex items-center gap-2 mb-2">
            <Droplets className="w-4 h-4 text-muted-foreground" />
            <p className="text-xs text-muted-foreground">Humidity</p>
          </div>
          <p className="text-2xl font-bold" style={{ color }}>
            {zone.humidity}
          </p>
          <p className="text-xs arabic text-muted-foreground/70 font-bold" dir="rtl">
            الرطوبة
          </p>
        </div>
      </div>

      {/* Wind Data */}
      <div className="grid grid-cols-2 gap-3 mt-3">
        <div className="glass-card p-4 rounded-xl border border-border/30">
          <div className="flex items-center gap-2 mb-2">
            <Wind className="w-4 h-4 text-muted-foreground" />
            <p className="text-xs text-muted-foreground">Wind Speed</p>
          </div>
          <p className="text-xl font-bold" style={{ color }}>
            {zone.windSpeed}
          </p>
          <p className="text-xs arabic text-muted-foreground/70 font-bold" dir="rtl">
            سرعة الرياح
          </p>
        </div>
        <div className="glass-card p-4 rounded-xl border border-border/30">
          <div className="flex items-center gap-2 mb-2">
            <Compass className="w-4 h-4 text-muted-foreground" />
            <p className="text-xs text-muted-foreground">Wind Direction</p>
          </div>
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ backgroundColor: `${color}20` }}
            >
              <Navigation
                className="w-4 h-4"
                style={{
                  color,
                  transform: `rotate(${(zone.windDirection || 0) + 180}deg)`,
                }}
              />
            </div>
            <div>
              <p className="text-lg font-bold" style={{ color }}>
                {zone.windDirection !== undefined
                  ? getWindDirectionLabel(zone.windDirection).en
                  : 'N/A'}
              </p>
              <p className="text-xs text-muted-foreground">{zone.windDirection}°</p>
            </div>
          </div>
        </div>
      </div>

      {/* Trend Chart */}
      {zone.chartData && (
        <TrendChart
          data={zone.chartData}
          color={color}
          title="Temperature Trend (24h)"
          titleAr="اتجاه درجة الحرارة"
          gradientId="fireGradient"
        />
      )}
    </>
  );
};

export default FireReport;
