import React, { useEffect, useRef } from 'react';
import { LayerVisibility } from '@/pages/Operations';

interface ParticleOverlayProps {
  layerVisibility: LayerVisibility;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
  type: 'flood' | 'fire' | 'pest';
}

const ParticleOverlay: React.FC<ParticleOverlayProps> = ({ layerVisibility }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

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

    // Create particles based on visible layers
    const particles: Particle[] = [];
    const particleCount = 80;

    const createParticles = () => {
      particles.length = 0;

      if (layerVisibility.floods) {
        // Water flow particles - concentrated in lower-left area (where wadi is)
        for (let i = 0; i < particleCount; i++) {
          particles.push({
            x: Math.random() * canvas.width * 0.4,
            y: Math.random() * canvas.height * 0.6 + canvas.height * 0.2,
            vx: 0.3 + Math.random() * 0.5,
            vy: 0.5 + Math.random() * 0.8,
            size: Math.random() * 2 + 1,
            alpha: Math.random() * 0.4 + 0.2,
            color: '#00d4ff',
            type: 'flood',
          });
        }
      }

      if (layerVisibility.fires) {
        // Heat shimmer particles - concentrated in upper areas (mountains)
        for (let i = 0; i < particleCount; i++) {
          particles.push({
            x: Math.random() * canvas.width * 0.5 + canvas.width * 0.3,
            y: Math.random() * canvas.height * 0.4,
            vx: (Math.random() - 0.5) * 0.3,
            vy: -0.3 - Math.random() * 0.5, // Rising heat
            size: Math.random() * 3 + 1,
            alpha: Math.random() * 0.3 + 0.1,
            color: '#ff073a',
            type: 'fire',
          });
        }
      }

      if (layerVisibility.pests) {
        // Scattered movement particles - center areas (residential)
        for (let i = 0; i < particleCount / 2; i++) {
          particles.push({
            x: Math.random() * canvas.width * 0.4 + canvas.width * 0.3,
            y: Math.random() * canvas.height * 0.4 + canvas.height * 0.3,
            vx: (Math.random() - 0.5) * 1.5,
            vy: (Math.random() - 0.5) * 1.5,
            size: Math.random() * 2 + 0.5,
            alpha: Math.random() * 0.5 + 0.2,
            color: '#39ff14',
            type: 'pest',
          });
        }
      }
    };

    createParticles();

    let animationId: number;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle) => {
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Type-specific behaviors
        if (particle.type === 'flood') {
          // Flowing water effect
          particle.vx = 0.3 + Math.sin(Date.now() * 0.001 + particle.y * 0.01) * 0.2;

          // Wrap around
          if (particle.x > canvas.width * 0.5) particle.x = 0;
          if (particle.y > canvas.height) particle.y = canvas.height * 0.2;
        } else if (particle.type === 'fire') {
          // Rising shimmer
          particle.vx = Math.sin(Date.now() * 0.002 + particle.x * 0.01) * 0.5;
          particle.alpha = 0.1 + Math.sin(Date.now() * 0.003 + particle.y * 0.01) * 0.15;

          // Reset when too high
          if (particle.y < 0) {
            particle.y = canvas.height * 0.4;
            particle.x = Math.random() * canvas.width * 0.5 + canvas.width * 0.3;
          }
        } else if (particle.type === 'pest') {
          // Random walk
          if (Math.random() < 0.02) {
            particle.vx = (Math.random() - 0.5) * 2;
            particle.vy = (Math.random() - 0.5) * 2;
          }

          // Keep in bounds
          const centerX = canvas.width * 0.5;
          const centerY = canvas.height * 0.5;
          const maxDist = canvas.width * 0.3;
          const dx = particle.x - centerX;
          const dy = particle.y - centerY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist > maxDist) {
            particle.vx -= dx * 0.01;
            particle.vy -= dy * 0.01;
          }
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color + Math.floor(particle.alpha * 255).toString(16).padStart(2, '0');
        ctx.fill();

        // Add glow effect
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * 2, 0, Math.PI * 2);
        ctx.fillStyle = particle.color + Math.floor(particle.alpha * 50).toString(16).padStart(2, '0');
        ctx.fill();
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, [layerVisibility]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-[500]"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};

export default ParticleOverlay;
