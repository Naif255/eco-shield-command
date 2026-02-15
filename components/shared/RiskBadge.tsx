import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { riskColors, type RiskLevel } from '@/styles/tokens';

interface RiskBadgeProps {
  level: RiskLevel | string;
  /** Show icon before text */
  showIcon?: boolean;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Show both English and Arabic labels */
  bilingual?: boolean;
  /** Add pulse animation for critical/high levels */
  animated?: boolean;
  /** Additional className */
  className?: string;
}

/**
 * Shared Risk Badge component with bilingual support
 * Displays risk level with consistent styling across the app
 */
export const RiskBadge: React.FC<RiskBadgeProps> = ({
  level,
  showIcon = false,
  size = 'md',
  bilingual = true,
  animated = true,
  className,
}) => {
  // Normalize level to RiskLevel type
  const normalizedLevel = (level?.toLowerCase() || 'low') as RiskLevel;
  const isValidLevel = normalizedLevel in riskColors;
  const riskLevel: RiskLevel = isValidLevel ? normalizedLevel : 'low';

  const color = riskColors[riskLevel];
  const shouldAnimate = animated && (riskLevel === 'critical' || riskLevel === 'high');

  // Size variants
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs gap-1',
    md: 'px-3 py-1 text-sm gap-1.5',
    lg: 'px-4 py-1.5 text-base gap-2',
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  // Tailwind color classes based on risk level
  const colorClasses = {
    critical: 'bg-red-500/20 text-red-400 border-red-500/50',
    high: 'bg-orange-500/20 text-orange-400 border-orange-500/50',
    medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50',
    low: 'bg-green-500/20 text-green-400 border-green-500/50',
  };

  const badge = (
    <span
      className={cn(
        'inline-flex items-center rounded-full border font-medium',
        sizeClasses[size],
        colorClasses[riskLevel],
        className
      )}
    >
      {showIcon && (
        <AlertTriangle className={iconSizes[size]} />
      )}
      <span className="capitalize">{color.label.en}</span>
      {bilingual && (
        <span className="arabic text-xs opacity-80 mr-1">
          {color.label.ar}
        </span>
      )}
    </span>
  );

  // Wrap with motion for animated badges
  if (shouldAnimate) {
    return (
      <motion.div
        className="inline-flex"
        animate={{
          scale: [1, 1.02, 1],
          opacity: [1, 0.9, 1],
        }}
        transition={{
          duration: riskLevel === 'critical' ? 1 : 1.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        {badge}
      </motion.div>
    );
  }

  return badge;
};

/**
 * Get risk badge Tailwind classes (for backwards compatibility)
 */
export function getRiskBadgeClasses(level: string): string {
  const normalizedLevel = (level?.toLowerCase() || 'low') as RiskLevel;

  const colorClasses: Record<RiskLevel, string> = {
    critical: 'bg-red-500/20 text-red-400 border-red-500/50',
    high: 'bg-orange-500/20 text-orange-400 border-orange-500/50',
    medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50',
    low: 'bg-green-500/20 text-green-400 border-green-500/50',
  };

  return colorClasses[normalizedLevel] || colorClasses.low;
}

/**
 * Get Arabic label for risk level (for backwards compatibility)
 */
export function getRiskLabelAr(level: string): string {
  const normalizedLevel = (level?.toLowerCase() || 'low') as RiskLevel;
  const isValidLevel = normalizedLevel in riskColors;

  if (isValidLevel) {
    return riskColors[normalizedLevel].label.ar;
  }

  return riskColors.low.label.ar;
}

/**
 * Get risk color hex value
 */
export function getRiskColorHex(level: string): string {
  const normalizedLevel = (level?.toLowerCase() || 'low') as RiskLevel;
  return riskColors[normalizedLevel]?.hex || riskColors.low.hex;
}

export default RiskBadge;
