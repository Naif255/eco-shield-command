import React from 'react';
import { Bug, Building2, ClipboardCheck } from 'lucide-react';
import { ZoneProperties, missionColors } from '@/data/geoJsonData';
import TrendChart from './TrendChart';

interface PestReportProps {
  zone: ZoneProperties;
}

const PestReport: React.FC<PestReportProps> = ({ zone }) => {
  const color = missionColors.pests;

  return (
    <>
      {/* Primary Metrics */}
      <div className="grid grid-cols-2 gap-3">
        <div className="glass-card p-4 rounded-xl border border-border/30">
          <div className="flex items-center gap-2 mb-2">
            <Bug className="w-4 h-4 text-muted-foreground" />
            <p className="text-xs text-muted-foreground">Active Cases</p>
          </div>
          <p className="text-2xl font-bold" style={{ color }}>
            {zone.activeCases}
          </p>
          <p className="text-xs arabic text-muted-foreground/70 font-bold" dir="rtl">
            الحالات النشطة
          </p>
        </div>
        <div className="glass-card p-4 rounded-xl border border-border/30">
          <div className="flex items-center gap-2 mb-2">
            <Building2 className="w-4 h-4 text-muted-foreground" />
            <p className="text-xs text-muted-foreground">Affected Buildings</p>
          </div>
          <p className="text-2xl font-bold" style={{ color }}>
            {zone.affectedBuildings}
          </p>
          <p className="text-xs arabic text-muted-foreground/70 font-bold" dir="rtl">
            المباني المتضررة
          </p>
        </div>
      </div>

      {/* Last Field Inspection */}
      <div className="glass-card p-4 rounded-xl mt-3 border border-border/30">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: `${color}20` }}
          >
            <ClipboardCheck className="w-5 h-5" style={{ color }} />
          </div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">Last Field Inspection</p>
            <p className="text-lg font-semibold" style={{ color }}>
              {zone.lastFieldInspection}
            </p>
            <p className="text-xs arabic text-muted-foreground/70 font-bold" dir="rtl">
              آخر فحص ميداني
            </p>
          </div>
        </div>
      </div>

      {/* Trend Chart */}
      {zone.chartData && (
        <TrendChart
          data={zone.chartData}
          color={color}
          title="Cases Trend (7 Days)"
          titleAr="اتجاه الحالات (7 أيام)"
          gradientId="pestGradient"
        />
      )}
    </>
  );
};

export default PestReport;
