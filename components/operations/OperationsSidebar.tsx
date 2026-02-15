import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoneProperties } from '@/data/geoJsonData';
import { LayerVisibility } from '@/pages/Operations';
import { GlassSidebar } from '@/components/ui/glass-panel';
import SidebarLegend from './sidebar/SidebarLegend';
import SidebarReport from './sidebar/SidebarReport';

interface OperationsSidebarProps {
  zone: ZoneProperties | null;
  onClose: () => void;
  accentColor: string;
  layerVisibility: LayerVisibility;
  onToggleLayer: (layer: keyof LayerVisibility) => void;
}

const OperationsSidebar: React.FC<OperationsSidebarProps> = ({
  zone,
  onClose,
  accentColor,
  layerVisibility,
  onToggleLayer,
}) => {
  const isReportMode = zone !== null;

  return (
    <motion.div
      className="w-[340px] h-full"
      initial={{ x: -340, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: 'spring', damping: 30, stiffness: 300 }}
    >
      <GlassSidebar
        blur="lg"
        opacity="darker"
        border="light"
        accentColor={accentColor}
        accentPosition="top"
        accentThickness={4}
        className="h-full"
        style={{ borderRight: '1px solid rgba(255,255,255,0.08)' }}
      >
        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <AnimatePresence mode="wait">
            {isReportMode ? (
              <motion.div
                key="report"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <SidebarReport zone={zone} onClose={onClose} />
              </motion.div>
            ) : (
              <motion.div
                key="legend"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
              >
                <SidebarLegend
                  accentColor={accentColor}
                  layerVisibility={layerVisibility}
                  onToggleLayer={onToggleLayer}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Custom Scrollbar Styles */}
        <style>{`
          .custom-scrollbar::-webkit-scrollbar {
            width: 6px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: rgba(255, 255, 255, 0.02);
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: rgba(255, 255, 255, 0.1);
            border-radius: 3px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: rgba(255, 255, 255, 0.2);
          }
        `}</style>
      </GlassSidebar>
    </motion.div>
  );
};

export default OperationsSidebar;
