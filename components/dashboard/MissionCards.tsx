import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Waves, Flame, Bug, ArrowRight, MapPin, AlertTriangle } from 'lucide-react';
import { useMission, MissionType } from '@/contexts/MissionContext';
import { getZonesByMission, GeoJSONFeature } from '@/data/geoJsonData';

// Mini Zone Preview Component
interface MiniZonePreviewProps {
  zones: GeoJSONFeature[];
  colorHex: string;
  isHovered: boolean;
}

const MiniZonePreview: React.FC<MiniZonePreviewProps> = ({ zones, colorHex, isHovered }) => {
  const { paths, viewBox, riskStats } = useMemo(() => {
    if (zones.length === 0) {
      return { paths: [], viewBox: '0 0 100 100', riskStats: { critical: 0, high: 0, medium: 0, low: 0 } };
    }

    // Calculate bounding box
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;

    zones.forEach(zone => {
      const coords = zone.geometry.coordinates[0];
      coords.forEach(([lng, lat]) => {
        minX = Math.min(minX, lng);
        maxX = Math.max(maxX, lng);
        minY = Math.min(minY, lat);
        maxY = Math.max(maxY, lat);
      });
    });

    // Add padding
    const padding = 0.005;
    minX -= padding;
    minY -= padding;
    maxX += padding;
    maxY += padding;

    const width = maxX - minX;
    const height = maxY - minY;

    // Transform coordinates to SVG paths
    const transformedPaths = zones.map(zone => {
      const coords = zone.geometry.coordinates[0];
      const points = coords.map(([lng, lat]) => {
        const x = ((lng - minX) / width) * 100;
        const y = ((maxY - lat) / height) * 100; // Flip Y axis
        return `${x},${y}`;
      });
      return {
        d: `M ${points.join(' L ')} Z`,
        riskLevel: zone.properties.riskLevel,
      };
    });

    // Calculate risk stats
    const stats = { critical: 0, high: 0, medium: 0, low: 0 };
    zones.forEach(zone => {
      stats[zone.properties.riskLevel]++;
    });

    return { paths: transformedPaths, viewBox: '0 0 100 100', riskStats: stats };
  }, [zones]);

  const riskOpacity: Record<string, number> = {
    critical: 0.8,
    high: 0.6,
    medium: 0.4,
    low: 0.3,
  };

  return (
    <div className="relative w-full h-24 rounded-lg overflow-hidden mb-4">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(${colorHex}15 1px, transparent 1px),
            linear-gradient(90deg, ${colorHex}15 1px, transparent 1px)
          `,
          backgroundSize: '10px 10px',
        }}
      />

      {/* SVG Zone Preview */}
      <svg
        viewBox={viewBox}
        className="absolute inset-0 w-full h-full"
        style={{ filter: isHovered ? `drop-shadow(0 0 8px ${colorHex})` : 'none' }}
      >
        {/* Glow layer */}
        {isHovered && paths.map((path, i) => (
          <motion.path
            key={`glow-${i}`}
            d={path.d}
            fill={colorHex}
            fillOpacity={0.15}
            stroke={colorHex}
            strokeWidth="2"
            strokeOpacity={0.3}
            initial={{ scale: 1 }}
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}

        {/* Main zones */}
        {paths.map((path, i) => (
          <motion.path
            key={i}
            d={path.d}
            fill={colorHex}
            fillOpacity={riskOpacity[path.riskLevel] * (isHovered ? 1.2 : 1)}
            stroke={colorHex}
            strokeWidth={isHovered ? "1.5" : "1"}
            strokeOpacity={isHovered ? 1 : 0.6}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.5, delay: i * 0.15 }}
          />
        ))}

        {/* Animated pulse on critical zones */}
        {isHovered && paths.filter(p => p.riskLevel === 'critical').map((path, i) => (
          <motion.path
            key={`pulse-${i}`}
            d={path.d}
            fill="none"
            stroke={colorHex}
            strokeWidth="2"
            initial={{ opacity: 0.8, scale: 1 }}
            animate={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        ))}
      </svg>

      {/* Zone Stats Overlay */}
      <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5">
          <MapPin className="w-3 h-3" style={{ color: colorHex }} />
          <span className="text-white/80 font-medium">{zones.length} zones</span>
        </div>
        {riskStats.critical > 0 && (
          <motion.div
            className="flex items-center gap-1 px-2 py-0.5 rounded-full"
            style={{ backgroundColor: '#ef444430' }}
            animate={isHovered ? { scale: [1, 1.05, 1] } : {}}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <AlertTriangle className="w-3 h-3 text-red-500" />
            <span className="text-red-400 font-semibold">{riskStats.critical}</span>
          </motion.div>
        )}
      </div>
    </div>
  );
};

interface MissionCardProps {
  type: MissionType;
  icon: React.ReactNode;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  colorHex: string;
  delay: number;
}

const MissionCard: React.FC<MissionCardProps> = ({
  type,
  icon,
  title,
  titleAr,
  description,
  descriptionAr,
  colorHex,
  delay,
}) => {
  const navigate = useNavigate();
  const { setSelectedMission } = useMission();
  const [isPressed, setIsPressed] = React.useState(false);
  const [isHovered, setIsHovered] = React.useState(false);

  // Get zones for this mission type
  const zones = useMemo(() => getZonesByMission(type), [type]);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [5, -5]);
  const rotateY = useTransform(x, [-100, 100], [-5, 5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const handleClick = () => {
    setIsPressed(true);
    setSelectedMission(type);
    setTimeout(() => {
      navigate('/operations');
    }, 400);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      className="relative cursor-pointer group"
      initial={{ y: 20, opacity: 0 }}
      animate={{
        y: 0,
        opacity: isPressed ? 0 : 1,
        scale: isPressed ? 1.05 : 1,
      }}
      transition={{ delay, duration: 0.5 }}
      style={{
        rotateX: isHovered ? rotateX : 0,
        rotateY: isHovered ? rotateY : 0,
        transformStyle: 'preserve-3d',
      }}
    >
      <motion.div
        className="absolute -inset-2 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"
        style={{ backgroundColor: `${colorHex}40` }}
        animate={isHovered ? { scale: [1, 1.05, 1] } : {}}
        transition={{ duration: 2, repeat: Infinity }}
      />

      <div className="relative glass-card p-6 md:p-8 rounded-2xl border border-border/30 overflow-hidden transition-all duration-300 group-hover:border-opacity-60">
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${colorHex}, transparent 70%)`,
          }}
          animate={isHovered ? { scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 3, repeat: Infinity }}
        />

        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100"
          style={{
            background: `linear-gradient(90deg, transparent, ${colorHex}20, transparent)`,
          }}
          animate={isHovered ? { x: ['-100%', '100%'] } : {}}
          transition={{ duration: 1.5, repeat: Infinity }}
        />

        <div className="relative z-10">
          {/* Header with icon */}
          <div className="flex items-start justify-between mb-4">
            <motion.div
              className="w-14 h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center transition-all duration-300"
              style={{
                backgroundColor: `${colorHex}15`,
                boxShadow: isHovered ? `0 0 30px ${colorHex}40` : 'none',
              }}
              animate={isHovered ? { y: [-2, 2, -2] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <motion.div
                animate={isHovered ? { rotate: [0, 5, -5, 0], scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 0.5 }}
              >
                {React.cloneElement(icon as React.ReactElement, {
                  style: { color: colorHex },
                  className: "w-7 h-7 md:w-8 md:h-8",
                })}
              </motion.div>
            </motion.div>
          </div>

          {/* Zone Preview Map */}
          <MiniZonePreview zones={zones} colorHex={colorHex} isHovered={isHovered} />

          <motion.h3
            className="text-2xl md:text-3xl font-bold mb-2 transition-all duration-300"
            style={{ color: isHovered ? colorHex : 'white' }}
          >
            {title}
          </motion.h3>

          <motion.p
            className="text-xl md:text-2xl mb-4 arabic opacity-80 transition-all duration-300"
            dir="rtl"
            style={{
              color: isHovered ? colorHex : 'rgba(255,255,255,0.8)',
              fontFamily: 'Tajawal, sans-serif',
              fontWeight: 700
            }}
          >
            {titleAr}
          </motion.p>

          <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-2 group-hover:text-foreground/80 transition-colors">
            {description}
          </p>
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed arabic group-hover:text-foreground/80 transition-colors" dir="rtl">
            {descriptionAr}
          </p>

          <motion.div
            className="mt-6 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            animate={isHovered ? { x: [0, 5, 0] } : {}}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <span className="text-sm font-semibold" style={{ color: colorHex }}>
              Launch Mission
            </span>
            <ArrowRight className="w-4 h-4" style={{ color: colorHex }} />
          </motion.div>

          <motion.div
            className="mt-4 h-1 w-0 group-hover:w-full transition-all duration-500 rounded-full"
            style={{ backgroundColor: colorHex }}
          />
        </div>
      </div>

      {isPressed && (
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            border: `2px solid ${colorHex}`,
          }}
          initial={{ scale: 1, opacity: 1 }}
          animate={{ scale: 1.5, opacity: 0 }}
          transition={{ duration: 0.6 }}
        />
      )}
    </motion.div>
  );
};

const MissionCards: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
      <MissionCard
        type="floods"
        icon={<Waves />}
        title="Flood Risk"
        titleAr="مخاطر السيول"
        description="Monitor wadis and flood zones across Ha'il region"
        descriptionAr="مراقبة الأودية ومناطق الفيضان في منطقة حائل"
        colorHex="#00d4ff"
        delay={0.2}
      />
      <MissionCard
        type="fires"
        icon={<Flame />}
        title="Fire Control"
        titleAr="مكافحة الحرائق"
        description="Mountain fire detection and early warning systems"
        descriptionAr="كشف حرائق الجبال وأنظمة الإنذار المبكر"
        colorHex="#ff073a"
        delay={0.3}
      />
      <MissionCard
        type="pests"
        icon={<Bug />}
        title="Pest Control"
        titleAr="مكافحة الآفات"
        description="Urban pest tracking and infestation management"
        descriptionAr="تتبع الآفات الحضرية وإدارة الإصابات"
        colorHex="#39ff14"
        delay={0.4}
      />
    </div>
  );
};

export default MissionCards;
