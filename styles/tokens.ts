/**
 * Eco-Shield Command Design Token System
 * Single source of truth for all design values
 */

// =============================================================================
// MISSION COLORS
// =============================================================================

export type MissionKey = 'floods' | 'fires' | 'pests';

export interface MissionColor {
  hsl: string;
  hex: string;
  rgb: { r: number; g: number; b: number };
  // Pre-computed opacity variants for performance
  opacity: {
    5: string;   // Very subtle backgrounds
    10: string;  // Subtle backgrounds
    15: string;  // Light backgrounds
    20: string;  // Medium backgrounds
    30: string;  // Borders and accents
    40: string;  // Hover states
    50: string;  // Semi-transparent
    60: string;  // Strong accents
    80: string;  // Near-opaque
  };
}

export const missionColors: Record<MissionKey, MissionColor> = {
  floods: {
    hsl: 'hsl(197, 100%, 50%)',
    hex: '#00d4ff',
    rgb: { r: 0, g: 212, b: 255 },
    opacity: {
      5: 'rgba(0, 212, 255, 0.05)',
      10: 'rgba(0, 212, 255, 0.10)',
      15: 'rgba(0, 212, 255, 0.15)',
      20: 'rgba(0, 212, 255, 0.20)',
      30: 'rgba(0, 212, 255, 0.30)',
      40: 'rgba(0, 212, 255, 0.40)',
      50: 'rgba(0, 212, 255, 0.50)',
      60: 'rgba(0, 212, 255, 0.60)',
      80: 'rgba(0, 212, 255, 0.80)',
    },
  },
  fires: {
    hsl: 'hsl(348, 100%, 51%)',
    hex: '#ff073a',
    rgb: { r: 255, g: 7, b: 58 },
    opacity: {
      5: 'rgba(255, 7, 58, 0.05)',
      10: 'rgba(255, 7, 58, 0.10)',
      15: 'rgba(255, 7, 58, 0.15)',
      20: 'rgba(255, 7, 58, 0.20)',
      30: 'rgba(255, 7, 58, 0.30)',
      40: 'rgba(255, 7, 58, 0.40)',
      50: 'rgba(255, 7, 58, 0.50)',
      60: 'rgba(255, 7, 58, 0.60)',
      80: 'rgba(255, 7, 58, 0.80)',
    },
  },
  pests: {
    hsl: 'hsl(105, 100%, 62%)',
    hex: '#39ff14',
    rgb: { r: 57, g: 255, b: 20 },
    opacity: {
      5: 'rgba(57, 255, 20, 0.05)',
      10: 'rgba(57, 255, 20, 0.10)',
      15: 'rgba(57, 255, 20, 0.15)',
      20: 'rgba(57, 255, 20, 0.20)',
      30: 'rgba(57, 255, 20, 0.30)',
      40: 'rgba(57, 255, 20, 0.40)',
      50: 'rgba(57, 255, 20, 0.50)',
      60: 'rgba(57, 255, 20, 0.60)',
      80: 'rgba(57, 255, 20, 0.80)',
    },
  },
};

// =============================================================================
// RISK LEVEL COLORS
// =============================================================================

export type RiskLevel = 'critical' | 'high' | 'medium' | 'low';

export interface RiskColor {
  hex: string;
  hsl: string;
  label: { en: string; ar: string };
}

export const riskColors: Record<RiskLevel, RiskColor> = {
  critical: {
    hex: '#ef4444',
    hsl: 'hsl(0, 84%, 60%)',
    label: { en: 'Critical', ar: 'حرج' },
  },
  high: {
    hex: '#f97316',
    hsl: 'hsl(25, 95%, 53%)',
    label: { en: 'High', ar: 'مرتفع' },
  },
  medium: {
    hex: '#eab308',
    hsl: 'hsl(48, 96%, 53%)',
    label: { en: 'Medium', ar: 'متوسط' },
  },
  low: {
    hex: '#22c55e',
    hsl: 'hsl(142, 71%, 45%)',
    label: { en: 'Low', ar: 'منخفض' },
  },
};

// =============================================================================
// MISSION LABELS
// =============================================================================

export const missionLabels: Record<MissionKey, { en: string; ar: string }> = {
  floods: { en: 'Flood Risk', ar: 'مخاطر السيول' },
  fires: { en: 'Fire Control', ar: 'مكافحة الحرائق' },
  pests: { en: 'Pest Control', ar: 'مكافحة الآفات' },
};

// =============================================================================
// GLASS MORPHISM TOKENS
// =============================================================================

export const glass = {
  background: {
    dark: 'rgba(15, 23, 42, 0.80)',      // Default 80%
    darker: 'rgba(15, 23, 42, 0.85)',    // Sidebar/panels
    darkest: 'rgba(15, 23, 42, 0.90)',   // Modals
    light: 'rgba(15, 23, 42, 0.70)',     // Overlays
  },
  blur: {
    xs: '8px',
    sm: '12px',
    md: '16px',
    lg: '20px',
    xl: '24px',
  },
  border: {
    subtle: 'rgba(255, 255, 255, 0.05)',
    light: 'rgba(255, 255, 255, 0.08)',
    medium: 'rgba(255, 255, 255, 0.10)',
    strong: 'rgba(255, 255, 255, 0.15)',
  },
} as const;

// =============================================================================
// Z-INDEX SCALE
// =============================================================================

export const zIndex = {
  base: 0,
  mapTiles: 100,
  mapOverlay: 400,
  particles: 500,
  layerControls: 800,
  sidebar: 900,
  statusBar: 950,
  modal: 1000,
  fab: 1002,
  tooltip: 1100,
  notification: 1200,
} as const;

// =============================================================================
// SPACING SCALE
// =============================================================================

export const spacing = {
  xs: '0.25rem',   // 4px
  sm: '0.5rem',    // 8px
  md: '1rem',      // 16px
  lg: '1.5rem',    // 24px
  xl: '2rem',      // 32px
  '2xl': '2.5rem', // 40px
  '3xl': '3rem',   // 48px
} as const;

// =============================================================================
// ANIMATION DURATIONS
// =============================================================================

export const duration = {
  fast: '150ms',
  normal: '200ms',
  slow: '300ms',
  slower: '400ms',
  slowest: '500ms',
} as const;

// =============================================================================
// BORDER RADIUS
// =============================================================================

export const radius = {
  sm: '0.375rem',  // 6px
  md: '0.5rem',    // 8px
  lg: '0.75rem',   // 12px
  xl: '1rem',      // 16px
  '2xl': '1.5rem', // 24px
  full: '9999px',
} as const;

// =============================================================================
// TYPOGRAPHY SCALE
// =============================================================================

export const fontSize = {
  xs: '0.75rem',    // 12px
  sm: '0.875rem',   // 14px
  base: '1rem',     // 16px
  lg: '1.125rem',   // 18px
  xl: '1.25rem',    // 20px
  '2xl': '1.5rem',  // 24px
  '3xl': '1.875rem', // 30px
  '4xl': '2.25rem', // 36px
} as const;

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

/**
 * Get mission color with specific opacity
 */
export function getMissionColorWithOpacity(
  mission: MissionKey,
  opacity: keyof MissionColor['opacity']
): string {
  return missionColors[mission].opacity[opacity];
}

/**
 * Get glow box-shadow for a mission
 */
export function getMissionGlow(mission: MissionKey, intensity: 'subtle' | 'medium' | 'strong' = 'medium'): string {
  const color = missionColors[mission];
  const intensities = {
    subtle: `0 0 20px ${color.opacity[20]}, 0 0 40px ${color.opacity[10]}`,
    medium: `0 0 20px ${color.opacity[30]}, 0 0 40px ${color.opacity[15]}`,
    strong: `0 0 30px ${color.opacity[40]}, 0 0 60px ${color.opacity[20]}`,
  };
  return intensities[intensity];
}

/**
 * Get risk level badge style
 */
export function getRiskBadgeStyle(level: RiskLevel): {
  background: string;
  color: string;
  border: string;
} {
  const color = riskColors[level];
  return {
    background: `${color.hex}20`,
    color: color.hex,
    border: `1px solid ${color.hex}40`,
  };
}
