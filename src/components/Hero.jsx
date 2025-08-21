import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

const Hero = () => {
  return (
    <LampContainer>
      <motion.h1
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.3,
          duration: 0.6,
          ease: [0.22, 1, 0.36, 1], // Custom easing for smoother animation
        }}
        className="text-center text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-6 md:mb-8 px-4 w-full"
      >
        <span className="block text-white/90 drop-shadow-2xl leading-tight">Illuminate Your</span>
        <span className="block bg-gradient-to-r from-yellow-200 via-amber-300 to-yellow-200 bg-clip-text text-transparent drop-shadow-2xl mt-1 md:mt-2 leading-tight">
          Design Vision
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          duration: 0.6, 
          delay: 0.5,
          ease: [0.22, 1, 0.36, 1]
        }}
        className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/70 max-w-3xl mx-auto text-center leading-relaxed font-light px-4 md:px-8 w-full"
      >
        Transform your interior design business with our all-in-one platform. 
        <span className="hidden sm:inline"> Showcase stunning projects, manage clients, and grow your creative empire.</span>
        <span className="sm:hidden"> Showcase projects and grow your business.</span>
      </motion.p>
    </LampContainer>
  );
};

const LampContainer = ({ children, className }) => {
  const [isMobile, setIsMobile] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Simplified animation values for smoother performance
  const lampAnimation = {
    initial: { 
      opacity: 0,
      scaleX: 0.1
    },
    animate: { 
      opacity: 1,
      scaleX: 1
    },
    transition: {
      duration: shouldReduceMotion ? 0 : 1.2,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.2
    }
  };

  return (
    <div
      className={cn(
        "relative flex min-h-screen flex-col items-center justify-center bg-slate-950 w-screen h-screen pt-20 sm:pt-24 md:pt-28",
        className
      )}
      style={{
        width: '100%',
        minWidth: '100vw',
        height: '100vh',
        minHeight: '100vh',
        position: 'relative',
        left: '50%',
        right: '50%',
        marginLeft: '-50vw',
        marginRight: '-50vw',
        overflow: 'hidden'
      }}
    >
      {/* Background image - optimized */}
      <div 
        className="absolute inset-0 will-change-transform"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920&h=1080&fit=crop')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat',
          filter: 'brightness(0.6)',
          transform: 'translateZ(0)', // Force GPU acceleration
        }}
      />
      
      {/* Fallback background color */}
      <div className="absolute inset-0 bg-slate-900" style={{ zIndex: -1 }} />
      
      {/* Simplified overlay gradients for better performance */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/60 to-slate-950/80" />
      
      {/* Desktop lamp effect */}
      {!isMobile ? (
        <div className="absolute inset-0 flex items-center justify-center isolate z-0">
          {/* Optimized lamp beams with CSS transforms instead of width animations */}
          <motion.div
            initial={lampAnimation.initial}
            animate={lampAnimation.animate}
            transition={lampAnimation.transition}
            className="absolute -top-20 inset-x-0 h-[150vh] origin-top"
            style={{
              background: `linear-gradient(180deg, 
                transparent 0%, 
                rgba(251, 191, 36, 0.1) 20%,
                rgba(251, 191, 36, 0.3) 40%,
                rgba(251, 191, 36, 0.2) 60%,
                rgba(251, 191, 36, 0.1) 80%,
                transparent 100%)`,
              clipPath: 'polygon(25% 0%, 75% 0%, 90% 100%, 10% 100%)',
              transform: 'perspective(1000px) rotateX(5deg)',
            }}
          />
          
          {/* Central glow - simplified */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 1,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.1
            }}
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[150%] h-96"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-amber-400/30 via-amber-300/15 to-transparent blur-3xl" />
          </motion.div>
          
          {/* Horizontal light line - optimized */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.8,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.4
            }}
            className="absolute top-1/2 left-0 right-0 h-[4px] -translate-y-1/2 origin-center"
            style={{
              background: 'linear-gradient(90deg, transparent 0%, rgba(251, 191, 36, 0.9) 20%, rgba(251, 191, 36, 1) 50%, rgba(251, 191, 36, 0.9) 80%, transparent 100%)',
              transform: 'translateY(-50%) translateZ(0)',
              boxShadow: '0 0 40px rgba(251, 191, 36, 0.5)',
            }}
          />

          {/* Ambient glow effects - static for performance */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[200%] opacity-30">
            <div className="absolute inset-0 bg-radial-gradient from-amber-400/20 via-transparent to-transparent" />
          </div>
        </div>
      ) : (
        /* Mobile-optimized effects - minimal and clean */
        <div className="absolute inset-0 flex items-center justify-center isolate z-0">
          {/* Simple top spotlight for mobile */}
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.2
            }}
            className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-64"
            style={{
              background: `linear-gradient(180deg, 
                rgba(251, 191, 36, 0.15) 0%, 
                rgba(251, 191, 36, 0.08) 50%, 
                transparent 100%)`,
            }}
          />

          {/* Subtle animated orbs for mobile */}
          <motion.div
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.3, 0.2],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-20 left-10 w-24 h-24 bg-amber-400/10 rounded-full blur-2xl"
          />
          <motion.div
            animate={{
              y: [0, 20, 0],
              opacity: [0.2, 0.3, 0.2],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className="absolute bottom-20 right-10 w-32 h-32 bg-yellow-400/10 rounded-full blur-2xl"
          />
        </div>
      )}

      <div className="relative z-50 flex flex-col items-center w-full px-4 sm:px-5">
        {children}
      </div>
    </div>
  );
};

export default Hero;