import { useState, useCallback, lazy, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Shield, BrainCircuit, X } from 'lucide-react';
import { useMission } from '@/contexts/MissionContext';
import { Button } from '@/components/ui/button';
import LayerControls from '@/components/operations/LayerControls';

// Lazy load the heavy Map component for better initial load performance
const MapContainer = lazy(() => import('@/components/operations/MapContainer'));
import OperationsSidebar from '@/components/operations/OperationsSidebar';
import { ZoneProperties } from '@/data/geoJsonData';

export interface LayerVisibility {
  floods: boolean;
  fires: boolean;
  pests: boolean;
}

const Operations: React.FC = () => {
  const navigate = useNavigate();
  const { selectedMission, getMissionColorHex } = useMission();

  const [layerVisibility, setLayerVisibility] = useState<LayerVisibility>({
    floods: selectedMission === 'floods' || selectedMission === null,
    fires: selectedMission === 'fires',
    pests: selectedMission === 'pests',
  });

  const [selectedZone, setSelectedZone] = useState<ZoneProperties | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const handleLayerToggle = useCallback((layer: keyof LayerVisibility) => {
    setLayerVisibility((prev) => ({
      ...prev,
      [layer]: !prev[layer],
    }));
  }, []);

  const handleZoneClick = useCallback((zone: ZoneProperties) => {
    setSelectedZone(zone);
  }, []);

  const handleCloseSidebar = useCallback(() => {
    setSelectedZone(null);
  }, []);

  const accentColor = getMissionColorHex();

  return (
    <motion.div
      className="h-screen w-full bg-background overflow-hidden relative flex"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Left Sidebar - Navigation + Legend/Report */}
      <div className="relative z-[900] flex flex-col h-full">
        {/* Back Button Area */}
        <motion.div
          className="p-4 flex items-center gap-3"
          style={{
            background: 'rgba(15, 23, 42, 0.85)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(255,255,255,0.05)',
          }}
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Button
            variant="outline"
            size="sm"
            className="h-10 px-3 border-border/30 hover:bg-white/5 hover:border-white/20 transition-all duration-300"
            onClick={() => navigate('/dashboard')}
            style={{
              background: 'rgba(255,255,255,0.03)',
            }}
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>

          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: `${accentColor}20` }}
            >
              <Shield className="w-4 h-4" style={{ color: accentColor }} />
            </div>
            <div>
              <p className="text-sm font-semibold leading-tight">Eco-Shield</p>
              <p className="text-[10px] text-muted-foreground leading-tight">
                Operations Center | مركز العمليات
              </p>
            </div>
          </div>
        </motion.div>

        {/* Slide-in Sidebar Content */}
        <OperationsSidebar
          zone={selectedZone}
          onClose={handleCloseSidebar}
          accentColor={accentColor}
          layerVisibility={layerVisibility}
          onToggleLayer={handleLayerToggle}
        />
      </div>

      {/* Main Map Area */}
      <div className="flex-1 relative">
        {/* Layer Controls */}
        <LayerControls
          visibility={layerVisibility}
          onToggle={handleLayerToggle}
          accentColor={accentColor}
        />

        {/* AI Analysis System Toggle Button */}
        <motion.button
          className="absolute z-[800] top-4 right-4 flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-300"
          style={{
            background: 'rgba(15, 23, 42, 0.9)',
            backdropFilter: 'blur(16px)',
            border: `1px solid ${accentColor}40`,
            boxShadow: `0 4px 20px rgba(0, 0, 0, 0.3), 0 0 20px ${accentColor}15`,
          }}
          onClick={() => setIsChatOpen(true)}
          whileHover={{
            scale: 1.02,
            boxShadow: `0 6px 25px rgba(0, 0, 0, 0.4), 0 0 30px ${accentColor}25`,
          }}
          whileTap={{ scale: 0.98 }}
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <BrainCircuit className="w-5 h-5" style={{ color: accentColor }} />
          <div className="text-left">
            <span className="block text-xs" style={{ color: accentColor }}>
              AI Analysis System
            </span>
            <span
              className="block text-[10px] text-muted-foreground arabic"
              style={{ fontWeight: 600 }}
            >
              نظام التحليل الذكي
            </span>
          </div>
        </motion.button>

        {/* Map */}
        <Suspense
          fallback={
            <div className="h-full w-full flex items-center justify-center bg-background">
              <div className="flex flex-col items-center gap-3">
                <div
                  className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin"
                  style={{ borderColor: `${accentColor}40`, borderTopColor: 'transparent' }}
                />
                <span className="text-sm text-muted-foreground">Loading Map...</span>
              </div>
            </div>
          }
        >
          <MapContainer
            layerVisibility={layerVisibility}
            onZoneClick={handleZoneClick}
            accentColor={accentColor}
            selectedZone={selectedZone}
          />
        </Suspense>

        {/* Status Bar */}
        <motion.div
          className="absolute bottom-4 left-4 z-[500]"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div
            className="flex items-center gap-4 px-4 py-2 rounded-xl"
            style={{
              background: 'rgba(15, 23, 42, 0.85)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            {/* Active Layers Count */}
            <div className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: accentColor }}
              />
              <span className="text-xs text-muted-foreground">
                {Object.values(layerVisibility).filter(Boolean).length} Active Layers
              </span>
            </div>

            <div className="w-px h-4 bg-border/30" />

            {/* Coordinates Display */}
            <div className="text-xs font-mono text-muted-foreground">
              Ha'il, KSA • 27.52°N 41.69°E
            </div>

            <div className="w-px h-4 bg-border/30" />

            {/* System Status */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">System</span>
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                <span className="text-xs text-green-500 font-semibold">ONLINE</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Selected Zone Indicator */}
        <AnimatePresence>
          {selectedZone && (
            <motion.div
              className="absolute bottom-4 right-4 z-[500]"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ type: 'spring', damping: 20 }}
            >
              <div
                className="flex items-center gap-3 px-4 py-2 rounded-xl"
                style={{
                  background: 'rgba(15, 23, 42, 0.9)',
                  backdropFilter: 'blur(16px)',
                  border: `1px solid ${accentColor}40`,
                  boxShadow: `0 0 20px ${accentColor}20`,
                }}
              >
                <div
                  className="w-3 h-3 rounded-full animate-pulse"
                  style={{ backgroundColor: accentColor }}
                />
                <div>
                  <p className="text-xs font-semibold" style={{ color: accentColor }}>
                    Viewing Zone Report
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    {selectedZone.name}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* AI Analysis System Drawer */}
        <AnimatePresence>
          {isChatOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                className="absolute inset-0 z-[999]"
                style={{ background: 'rgba(0, 0, 0, 0.3)' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsChatOpen(false)}
              />

              {/* Drawer */}
              <motion.div
                className="absolute z-[1000] top-0 right-0 h-full"
                style={{ width: '380px', maxWidth: '90vw' }}
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              >
                <div
                  className="w-full h-full flex flex-col"
                  style={{
                    background: 'rgba(15, 23, 42, 0.95)',
                    backdropFilter: 'blur(20px)',
                    borderLeft: '1px solid rgba(255, 255, 255, 0.1)',
                    boxShadow: '-8px 0 32px rgba(0, 0, 0, 0.4)',
                  }}
                >
                  {/* Header */}
                  <div
                    className="px-4 py-3 border-b flex items-center justify-between flex-shrink-0"
                    style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center"
                        style={{ background: `${accentColor}20` }}
                      >
                        <BrainCircuit className="w-4 h-4" style={{ color: accentColor }} />
                      </div>
                      <div>
                        <span className="text-sm font-semibold block" style={{ color: accentColor }}>
                          AI Analysis System
                        </span>
                        <span
                          className="text-xs text-muted-foreground arabic block"
                          style={{ fontWeight: 600 }}
                        >
                          نظام التحليل الذكي
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => setIsChatOpen(false)}
                      className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors"
                    >
                      <X className="w-4 h-4 text-muted-foreground" />
                    </button>
                  </div>

                  {/* Iframe Container */}
                  <div className="w-full overflow-hidden flex-1">
                    <iframe
                      src="https://www.chatbase.co/chatbot-iframe/Ihv9bW-_7eUmZMS7FtUog"
                      title="AI Analysis System"
                      style={{ width: '100%', height: '100%', minHeight: '600px', border: 'none' }}
                    />
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Operations;
