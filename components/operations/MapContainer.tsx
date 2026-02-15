import React, { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { allZones, GeoJSONFeature, ZoneProperties, missionColors } from '@/data/geoJsonData';
import { LayerVisibility } from '@/pages/Operations';
import type { MissionKey } from '@/styles/tokens';

interface MapContainerProps {
  layerVisibility: LayerVisibility;
  onZoneClick: (zone: ZoneProperties) => void;
  accentColor: string;
  selectedZone?: ZoneProperties | null;
}

const MapContainer: React.FC<MapContainerProps> = ({
  layerVisibility,
  onZoneClick,
  accentColor,
  selectedZone,
}) => {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const layersRef = useRef<{ [key: string]: L.GeoJSON }>({});
  const glowLayersRef = useRef<{ [key: string]: L.GeoJSON }>({});
  const [isMapReady, setIsMapReady] = useState(false);

  // Initialize map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [27.5219, 41.6965], // Ha'il coordinates
      zoom: 13,
      minZoom: 11,
      maxZoom: 16,
      zoomControl: false,
      attributionControl: false,
    });

    // Add dark theme tiles
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '',
      subdomains: 'abcd',
      maxZoom: 19,
    }).addTo(map);

    // Add custom zoom control
    L.control.zoom({ position: 'topleft' }).addTo(map);

    mapRef.current = map;
    setIsMapReady(true);

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // Risk-based opacity adjustments (constant, doesn't need to be in render)
  const riskOpacity: Record<string, number> = {
    critical: 0.3,
    high: 0.25,
    medium: 0.2,
    low: 0.15,
  };

  // Memoized style cache - avoids recalculating same styles
  const styleCache = useMemo(() => {
    const cache = new Map<string, L.PathOptions>();
    return cache;
  }, []);

  // Memoized polygon style getter with caching
  const getPolygonStyle = useCallback(
    (properties: ZoneProperties | undefined, selected: ZoneProperties | null | undefined): L.PathOptions => {
      if (!properties) return {};

      const mission = properties.mission as MissionKey;
      const isSelected = selected?.id === properties.id;
      const riskLevel = properties.riskLevel;

      // Create cache key: mission-riskLevel-isSelected
      const cacheKey = `${mission}-${riskLevel}-${isSelected}`;

      // Check cache first
      if (styleCache.has(cacheKey)) {
        return styleCache.get(cacheKey)!;
      }

      const color = missionColors[mission];

      const style: L.PathOptions = {
        fillColor: color,
        fillOpacity: isSelected ? 0.5 : riskOpacity[riskLevel] || 0.2,
        color: color,
        weight: isSelected ? 4 : 2,
        opacity: isSelected ? 1 : 0.8,
        dashArray: isSelected ? undefined : '8, 6',
        className: `zone-polygon zone-${mission} ${isSelected ? 'zone-selected' : ''} risk-${riskLevel}`,
      };

      // Store in cache
      styleCache.set(cacheKey, style);

      return style;
    },
    [styleCache]
  );

  // Memoized glow style getter
  const getGlowStyle = useCallback(
    (mission: MissionKey): L.PathOptions => {
      const color = missionColors[mission];
      return {
        fillColor: color,
        fillOpacity: 0.08,
        color: color,
        weight: 12,
        opacity: 0.15,
        lineCap: 'round' as const,
        lineJoin: 'round' as const,
      };
    },
    []
  );

  // Update layers based on visibility
  useEffect(() => {
    if (!mapRef.current || !isMapReady) return;

    const map = mapRef.current;

    // Clear existing layers
    Object.values(layersRef.current).forEach(layer => {
      map.removeLayer(layer);
    });
    Object.values(glowLayersRef.current).forEach(layer => {
      map.removeLayer(layer);
    });
    layersRef.current = {};
    glowLayersRef.current = {};

    // Clear style cache when layers change
    styleCache.clear();

    // Add visible layers
    const visibleMissions = Object.entries(layerVisibility)
      .filter(([, visible]) => visible)
      .map(([mission]) => mission as keyof LayerVisibility);

    visibleMissions.forEach(mission => {
      const zones = allZones.filter(zone => zone.properties.mission === mission);

      // Create glow layer (underneath) with memoized style
      const glowLayer = L.geoJSON(zones as GeoJSONFeature[], {
        style: () => getGlowStyle(mission as MissionKey),
        interactive: false,
      });

      glowLayer.addTo(map);
      glowLayersRef.current[`${mission}-glow`] = glowLayer;

      // Create main layer with memoized style
      const geoJsonLayer = L.geoJSON(zones as GeoJSONFeature[], {
        style: (feature) => getPolygonStyle(feature?.properties as ZoneProperties, selectedZone),
        onEachFeature: (feature, layer) => {
          layer.on('click', () => {
            onZoneClick((feature as GeoJSONFeature).properties);
          });

          // Add hover effect
          layer.on('mouseover', function() {
            this.setStyle({
              fillOpacity: 0.35,
              weight: 3,
              opacity: 1,
            });
            this.bringToFront();
          });

          layer.on('mouseout', function() {
            geoJsonLayer.resetStyle(this);
          });

          // Add tooltip with zone name
          const props = (feature as GeoJSONFeature).properties;
          layer.bindTooltip(
            `<div class="zone-tooltip">
              <strong>${props.name}</strong><br/>
              <span class="arabic" dir="rtl">${props.nameAr}</span><br/>
              <span class="risk-${props.riskLevel}">${props.riskLevel.toUpperCase()} RISK</span>
            </div>`,
            {
              permanent: false,
              direction: 'top',
              className: 'custom-tooltip',
              offset: [0, -10],
            }
          );
        },
      });

      geoJsonLayer.addTo(map);
      layersRef.current[mission] = geoJsonLayer;
    });
  }, [layerVisibility, isMapReady, onZoneClick, selectedZone, getPolygonStyle, getGlowStyle, styleCache]);

  return (
    <div className="relative w-full h-full">
      {/* Map Container */}
      <div
        ref={mapContainerRef}
        className="absolute inset-0 z-0"
        style={{
          background: '#0f172a',
        }}
      />

      {/* Animated Overlay Effect */}
      <div className="absolute inset-0 pointer-events-none z-[400]">
        {/* Central radial glow */}
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${accentColor}15 0%, transparent 50%)`,
            animation: 'pulse 4s ease-in-out infinite',
          }}
        />

        {/* Scanline effect */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            background: `repeating-linear-gradient(
              0deg,
              transparent,
              transparent 2px,
              rgba(255,255,255,0.03) 2px,
              rgba(255,255,255,0.03) 4px
            )`,
          }}
        />

        {/* Corner vignette */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 0% 0%, rgba(15,23,42,0.8) 0%, transparent 50%),
              radial-gradient(ellipse at 100% 0%, rgba(15,23,42,0.8) 0%, transparent 50%),
              radial-gradient(ellipse at 0% 100%, rgba(15,23,42,0.8) 0%, transparent 50%),
              radial-gradient(ellipse at 100% 100%, rgba(15,23,42,0.8) 0%, transparent 50%)
            `,
          }}
        />
      </div>

      {/* Custom Map Styles */}
      <style>{`
        .leaflet-container {
          background: #0f172a;
          font-family: 'Inter', sans-serif;
        }

        /* Zoom Controls */
        .leaflet-control-zoom {
          border: 1px solid rgba(255, 255, 255, 0.1) !important;
          background: rgba(15, 23, 42, 0.9) !important;
          backdrop-filter: blur(12px);
          border-radius: 12px !important;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
        }

        .leaflet-control-zoom a {
          background: transparent !important;
          color: #ffffff !important;
          border: none !important;
          width: 40px !important;
          height: 40px !important;
          line-height: 40px !important;
          transition: all 0.2s ease;
          font-size: 18px !important;
        }

        .leaflet-control-zoom a:hover {
          background: rgba(255, 255, 255, 0.1) !important;
          color: ${accentColor} !important;
        }

        .leaflet-control-zoom a:first-child {
          border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
          border-radius: 12px 12px 0 0 !important;
        }

        .leaflet-control-zoom a:last-child {
          border-radius: 0 0 12px 12px !important;
        }

        /* Animated polygon borders */
        @keyframes dashAnimation {
          to {
            stroke-dashoffset: -28;
          }
        }

        @keyframes glowPulse {
          0%, 100% {
            opacity: 0.15;
            filter: blur(8px);
          }
          50% {
            opacity: 0.25;
            filter: blur(12px);
          }
        }

        /* Risk-based pulse animations - Critical zones pulse fastest */
        @keyframes criticalPulse {
          0%, 100% {
            fill-opacity: 0.25;
            filter: drop-shadow(0 0 12px currentColor) brightness(1);
          }
          50% {
            fill-opacity: 0.4;
            filter: drop-shadow(0 0 20px currentColor) brightness(1.2);
          }
        }

        @keyframes highPulse {
          0%, 100% {
            fill-opacity: 0.2;
            filter: drop-shadow(0 0 8px currentColor) brightness(1);
          }
          50% {
            fill-opacity: 0.32;
            filter: drop-shadow(0 0 14px currentColor) brightness(1.15);
          }
        }

        @keyframes mediumPulse {
          0%, 100% {
            fill-opacity: 0.15;
            filter: drop-shadow(0 0 5px currentColor);
          }
          50% {
            fill-opacity: 0.25;
            filter: drop-shadow(0 0 10px currentColor);
          }
        }

        @keyframes lowPulse {
          0%, 100% {
            fill-opacity: 0.12;
            filter: drop-shadow(0 0 3px currentColor);
          }
          50% {
            fill-opacity: 0.18;
            filter: drop-shadow(0 0 6px currentColor);
          }
        }

        /* Ripple effect for selected zones */
        @keyframes zoneRipple {
          0% {
            stroke-width: 3;
            stroke-opacity: 0.8;
          }
          100% {
            stroke-width: 15;
            stroke-opacity: 0;
          }
        }

        /* Breathing animation for zone borders */
        @keyframes zoneBreathe {
          0%, 100% {
            stroke-width: 2;
            stroke-opacity: 0.6;
          }
          50% {
            stroke-width: 3;
            stroke-opacity: 0.9;
          }
        }

        .leaflet-interactive {
          stroke-dashoffset: 0;
          animation: dashAnimation 15s linear infinite;
          transition: all 0.3s ease;
        }

        /* Apply risk-based pulse animations */
        .risk-critical {
          animation: criticalPulse 1.5s ease-in-out infinite, dashAnimation 10s linear infinite !important;
        }

        .risk-high {
          animation: highPulse 2s ease-in-out infinite, dashAnimation 12s linear infinite !important;
        }

        .risk-medium {
          animation: mediumPulse 2.5s ease-in-out infinite, dashAnimation 15s linear infinite !important;
        }

        .risk-low {
          animation: lowPulse 3s ease-in-out infinite, dashAnimation 18s linear infinite !important;
        }

        .zone-selected {
          animation: zoneBreathe 1s ease-in-out infinite !important;
          filter: drop-shadow(0 0 15px ${accentColor}) drop-shadow(0 0 30px ${accentColor}50);
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 0.08;
          }
          50% {
            opacity: 0.15;
          }
        }

        /* Custom Tooltip Styles */
        .custom-tooltip {
          background: rgba(15, 23, 42, 0.95) !important;
          border: 1px solid rgba(255, 255, 255, 0.1) !important;
          border-radius: 10px !important;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5) !important;
          padding: 0 !important;
          backdrop-filter: blur(12px);
        }

        .custom-tooltip::before {
          border-top-color: rgba(15, 23, 42, 0.95) !important;
        }

        .zone-tooltip {
          padding: 10px 14px;
          font-size: 12px;
          line-height: 1.4;
        }

        .zone-tooltip strong {
          font-weight: 600;
          color: #fff;
          display: block;
          margin-bottom: 2px;
        }

        .zone-tooltip .arabic {
          color: #94a3b8;
          font-size: 11px;
          display: block;
          margin-bottom: 6px;
        }

        .zone-tooltip .risk-critical {
          color: #ef4444;
          font-weight: 700;
          font-size: 10px;
          letter-spacing: 0.5px;
        }

        .zone-tooltip .risk-high {
          color: #f97316;
          font-weight: 700;
          font-size: 10px;
          letter-spacing: 0.5px;
        }

        .zone-tooltip .risk-medium {
          color: #eab308;
          font-weight: 700;
          font-size: 10px;
          letter-spacing: 0.5px;
        }

        .zone-tooltip .risk-low {
          color: #22c55e;
          font-weight: 700;
          font-size: 10px;
          letter-spacing: 0.5px;
        }

        /* Active Zone Pulse Animation */
        @keyframes zonePulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.8;
          }
          50% {
            transform: scale(1.02);
            opacity: 1;
          }
        }

        /* Enhanced hover effect */
        .zone-polygon {
          cursor: pointer;
          transition: filter 0.3s ease, fill-opacity 0.3s ease;
        }

        .zone-polygon:hover {
          filter: drop-shadow(0 0 20px ${accentColor}) brightness(1.3) !important;
          z-index: 1000;
        }

        /* Glow ring animation for critical zones */
        @keyframes glowRing {
          0% {
            box-shadow: 0 0 5px ${accentColor}, 0 0 10px ${accentColor}80;
          }
          50% {
            box-shadow: 0 0 15px ${accentColor}, 0 0 30px ${accentColor}60;
          }
          100% {
            box-shadow: 0 0 5px ${accentColor}, 0 0 10px ${accentColor}80;
          }
        }

        /* Energy field effect for selected zone */
        @keyframes energyField {
          0% {
            stroke-dasharray: 8, 6;
            stroke-dashoffset: 0;
          }
          100% {
            stroke-dasharray: 8, 6;
            stroke-dashoffset: -28;
          }
        }

        /* Scan line animation overlay */
        @keyframes scanLine {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(100%);
          }
        }
      `}</style>
    </div>
  );
};

export default MapContainer;
