import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

const Hero = () => {
  return (
    <LampContainer>
      <motion.h1
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.6,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="text-center text-6xl md:text-8xl font-bold tracking-tight mb-8 mt-60"
      >
        <span className="block text-white/90 drop-shadow-2xl">Illuminate Your</span>
        <span className="block bg-gradient-to-r from-yellow-200 via-amber-300 to-yellow-200 bg-clip-text text-transparent drop-shadow-2xl mt-2">
          Design Vision
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto text-center leading-relaxed font-light"
      >
        Transform your interior design business with our all-in-one platform. 
        Showcase stunning projects, manage clients, and grow your creative empire.
      </motion.p>
    </LampContainer>
  );
};

const LampContainer = ({ children, className }) => {
  return (
    <div
      className={cn(
        "relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-slate-950 w-full pt-20",
        className
      )}
    >
      {/* Background image - brighter */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920&h=1080&fit=crop')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.6)',
        }}
      ></div>
      
      {/* Spotlight gradient that covers entire background */}
      <div 
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 100% 150% at 50% -20%, transparent 0%, rgba(2, 6, 23, 0.1) 15%, rgba(2, 6, 23, 0.3) 30%, rgba(2, 6, 23, 0.5) 45%, rgba(2, 6, 23, 0.7) 65%, rgba(2, 6, 23, 0.85) 85%, rgba(2, 6, 23, 0.95) 100%)`
        }}
      ></div>
      
      {/* Additional light spread effect */}
      <div 
        className="absolute inset-0"
        style={{
          background: `conic-gradient(from 180deg at 50% -10%, transparent 60deg, rgba(255, 220, 100, 0.05) 90deg, rgba(255, 220, 100, 0.05) 90deg, transparent 120deg)`,
        }}
      ></div>
      
      <div className="relative flex w-full flex-1 scale-y-150 items-center justify-center isolate z-0">
        {/* Extended lamp beams that reach entire width */}
        <motion.div
          initial={{ opacity: 0.5, width: "30rem" }}
          whileInView={{ opacity: 0.8, width: "100vw" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          style={{
            backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
          }}
          className="absolute inset-auto right-1/2 h-[100vh] overflow-visible w-screen bg-gradient-conic from-amber-500/60 via-transparent to-transparent text-white [--conic-position:from_70deg_at_center_top]"
        >
          <div className="absolute w-[100%] left-0 bg-slate-950/50 h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
          <div className="absolute w-40 h-[100%] left-0 bg-slate-950/50 bottom-0 z-20 [mask-image:linear-gradient(to_right,white,transparent)]" />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0.5, width: "30rem" }}
          whileInView={{ opacity: 0.8, width: "100vw" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          style={{
            backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
          }}
          className="absolute inset-auto left-1/2 h-[100vh] w-screen bg-gradient-conic from-transparent via-transparent to-amber-500/60 text-white [--conic-position:from_290deg_at_center_top]"
        >
          <div className="absolute w-40 h-[100%] right-0 bg-slate-950/50 bottom-0 z-20 [mask-image:linear-gradient(to_left,white,transparent)]" />
          <div className="absolute w-[100%] right-0 bg-slate-950/50 h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
        </motion.div>
        
        <div className="absolute top-1/2 h-48 w-full translate-y-12 scale-x-150 bg-slate-950/60 blur-2xl"></div>
        <div className="absolute top-1/2 z-50 h-48 w-full bg-transparent opacity-10 backdrop-blur-md"></div>
        
        {/* Large central glow that spreads across the section */}
        <div className="absolute inset-auto z-50 h-96 w-full -translate-y-1/2 bg-gradient-to-r from-transparent via-amber-400/40 to-transparent opacity-60 blur-3xl"></div>
        
        <motion.div
          initial={{ width: "20rem" }}
          whileInView={{ width: "80%" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="absolute inset-auto z-30 h-64 w-full -translate-y-[6rem] bg-amber-400/50 blur-3xl"
        ></motion.div>
        
        {/* Horizontal light line */}
        <motion.div
          initial={{ width: "30rem" }}
          whileInView={{ width: "100%" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="absolute inset-auto z-50 h-1 w-[50rem] -translate-y-[7rem] bg-gradient-to-r from-transparent via-amber-400 to-transparent"
        ></motion.div>
        
        {/* Additional vertical light beam */}
        <motion.div
          initial={{ opacity: 0, height: "50%" }}
          whileInView={{ opacity: 0.3, height: "120%" }}
          transition={{
            delay: 0.4,
            duration: 1,
            ease: "easeInOut",
          }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-96 bg-gradient-to-b from-amber-400/30 via-amber-300/10 to-transparent blur-3xl"
        ></motion.div>

        <div className="absolute inset-auto z-40 h-44 w-full -translate-y-[12.5rem] bg-slate-950/70"></div>
      </div>

      <div className="relative z-50 flex -translate-y-80 flex-col items-center px-5">
        {children}
      </div>
    </div>
  );
};

export default Hero;