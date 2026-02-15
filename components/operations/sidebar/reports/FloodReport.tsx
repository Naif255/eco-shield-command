import React from 'react';
import { Droplets, CloudRain } from 'lucide-react';
import { ZoneProperties, missionColors } from '@/data/geoJsonData';
import TrendChart from './TrendChart';

interface FloodReportProps {
  zone: ZoneProperties;
}

const FloodReport: React.FC<FloodReportProps> = ({ zone }) => {
  const color = missionColors.floods;

  return (
    <>
      {/* Primary Metrics */}
      <div className="grid grid-cols-2 gap-3">
        <div className="glass-card p-4 rounded-xl border border-border/30">
          <div className="flex items-center gap-2 mb-2">
            <Droplets className="w-4 h-4 text-muted-foreground" />
            <p className="text-xs text-muted-foreground">Predicted Level</p>
          </div>
          <p className="text-2xl font-bold" style={{ color }}>
            {zone.predictedWaterLevel}
            <span className="text-sm font-normal text-muted-foreground ml-1">cm</span>
          </p>
          <p className="text-xs arabic text-muted-foreground/70 font-bold" dir="rtl">
            المستوى المتوقع
          </p>
        </div>
        <div className="glass-card p-4 rounded-xl border border-border/30">
          <div className="flex items-center gap-2 mb-2">
            <CloudRain className="w-4 h-4 text-muted-foreground" />
            <p className="text-xs text-muted-foreground">Rainfall Rate</p>
          </div>
          <p className="text-2xl font-bold" style={{ color }}>
            {zone.rainfallRate}
            <span className="text-sm font-normal text-muted-foreground ml-1">mm/h</span>
          </p>
          <p className="text-xs arabic text-muted-foreground/70 font-bold" dir="rtl">
            معدل هطول الأمطار
          </p>
        </div>
      </div>

      {/* Secondary Metrics */}
      <div className="grid grid-cols-2 gap-3 mt-3">
        <div className="glass-card p-3 rounded-lg border border-border/20">
          <p className="text-xs text-muted-foreground mb-1">Current Level</p>
          <p className="text-lg font-semibold" style={{ color }}>
            {zone.waterLevel}
          </p>
        </div>
        <div className="glass-card p-3 rounded-lg border border-border/20">
          <p className="text-xs text-muted-foreground mb-1">Flow Rate</p>
          <p className="text-lg font-semibold" style={{ color }}>
            {zone.flowRate}
          </p>
        </div>
      </div>

      {/* Trend Chart */}
      {zone.chartData && (
        <TrendChart
          data={zone.chartData}
          color={color}
          title="Water Level Trend (24h)"
          titleAr="اتجاه مستوى المياه"
          gradientId="floodGradient"
        />
      )}
    </>
  );
};

export default FloodReport;
