import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Shield, BrainCircuit } from 'lucide-react';
import StatusPanel from '@/components/dashboard/StatusPanel';
import MissionCards from '@/components/dashboard/MissionCards';
import {
  SpatialHash,
  distanceSquared,
  PARTICLE_CONNECTION_DISTANCE,
  PARTICLE_CONNECTION_DISTANCE_SQ,
} from '@/utils/spatialHash';

// Particle type
interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  color: string;
  opacity: number;
}

// Particle animation with spatial hash optimization
const ParticleCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Particle[] = [];
    const colors = ['#00d4ff', '#ff073a', '#39ff14'];

    // Initialize particles
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 1,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: Math.random() * 0.5 + 0.2,
      });
    }

    // Create spatial hash with cell size = connection distance
    const spatialHash = new SpatialHash<Particle>(PARTICLE_CONNECTION_DISTANCE);

    let animationFrameId: number;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Rebuild spatial hash each frame (particles move)
      spatialHash.clear();
      spatialHash.insertAll(particles);

      // Track drawn connections to avoid duplicates
      const drawnConnections = new Set<string>();

      particles.forEach((particle, index) => {
        // Draw particle
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.globalAlpha = particle.opacity;
        ctx.fill();

        // Get nearby particles using spatial hash (O(1) average vs O(n))
        const nearby = spatialHash.getNearbyEntities(particle.x, particle.y);

        for (const other of nearby) {
          if (other === particle) continue;

          // Use squared distance to avoid Math.sqrt
          const distSq = distanceSquared(particle.x, particle.y, other.x, other.y);

          if (distSq < PARTICLE_CONNECTION_DISTANCE_SQ) {
            // Create unique key to avoid drawing same line twice
            const otherIndex = particles.indexOf(other);
            const connectionKey = index < otherIndex ? `${index}-${otherIndex}` : `${otherIndex}-${index}`;

            if (!drawnConnections.has(connectionKey)) {
              drawnConnections.add(connectionKey);

              // Calculate opacity using sqrt only when needed for drawing
              const distance = Math.sqrt(distSq);
              ctx.beginPath();
              ctx.strokeStyle = particle.color;
              ctx.globalAlpha = (1 - distance / PARTICLE_CONNECTION_DISTANCE) * 0.2;
              ctx.lineWidth = 0.5;
              ctx.moveTo(particle.x, particle.y);
              ctx.lineTo(other.x, other.y);
              ctx.stroke();
            }
          }
        }

        // Update particle position
        particle.x += particle.speedX;
        particle.y += particle.speedY;

        // Bounce off edges
        if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -1;
      });

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none opacity-30"
      style={{ zIndex: 1 }}
    />
  );
};

const Dashboard: React.FC = () => {
  // Cleanup: Force close the chat widget when leaving the Dashboard
  useEffect(() => {
    return () => {
      if (window.chatbase) {
        window.chatbase('close');
      }
    };
  }, []);

  return (
    <motion.div
      className="min-h-screen w-full bg-background overflow-y-auto relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <ParticleCanvas />

      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ zIndex: 0 }}>
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full blur-[120px]"
          style={{
            background: 'radial-gradient(circle, #00d4ff 0%, transparent 70%)',
            top: '10%',
            left: '10%',
          }}
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full blur-[120px]"
          style={{
            background: 'radial-gradient(circle, #ff073a 0%, transparent 70%)',
            bottom: '10%',
            right: '10%',
          }}
          animate={{
            x: [0, -50, 0],
            y: [0, -30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        />
      </div>

      {/* Enhanced Branded Header */}
      <motion.header
        className="h-20 border-b border-border/50 px-6 relative glass-card"
        style={{ zIndex: 10 }}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="h-full max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center gap-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              animate={{
                filter: [
                  'drop-shadow(0 0 8px rgba(0, 212, 255, 0.3))',
                  'drop-shadow(0 0 16px rgba(0, 212, 255, 0.5))',
                  'drop-shadow(0 0 8px rgba(0, 212, 255, 0.3))',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Shield className="w-10 h-10 text-primary" strokeWidth={1.5} />
            </motion.div>

            <div className="flex flex-col">
              <h1 className="text-xl md:text-2xl font-bold flex items-center gap-2">
                <span className="text-primary">Ha'il Eco-Shield</span>
                <span className="text-muted-foreground hidden md:inline">|</span>
                <span
                  className="arabic text-primary/90 hidden md:inline"
                  dir="rtl"
                  style={{ fontWeight: 700 }}
                >
                  درع حائل البيئي
                </span>
              </h1>
              <p className="text-xs text-muted-foreground hidden lg:block">
                Environmental Command System | نظام القيادة البيئية
              </p>
            </div>
          </div>

          {/* Status Indicator */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-xs">
              <motion.div
                className="w-2 h-2 rounded-full bg-green-500"
                animate={{ scale: [1, 1.3, 1], opacity: [1, 0.6, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-muted-foreground">Online</span>
            </div>
            <div className="flex gap-1">
              <div className="w-2 h-2 rounded-full" style={{ background: '#00d4ff' }} />
              <div className="w-2 h-2 rounded-full" style={{ background: '#ff073a' }} />
              <div className="w-2 h-2 rounded-full" style={{ background: '#39ff14' }} />
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="p-4 md:p-6 lg:p-8 relative pb-12" style={{ zIndex: 10 }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">

            {/* Main Content - Mission Cards (Central Focus) */}
            <div className="flex-1 lg:flex-[2]">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                {/* Section Header with AI Analysis Button */}
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold mb-2">
                      Select Mission{' '}
                      <span className="text-muted-foreground">|</span>{' '}
                      <span
                        className="arabic"
                        dir="rtl"
                        style={{ fontWeight: 700 }}
                      >
                        اختر المهمة
                      </span>
                    </h2>
                    <p className="text-muted-foreground">
                      Choose a disaster monitoring category to begin operations
                    </p>
                  </div>

                  {/* AI Analysis System Button - Cyber/Tech Style */}
                  <motion.button
                    onClick={() => { if (window.chatbase) window.chatbase('toggle'); }}
                    className="flex items-center gap-3 px-5 py-3 rounded-xl font-medium text-sm transition-all duration-300"
                    style={{
                      background: 'rgba(15, 23, 42, 0.9)',
                      border: '1px solid #00d4ff50',
                      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3), 0 0 15px rgba(0, 212, 255, 0.1)',
                    }}
                    whileHover={{
                      scale: 1.02,
                      boxShadow: '0 6px 25px rgba(0, 0, 0, 0.4), 0 0 30px rgba(0, 212, 255, 0.25)',
                      borderColor: '#00d4ff',
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <BrainCircuit className="w-5 h-5" style={{ color: '#00d4ff' }} />
                    <div className="text-left">
                      <span className="block text-sm" style={{ color: '#00d4ff' }}>
                        AI Analysis System
                      </span>
                      <span
                        className="block text-xs text-muted-foreground arabic"
                        style={{ fontWeight: 600 }}
                      >
                        نظام التحليل الذكي
                      </span>
                    </div>
                  </motion.button>
                </div>

                {/* Mission Cards - Prominent Display */}
                <MissionCards />
              </motion.div>
            </div>

            {/* Right Sidebar - System Status */}
            <div className="lg:w-80 xl:w-96 flex-shrink-0">
              <motion.div
                className="lg:sticky lg:top-6"
                initial={{ x: 30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
                  System Status
                  <span className="arabic" style={{ fontWeight: 600 }}>| حالة النظام</span>
                </h3>
                <StatusPanel />
              </motion.div>
            </div>

          </div>
        </div>
      </main>
    </motion.div>
  );
};

export default Dashboard;
