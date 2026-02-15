import React from 'react';
import { motion } from 'framer-motion';
import { Waves, Flame, Bug, Eye, EyeOff } from 'lucide-react';
import { LayerVisibility } from '@/pages/Operations';
import { missionColors } from '@/data/geoJsonData';

interface LayerControlsProps {
  visibility: LayerVisibility;
  onToggle: (layer: keyof LayerVisibility) => void;
  accentColor: string;
}

const LayerControls: React.FC<LayerControlsProps> = ({
  visibility,
  onToggle,
  accentColor,
}) => {
  const layers: Array<{
    key: keyof LayerVisibility;
    icon: React.ReactNode;
    label: string;
    labelAr: string;
    color: string;
  }> = [
    {
      key: 'floods',
      icon: <Waves className="w-4 h-4" />,
      label: 'Floods',
      labelAr: 'السيول',
      color: missionColors.floods,
    },
    {
      key: 'fires',
      icon: <Flame className="w-4 h-4" />,
      label: 'Fires',
      labelAr: 'الحرائق',
      color: missionColors.fires,
    },
    {
      key: 'pests',
      icon: <Bug className="w-4 h-4" />,
      label: 'Pests',
      labelAr: 'الآفات',
      color: missionColors.pests,
    },
  ];

  return (
    <motion.div
      className="fixed top-4 left-1/2 transform -translate-x-1/2 z-[800]"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.5, type: 'spring', damping: 20 }}
    >
      {/* Frosted Glass Container */}
      <div
        className="flex items-center gap-1 p-1.5 rounded-2xl"
        style={{
          background: 'rgba(15, 23, 42, 0.8)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: `
            0 4px 24px rgba(0, 0, 0, 0.4),
            0 0 0 1px rgba(255, 255, 255, 0.05) inset,
            0 0 40px ${accentColor}10
          `,
        }}
      >
        {/* Mission Selector Label */}
        <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden md:block">
          Layers
        </div>

        <div className="w-px h-6 bg-border/30 hidden md:block" />

        {/* Layer Buttons */}
        <div className="flex items-center gap-1">
          {layers.map((layer, index) => {
            const isActive = visibility[layer.key];

            return (
              <motion.button
                key={layer.key}
                onClick={() => onToggle(layer.key)}
                className={`
                  relative flex items-center gap-2 px-4 py-2.5 rounded-xl
                  transition-all duration-300 ease-out
                  min-w-[120px] justify-center
                  ${isActive ? 'text-white' : 'text-muted-foreground hover:text-white/70'}
                `}
                style={
                  isActive
                    ? {
                        background: `linear-gradient(135deg, ${layer.color}25, ${layer.color}10)`,
                        boxShadow: `
                          0 0 20px ${layer.color}30,
                          0 0 40px ${layer.color}15,
                          inset 0 1px 0 rgba(255,255,255,0.1)
                        `,
                        border: `1px solid ${layer.color}60`,
                      }
                    : {
                        background: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid transparent',
                      }
                }
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{
                  scale: 1.02,
                  background: isActive
                    ? `linear-gradient(135deg, ${layer.color}30, ${layer.color}15)`
                    : 'rgba(255, 255, 255, 0.08)',
                }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Glow Effect for Active State */}
                {isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-xl opacity-30"
                    style={{
                      background: `radial-gradient(circle at center, ${layer.color}40, transparent 70%)`,
                    }}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.3 }}
                    transition={{ duration: 0.3 }}
                  />
                )}

                {/* Icon */}
                <span
                  className="relative z-10 transition-colors duration-300"
                  style={{ color: isActive ? layer.color : undefined }}
                >
                  {layer.icon}
                </span>

                {/* Label */}
                <div className="relative z-10 flex flex-col items-start">
                  <span
                    className="text-sm font-semibold leading-tight"
                    style={{ color: isActive ? layer.color : undefined }}
                  >
                    {layer.label}
                  </span>
                  <span
                    className="text-[10px] arabic font-bold leading-tight opacity-60"
                    dir="rtl"
                    style={{ color: isActive ? layer.color : undefined }}
                  >
                    {layer.labelAr}
                  </span>
                </div>

                {/* Visibility Indicator */}
                <span
                  className="relative z-10 ml-1 transition-colors duration-300"
                  style={{ color: isActive ? layer.color : 'currentColor' }}
                >
                  {isActive ? (
                    <Eye className="w-3.5 h-3.5" />
                  ) : (
                    <EyeOff className="w-3.5 h-3.5 opacity-40" />
                  )}
                </span>

                {/* Active Pulse Indicator */}
                {isActive && (
                  <motion.div
                    className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full"
                    style={{ backgroundColor: layer.color }}
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [1, 0.7, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default LayerControls;
