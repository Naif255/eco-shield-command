import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Sparkles, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ParticleGrid from '@/components/landing/ParticleGrid';

const Landing: React.FC = () => {
  const navigate = useNavigate();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [convergencePoint, setConvergencePoint] = useState<{ x: number; y: number } | null>(null);

  const handleEnter = () => {
    // Get button center for particle convergence
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setConvergencePoint({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      });
    }

    setIsTransitioning(true);
    setTimeout(() => {
      navigate('/dashboard');
    }, 1000);
  };

  return (
    <motion.div
      className="min-h-screen w-full bg-background relative overflow-hidden flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Enhanced Interactive Particle Grid */}
      <ParticleGrid
        interactive={!isTransitioning}
        mouseInfluence={120}
        isTransitioning={isTransitioning}
        convergencePoint={convergencePoint}
      />

      {/* Ambient Glow Orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(0, 212, 255, 0.15) 0%, transparent 70%)',
            top: '10%',
            left: '5%',
            filter: 'blur(60px)',
          }}
          animate={{
            x: [0, 30, 0],
            y: [0, 20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255, 7, 58, 0.12) 0%, transparent 70%)',
            bottom: '15%',
            right: '10%',
            filter: 'blur(60px)',
          }}
          animate={{
            x: [0, -25, 0],
            y: [0, -15, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        />
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(57, 255, 20, 0.1) 0%, transparent 70%)',
            top: '50%',
            right: '20%',
            filter: 'blur(50px)',
          }}
          animate={{
            x: [0, 20, 0],
            y: [0, -20, 0],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 2,
          }}
        />
      </div>

      {/* Main Content */}
      <motion.div
        className="relative z-10 text-center max-w-2xl px-6"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{
          scale: isTransitioning ? 0.8 : 1,
          opacity: isTransitioning ? 0 : 1,
          y: isTransitioning ? -50 : 0,
        }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
      >
        {/* Logo/Icon */}
        <motion.div
          className="flex items-center justify-center mb-8"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="relative">
            {/* Outer glow ring */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(0, 212, 255, 0.3) 0%, transparent 70%)',
                transform: 'scale(1.5)',
              }}
              animate={{
                scale: [1.5, 1.8, 1.5],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <Shield className="w-24 h-24 text-primary" strokeWidth={1.5} />
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            >
              <Sparkles className="w-12 h-12 text-mission-floods" />
            </motion.div>
          </div>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-mission-floods via-primary to-mission-pests bg-clip-text text-transparent">
            Ha'il Eco-Shield
          </h1>
          <motion.p
            className="text-2xl md:text-3xl font-semibold text-primary/80 mb-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Ha'il Environmental Command
          </motion.p>
          <motion.p
            className="text-xl md:text-2xl font-semibold arabic text-primary/70 mb-8"
            dir="rtl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            نظام القيادة البيئية - حائل
          </motion.p>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          className="text-muted-foreground text-lg mb-12 max-w-xl mx-auto"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          Advanced disaster monitoring and response system for the Ha'il region
        </motion.p>

        {/* Entry Button */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <Button
            ref={buttonRef}
            size="lg"
            onClick={handleEnter}
            disabled={isTransitioning}
            className="glass-card px-12 py-6 text-lg font-semibold border-2 border-primary/30 hover:border-primary/60 relative overflow-hidden group"
          >
            {/* Animated gradient background */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-mission-floods/20 via-primary/20 to-mission-pests/20"
              animate={{
                x: ['-100%', '100%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'linear',
              }}
            />

            {/* Hover glow */}
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                boxShadow: 'inset 0 0 30px rgba(0, 212, 255, 0.3)',
              }}
            />

            <span className="relative z-10 flex items-center gap-3">
              <span>Enter System</span>
              <span className="text-muted-foreground">|</span>
              <span className="arabic" dir="rtl">
                دخول النظام
              </span>
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ChevronRight className="w-5 h-5" />
              </motion.span>
            </span>
          </Button>
        </motion.div>

        {/* Status Indicator */}
        <motion.div
          className="mt-12 flex items-center justify-center gap-2 text-sm text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <motion.div
            className="w-2 h-2 rounded-full bg-green-500"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [1, 0.5, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          />
          <span>System Online</span>
          <span>|</span>
          <span className="arabic" dir="rtl">
            النظام متصل
          </span>
        </motion.div>

        {/* Mission indicators */}
        <motion.div
          className="mt-6 flex items-center justify-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className="w-3 h-3 rounded-full bg-mission-floods" />
            <span>Floods</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className="w-3 h-3 rounded-full bg-mission-fires" />
            <span>Fires</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className="w-3 h-3 rounded-full bg-mission-pests" />
            <span>Pests</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Transition overlay */}
      <motion.div
        className="absolute inset-0 bg-background pointer-events-none z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: isTransitioning ? 1 : 0 }}
        transition={{ duration: 0.5, delay: isTransitioning ? 0.3 : 0 }}
      />
    </motion.div>
  );
};

export default Landing;
