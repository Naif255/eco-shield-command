import React from 'react';
import { motion } from 'framer-motion';
import { Waves, Flame, Bug, Layers } from 'lucide-react';
import { missionColors } from '@/data/geoJsonData';
import { LayerVisibility } from '@/pages/Operations';
import { getRiskBadgeClasses } from '@/components/shared/RiskBadge';

interface SidebarLegendProps {
  accentColor: string;
  layerVisibility: LayerVisibility;
  onToggleLayer: (layer: keyof LayerVisibility) => void;
}

const layers = [
  {
    key: 'floods' as keyof LayerVisibility,
    icon: <Waves className="w-5 h-5" />,
    label: 'Flood Monitoring',
    labelAr: 'رصد الفيضانات',
    color: missionColors.floods,
    description: 'Wadi water levels, flow rates, and rainfall predictions',
    descriptionAr: 'مستويات مياه الوادي ومعدلات التدفق وتوقعات الأمطار',
    count: 4,
  },
  {
    key: 'fires' as keyof LayerVisibility,
    icon: <Flame className="w-5 h-5" />,
    label: 'Fire Response',
    labelAr: 'استجابة الحرائق',
    color: missionColors.fires,
    description: 'Temperature, humidity, wind conditions for fire risk',
    descriptionAr: 'درجة الحرارة والرطوبة وظروف الرياح لمخاطر الحرائق',
    count: 4,
  },
  {
    key: 'pests' as keyof LayerVisibility,
    icon: <Bug className="w-5 h-5" />,
    label: 'Pest Management',
    labelAr: 'إدارة الآفات',
    color: missionColors.pests,
    description: 'Active cases, inspections, and affected areas',
    descriptionAr: 'الحالات النشطة والفحوصات والمناطق المتضررة',
    count: 5,
  },
];

const riskLevels = [
  { level: 'critical', label: 'Critical', labelAr: 'حرج', color: 'red' },
  { level: 'high', label: 'High', labelAr: 'عالي', color: 'orange' },
  { level: 'medium', label: 'Medium', labelAr: 'متوسط', color: 'yellow' },
  { level: 'low', label: 'Low', labelAr: 'منخفض', color: 'green' },
];

const SidebarLegend: React.FC<SidebarLegendProps> = ({
  accentColor,
  layerVisibility,
  onToggleLayer,
}) => {
  return (
    <div className="p-5">
      {/* Legend Header */}
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: `${accentColor}20` }}
        >
          <Layers className="w-5 h-5" style={{ color: accentColor }} />
        </div>
        <div>
          <h2 className="text-lg font-bold">Map Legend</h2>
          <p className="text-sm arabic text-muted-foreground font-bold" dir="rtl">
            دليل الخريطة
          </p>
        </div>
      </div>

      <hr className="border-border/30 mb-5" />

      {/* Layer Cards */}
      <div className="space-y-3">
        {layers.map((layer) => (
          <motion.div
            key={layer.key}
            className={`relative p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
              layerVisibility[layer.key]
                ? 'border-opacity-100'
                : 'border-border/30 opacity-50'
            }`}
            style={{
              borderColor: layerVisibility[layer.key] ? layer.color : undefined,
              backgroundColor: layerVisibility[layer.key]
                ? `${layer.color}08`
                : 'rgba(255,255,255,0.02)',
            }}
            onClick={() => onToggleLayer(layer.key)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Glow Effect */}
            {layerVisibility[layer.key] && (
              <div
                className="absolute inset-0 rounded-xl opacity-20 blur-xl"
                style={{ backgroundColor: layer.color }}
              />
            )}

            <div className="relative">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{
                      backgroundColor: `${layer.color}20`,
                      color: layer.color,
                    }}
                  >
                    {layer.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm">{layer.label}</h3>
                    <p className="text-xs arabic text-muted-foreground font-bold" dir="rtl">
                      {layer.labelAr}
                    </p>
                  </div>
                </div>
                <div
                  className="px-2 py-1 rounded-full text-xs font-bold"
                  style={{
                    backgroundColor: `${layer.color}20`,
                    color: layer.color,
                  }}
                >
                  {layer.count} zones
                </div>
              </div>

              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                {layer.description}
              </p>
              <p className="text-xs arabic text-muted-foreground/70 mt-1 font-bold" dir="rtl">
                {layer.descriptionAr}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <hr className="border-border/30 my-5" />

      {/* Risk Level Guide */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Risk Levels | مستويات الخطر
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {riskLevels.map((risk) => (
            <div
              key={risk.level}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${getRiskBadgeClasses(
                risk.level
              )}`}
            >
              <div
                className={`w-2 h-2 rounded-full bg-${risk.color}-500 animate-pulse`}
              />
              <span className="text-xs font-medium">
                {risk.label} | <span className="arabic font-bold">{risk.labelAr}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Instructions */}
      <div className="mt-6 p-4 rounded-xl bg-white/5 border border-border/30">
        <p className="text-xs text-muted-foreground leading-relaxed">
          Click on any zone polygon on the map to view detailed field report data.
        </p>
        <p className="text-xs arabic text-muted-foreground/70 mt-2 font-bold" dir="rtl">
          انقر على أي منطقة على الخريطة لعرض بيانات التقرير الميداني التفصيلية.
        </p>
      </div>
    </div>
  );
};

export default SidebarLegend;
