import React, { forwardRef, HTMLAttributes } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';
import { glass, zIndex as zIndexTokens, getMissionGlow, type MissionKey } from '@/styles/tokens';

// =============================================================================
// TYPES
// =============================================================================

export type GlassBlur = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type GlassOpacity = 'light' | 'dark' | 'darker' | 'darkest';

interface GlassBaseProps {
  /** Blur intensity */
  blur?: GlassBlur;
  /** Background opacity level */
  opacity?: GlassOpacity;
  /** Border style */
  border?: 'none' | 'subtle' | 'light' | 'medium' | 'strong';
  /** Mission color for glow effects */
  accentColor?: string;
  /** Mission key for themed styling */
  mission?: MissionKey;
  /** Z-index level */
  zIndex?: keyof typeof zIndexTokens;
}

// =============================================================================
// GLASS PANEL - Base Container
// =============================================================================

interface GlassPanelProps extends HTMLAttributes<HTMLDivElement>, GlassBaseProps {
  /** Enable hover glow effect */
  hoverGlow?: boolean;
}

export const GlassPanel = forwardRef<HTMLDivElement, GlassPanelProps>(
  (
    {
      className,
      style,
      blur = 'md',
      opacity = 'dark',
      border = 'light',
      accentColor,
      mission,
      zIndex,
      children,
      ...props
    },
    ref
  ) => {
    const glassStyle: React.CSSProperties = {
      background: glass.background[opacity],
      backdropFilter: `blur(${glass.blur[blur]})`,
      WebkitBackdropFilter: `blur(${glass.blur[blur]})`,
      border: border !== 'none' ? `1px solid ${glass.border[border]}` : 'none',
      ...(zIndex && { zIndex: zIndexTokens[zIndex] }),
      ...style,
    };

    return (
      <div
        ref={ref}
        className={cn('relative overflow-hidden rounded-xl', className)}
        style={glassStyle}
        {...props}
      >
        {children}
      </div>
    );
  }
);

GlassPanel.displayName = 'GlassPanel';

// =============================================================================
// GLASS CARD - Card variant with hover effects
// =============================================================================

interface GlassCardProps extends Omit<HTMLMotionProps<'div'>, 'children'>, GlassBaseProps {
  /** Enable hover glow effect */
  hoverGlow?: boolean;
  /** Glow intensity on hover */
  glowIntensity?: 'subtle' | 'medium' | 'strong';
  children?: React.ReactNode;
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  (
    {
      className,
      style,
      blur = 'md',
      opacity = 'dark',
      border = 'light',
      accentColor,
      mission,
      zIndex,
      hoverGlow = true,
      glowIntensity = 'medium',
      children,
      ...props
    },
    ref
  ) => {
    const glassStyle: React.CSSProperties = {
      background: glass.background[opacity],
      backdropFilter: `blur(${glass.blur[blur]})`,
      WebkitBackdropFilter: `blur(${glass.blur[blur]})`,
      border: border !== 'none' ? `1px solid ${glass.border[border]}` : 'none',
      ...(zIndex && { zIndex: zIndexTokens[zIndex] }),
      ...style,
    };

    // Get glow shadow based on mission or accent color
    const getHoverGlow = () => {
      if (!hoverGlow) return {};
      if (mission) {
        return { boxShadow: getMissionGlow(mission, glowIntensity) };
      }
      if (accentColor) {
        return {
          boxShadow: `0 0 20px ${accentColor}30, 0 0 40px ${accentColor}15`,
        };
      }
      return {};
    };

    return (
      <motion.div
        ref={ref}
        className={cn(
          'relative overflow-hidden rounded-xl transition-shadow duration-300',
          className
        )}
        style={glassStyle}
        whileHover={{
          scale: 1.01,
          ...getHoverGlow(),
        }}
        transition={{ duration: 0.2 }}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

GlassCard.displayName = 'GlassCard';

// =============================================================================
// GLASS SIDEBAR - Sidebar variant with accent border
// =============================================================================

interface GlassSidebarProps extends HTMLAttributes<HTMLDivElement>, GlassBaseProps {
  /** Position of accent border */
  accentPosition?: 'top' | 'left' | 'right' | 'bottom';
  /** Accent border thickness */
  accentThickness?: number;
}

export const GlassSidebar = forwardRef<HTMLDivElement, GlassSidebarProps>(
  (
    {
      className,
      style,
      blur = 'lg',
      opacity = 'darker',
      border = 'light',
      accentColor,
      mission,
      zIndex = 'sidebar',
      accentPosition = 'top',
      accentThickness = 2,
      children,
      ...props
    },
    ref
  ) => {
    const glassStyle: React.CSSProperties = {
      background: glass.background[opacity],
      backdropFilter: `blur(${glass.blur[blur]})`,
      WebkitBackdropFilter: `blur(${glass.blur[blur]})`,
      border: border !== 'none' ? `1px solid ${glass.border[border]}` : 'none',
      zIndex: zIndexTokens[zIndex],
      ...style,
    };

    // Accent border gradient
    const accentGradient = accentColor
      ? `linear-gradient(90deg, ${accentColor}, ${accentColor}80, ${accentColor})`
      : 'linear-gradient(90deg, hsl(197, 100%, 50%), hsl(348, 100%, 51%), hsl(105, 100%, 62%))';

    const accentStyle: React.CSSProperties = {
      position: 'absolute',
      background: accentGradient,
      ...(accentPosition === 'top' && {
        top: 0,
        left: 0,
        right: 0,
        height: `${accentThickness}px`,
      }),
      ...(accentPosition === 'bottom' && {
        bottom: 0,
        left: 0,
        right: 0,
        height: `${accentThickness}px`,
      }),
      ...(accentPosition === 'left' && {
        top: 0,
        bottom: 0,
        left: 0,
        width: `${accentThickness}px`,
      }),
      ...(accentPosition === 'right' && {
        top: 0,
        bottom: 0,
        right: 0,
        width: `${accentThickness}px`,
      }),
    };

    return (
      <div
        ref={ref}
        className={cn('relative flex flex-col h-full', className)}
        style={glassStyle}
        {...props}
      >
        {/* Accent border */}
        <div style={accentStyle} />
        {children}
      </div>
    );
  }
);

GlassSidebar.displayName = 'GlassSidebar';

// =============================================================================
// GLASS OVERLAY - Fullscreen overlay variant
// =============================================================================

interface GlassOverlayProps extends HTMLMotionProps<'div'>, GlassBaseProps {
  /** Close on backdrop click */
  onBackdropClick?: () => void;
}

export const GlassOverlay = forwardRef<HTMLDivElement, GlassOverlayProps>(
  (
    {
      className,
      style,
      blur = 'sm',
      opacity = 'light',
      zIndex = 'modal',
      onBackdropClick,
      children,
      ...props
    },
    ref
  ) => {
    const overlayStyle: React.CSSProperties = {
      background: glass.background[opacity],
      backdropFilter: `blur(${glass.blur[blur]})`,
      WebkitBackdropFilter: `blur(${glass.blur[blur]})`,
      zIndex: zIndexTokens[zIndex],
      ...style,
    };

    const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target === e.currentTarget && onBackdropClick) {
        onBackdropClick();
      }
    };

    return (
      <motion.div
        ref={ref}
        className={cn(
          'fixed inset-0 flex items-center justify-center',
          className
        )}
        style={overlayStyle}
        onClick={handleClick}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

GlassOverlay.displayName = 'GlassOverlay';

// =============================================================================
// GLASS BUTTON - Button variant with glass styling
// =============================================================================

interface GlassButtonProps extends HTMLMotionProps<'button'>, GlassBaseProps {
  /** Active/pressed state */
  active?: boolean;
}

export const GlassButton = forwardRef<HTMLButtonElement, GlassButtonProps>(
  (
    {
      className,
      style,
      blur = 'sm',
      opacity = 'dark',
      border = 'medium',
      accentColor,
      mission,
      active = false,
      children,
      ...props
    },
    ref
  ) => {
    const activeGlow = mission
      ? getMissionGlow(mission, 'subtle')
      : accentColor
      ? `0 0 15px ${accentColor}30`
      : undefined;

    const glassStyle: React.CSSProperties = {
      background: glass.background[opacity],
      backdropFilter: `blur(${glass.blur[blur]})`,
      WebkitBackdropFilter: `blur(${glass.blur[blur]})`,
      border: `1px solid ${active && accentColor ? `${accentColor}60` : glass.border[border]}`,
      ...(active && activeGlow && { boxShadow: activeGlow }),
      ...style,
    };

    return (
      <motion.button
        ref={ref}
        className={cn(
          'relative overflow-hidden rounded-lg px-4 py-2 font-medium',
          'transition-all duration-200',
          'hover:brightness-110',
          'focus:outline-none focus:ring-2 focus:ring-primary/30',
          className
        )}
        style={glassStyle}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);

GlassButton.displayName = 'GlassButton';

// =============================================================================
// EXPORTS
// =============================================================================

export default GlassPanel;
