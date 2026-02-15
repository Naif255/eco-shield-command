import React, { useEffect, useRef, useCallback } from 'react';
import { missionColors } from '@/styles/tokens';
import { SpatialHash, PARTICLE_CONNECTION_DISTANCE, PARTICLE_CONNECTION_DISTANCE_SQ, distanceSquared } from '@/utils/spatialHash';

interface ParticleGridProps {
  /** Enable mouse interaction */
  interactive?: boolean;
  /** Intensity of mouse repulsion/attraction */
  mouseInfluence?: number;
  /** Target point for particles to converge towards (e.g., CTA button center) */
  convergencePoint?: { x: number; y: number } | null;
  /** Whether transition is active (particles accelerate toward center) */
  isTransitioning?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
  baseX: number;
  baseY: number;
  layer: number; // Depth layer for parallax effect
  pulsePhase: number; // Individual pulse timing
}

// Aurora wave configuration
interface AuroraWave {
  y: number;
  amplitude: number;
  frequency: number;
  speed: number;
  color: string;
  opacity: number;
  phase: number;
}

// Energy pulse configuration
interface EnergyPulse {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  opacity: number;
  color: string;
}

const MISSION_COLORS = [
  missionColors.floods.hex,
  missionColors.fires.hex,
  missionColors.pests.hex,
];

const ParticleGrid: React.FC<ParticleGridProps> = ({
  interactive = true,
  mouseInfluence = 100,
  convergencePoint = null,
  isTransitioning = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number>(0);

  // Handle mouse movement
  const handleMouseMove = useCallback((e: MouseEvent) => {
    mouseRef.current = { x: e.clientX, y: e.clientY };
  }, []);

  const handleMouseLeave = useCallback(() => {
    mouseRef.current = { x: -1000, y: -1000 };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    if (interactive) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseleave', handleMouseLeave);
    }

    // Grid properties
    const gridSpacing = 50;
    const dotSize = 1.5;
    const particleCount = 80; // Increased for richer visuals

    // Initialize particles with mission colors and depth layers
    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const layer = Math.floor(Math.random() * 3); // 0, 1, or 2 for depth
      particles.push({
        x,
        y,
        baseX: x,
        baseY: y,
        vx: (Math.random() - 0.5) * (0.5 + layer * 0.3), // Deeper layers move slower
        vy: (Math.random() - 0.5) * (0.5 + layer * 0.3),
        size: (Math.random() * 2 + 1) * (1 + layer * 0.3), // Larger in foreground
        alpha: (Math.random() * 0.4 + 0.2) * (0.5 + layer * 0.25), // More visible in foreground
        color: MISSION_COLORS[i % MISSION_COLORS.length],
        layer,
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }
    particlesRef.current = particles;

    // Initialize aurora waves
    const auroraWaves: AuroraWave[] = [
      { y: canvas.height * 0.3, amplitude: 60, frequency: 0.003, speed: 0.0008, color: missionColors.floods.hex, opacity: 0.08, phase: 0 },
      { y: canvas.height * 0.5, amplitude: 80, frequency: 0.002, speed: 0.0006, color: missionColors.fires.hex, opacity: 0.06, phase: Math.PI / 3 },
      { y: canvas.height * 0.7, amplitude: 50, frequency: 0.004, speed: 0.001, color: missionColors.pests.hex, opacity: 0.07, phase: Math.PI / 2 },
    ];

    // Energy pulses array
    const energyPulses: EnergyPulse[] = [];
    let lastPulseTime = 0;

    // Spatial hash for optimized neighbor lookup
    const spatialHash = new SpatialHash<Particle>(PARTICLE_CONNECTION_DISTANCE);

    let offset = 0;
    let time = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.016; // ~60fps time increment

      // ====== AURORA WAVE LAYER (Background) ======
      auroraWaves.forEach(wave => {
        wave.phase += wave.speed;

        ctx.beginPath();
        ctx.moveTo(0, wave.y);

        // Draw flowing aurora wave
        for (let x = 0; x <= canvas.width; x += 5) {
          const y = wave.y +
            Math.sin(x * wave.frequency + wave.phase) * wave.amplitude +
            Math.sin(x * wave.frequency * 0.5 + wave.phase * 1.5) * wave.amplitude * 0.5;
          ctx.lineTo(x, y);
        }

        // Complete the fill area
        ctx.lineTo(canvas.width, canvas.height);
        ctx.lineTo(0, canvas.height);
        ctx.closePath();

        // Create gradient fill
        const gradient = ctx.createLinearGradient(0, wave.y - wave.amplitude, 0, canvas.height);
        gradient.addColorStop(0, `${wave.color}00`);
        gradient.addColorStop(0.3, `${wave.color}${Math.floor(wave.opacity * 255).toString(16).padStart(2, '0')}`);
        gradient.addColorStop(1, `${wave.color}00`);

        ctx.fillStyle = gradient;
        ctx.fill();
      });

      // ====== ENERGY PULSE LAYER ======
      // Spawn new pulse occasionally near mouse or center
      if (time - lastPulseTime > 3 && Math.random() < 0.02) {
        const pulseX = mouseRef.current.x > 0 ? mouseRef.current.x : canvas.width / 2 + (Math.random() - 0.5) * 300;
        const pulseY = mouseRef.current.y > 0 ? mouseRef.current.y : canvas.height / 2 + (Math.random() - 0.5) * 200;
        energyPulses.push({
          x: pulseX,
          y: pulseY,
          radius: 0,
          maxRadius: 200 + Math.random() * 100,
          opacity: 0.3,
          color: MISSION_COLORS[Math.floor(Math.random() * MISSION_COLORS.length)],
        });
        lastPulseTime = time;
      }

      // Update and draw energy pulses
      for (let i = energyPulses.length - 1; i >= 0; i--) {
        const pulse = energyPulses[i];
        pulse.radius += 2;
        pulse.opacity = 0.3 * (1 - pulse.radius / pulse.maxRadius);

        if (pulse.radius >= pulse.maxRadius) {
          energyPulses.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(pulse.x, pulse.y, pulse.radius, 0, Math.PI * 2);
        ctx.strokeStyle = pulse.color;
        ctx.lineWidth = 2;
        ctx.globalAlpha = pulse.opacity;
        ctx.stroke();

        // Inner glow ring
        ctx.beginPath();
        ctx.arc(pulse.x, pulse.y, pulse.radius * 0.8, 0, Math.PI * 2);
        ctx.strokeStyle = pulse.color;
        ctx.lineWidth = 1;
        ctx.globalAlpha = pulse.opacity * 0.5;
        ctx.stroke();

        ctx.globalAlpha = 1;
      }

      // ====== GRID LAYER ======
      // Draw moving grid
      offset += 0.3;
      const gridOffset = offset % gridSpacing;

      // Grid lines with gradient based on position
      ctx.lineWidth = 0.5;

      // Vertical lines
      for (let x = -gridSpacing + gridOffset; x < canvas.width + gridSpacing; x += gridSpacing) {
        const gradient = ctx.createLinearGradient(x, 0, x, canvas.height);
        gradient.addColorStop(0, 'rgba(0, 212, 255, 0.02)');
        gradient.addColorStop(0.5, 'rgba(0, 212, 255, 0.06)');
        gradient.addColorStop(1, 'rgba(0, 212, 255, 0.02)');
        ctx.strokeStyle = gradient;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      // Horizontal lines
      for (let y = -gridSpacing + gridOffset; y < canvas.height + gridSpacing; y += gridSpacing) {
        const gradient = ctx.createLinearGradient(0, y, canvas.width, y);
        gradient.addColorStop(0, 'rgba(0, 212, 255, 0.02)');
        gradient.addColorStop(0.5, 'rgba(0, 212, 255, 0.06)');
        gradient.addColorStop(1, 'rgba(0, 212, 255, 0.02)');
        ctx.strokeStyle = gradient;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw grid intersection dots with glow
      for (let x = -gridSpacing + gridOffset; x < canvas.width + gridSpacing; x += gridSpacing) {
        for (let y = -gridSpacing + gridOffset; y < canvas.height + gridSpacing; y += gridSpacing) {
          // Check distance from mouse for interaction
          const mouseDistSq = distanceSquared(x, y, mouseRef.current.x, mouseRef.current.y);
          const mouseInfluenceSq = mouseInfluence * mouseInfluence;
          const isNearMouse = mouseDistSq < mouseInfluenceSq;

          // Pulse effect on dots
          const pulseFactor = 0.5 + 0.5 * Math.sin(time * 2 + x * 0.01 + y * 0.01);

          // Glow effect near mouse
          if (isNearMouse && interactive) {
            const intensity = 1 - Math.sqrt(mouseDistSq) / mouseInfluence;
            ctx.fillStyle = `rgba(0, 212, 255, ${(0.3 + intensity * 0.4) * pulseFactor})`;
            ctx.beginPath();
            ctx.arc(x, y, dotSize + intensity * 2, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = `rgba(0, 212, 255, ${0.1 + 0.08 * pulseFactor})`;
            ctx.beginPath();
            ctx.arc(x, y, dotSize, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Rebuild spatial hash
      spatialHash.clear();
      spatialHash.insertAll(particles);

      // Track drawn connections
      const drawnConnections = new Set<string>();

      // Sort particles by layer for proper depth rendering
      const sortedParticles = [...particles].sort((a, b) => a.layer - b.layer);

      // Update and draw particles with layer-based effects
      sortedParticles.forEach((particle, sortedIndex) => {
        const index = particles.indexOf(particle);
        const layerMultiplier = 0.5 + particle.layer * 0.25;

        // Mouse interaction - particles are gently pushed away (stronger for foreground)
        if (interactive) {
          const mouseDistSq = distanceSquared(particle.x, particle.y, mouseRef.current.x, mouseRef.current.y);
          const mouseRadius = mouseInfluence * (1 + particle.layer * 0.5);
          const mouseRadiusSq = mouseRadius * mouseRadius;

          if (mouseDistSq < mouseRadiusSq && mouseDistSq > 0) {
            const mouseDist = Math.sqrt(mouseDistSq);
            const force = (1 - mouseDist / mouseRadius) * 0.5 * layerMultiplier;
            const dx = particle.x - mouseRef.current.x;
            const dy = particle.y - mouseRef.current.y;
            particle.vx += (dx / mouseDist) * force;
            particle.vy += (dy / mouseDist) * force;
          }
        }

        // Transition effect - particles converge toward center
        if (isTransitioning) {
          const centerX = convergencePoint?.x ?? canvas.width / 2;
          const centerY = convergencePoint?.y ?? canvas.height / 2;
          const dx = centerX - particle.x;
          const dy = centerY - particle.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > 10) {
            particle.vx += (dx / dist) * 0.3 * layerMultiplier;
            particle.vy += (dy / dist) * 0.3 * layerMultiplier;
          }
        }

        // Apply velocity with damping
        particle.vx *= 0.98;
        particle.vy *= 0.98;
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Wrap around edges
        if (particle.x < -20) particle.x = canvas.width + 20;
        if (particle.x > canvas.width + 20) particle.x = -20;
        if (particle.y < -20) particle.y = canvas.height + 20;
        if (particle.y > canvas.height + 20) particle.y = -20;

        // Individual pulse animation
        const pulseValue = 0.8 + 0.2 * Math.sin(time * 3 + particle.pulsePhase);

        // Draw particle with enhanced glow (layer-based sizing)
        const glowSize = particle.size * (3 + particle.layer) * pulseValue;
        const gradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, glowSize
        );
        gradient.addColorStop(0, particle.color);
        gradient.addColorStop(0.3, `${particle.color}60`);
        gradient.addColorStop(0.6, `${particle.color}20`);
        gradient.addColorStop(1, 'transparent');

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, glowSize, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.globalAlpha = particle.alpha * 0.4 * pulseValue;
        ctx.fill();

        // Core particle with subtle animation
        const coreSize = particle.size * pulseValue;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, coreSize, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.globalAlpha = particle.alpha * pulseValue;
        ctx.fill();

        // Add inner bright core for foreground particles
        if (particle.layer === 2) {
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, coreSize * 0.4, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.globalAlpha = 0.6 * pulseValue;
          ctx.fill();
        }

        ctx.globalAlpha = 1;

        // Draw connections using spatial hash (only between same-layer particles for cleaner look)
        const nearby = spatialHash.getNearbyEntities(particle.x, particle.y);
        for (const other of nearby) {
          if (other === particle) continue;
          if (Math.abs(other.layer - particle.layer) > 1) continue; // Only connect nearby layers

          const distSq = distanceSquared(particle.x, particle.y, other.x, other.y);
          if (distSq < PARTICLE_CONNECTION_DISTANCE_SQ) {
            const otherIndex = particles.indexOf(other);
            const connectionKey = index < otherIndex ? `${index}-${otherIndex}` : `${otherIndex}-${index}`;

            if (!drawnConnections.has(connectionKey)) {
              drawnConnections.add(connectionKey);

              const distance = Math.sqrt(distSq);
              const alpha = 0.2 * (1 - distance / PARTICLE_CONNECTION_DISTANCE) * layerMultiplier;

              // Gradient connection line
              const connGradient = ctx.createLinearGradient(particle.x, particle.y, other.x, other.y);
              connGradient.addColorStop(0, particle.color);
              connGradient.addColorStop(1, other.color);

              ctx.beginPath();
              ctx.moveTo(particle.x, particle.y);
              ctx.lineTo(other.x, other.y);
              ctx.strokeStyle = connGradient;
              ctx.globalAlpha = alpha;
              ctx.lineWidth = 0.5 + particle.layer * 0.3;
              ctx.stroke();
              ctx.globalAlpha = 1;
            }
          }
        }
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (interactive) {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseleave', handleMouseLeave);
      }
      cancelAnimationFrame(animationRef.current);
    };
  }, [interactive, mouseInfluence, isTransitioning, convergencePoint, handleMouseMove, handleMouseLeave]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-0"
      style={{ background: 'transparent' }}
    />
  );
};

export default ParticleGrid;
