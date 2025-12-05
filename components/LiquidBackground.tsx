
import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface LiquidBackgroundProps {
  intensity: 'idle' | 'active' | 'storm';
}

const RUNES = "᚛ᚃᚒᚅᚆᚇᚈᚉᚊᚋᚌᚍᚎᚏᚐᚑᚒᚓᚔᚕᚖᚗᚘᚙᚚ᚛᚜᚝᚞ᚠᚡᚢᚣᚤᚥᚦᚧᚨᚩᚪᚫᚬᚭᚮᚯ";

const LiquidBackground: React.FC<LiquidBackgroundProps> = ({ intensity }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const springX = useSpring(mouseX, { stiffness: 15, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 15, damping: 30 });

  useEffect(() => {
    const handleMove = (e: MouseEvent | TouchEvent) => {
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      const nX = (clientX / window.innerWidth) * 2 - 1;
      const nY = (clientY / window.innerHeight) * 2 - 1;
      mouseX.set(nX);
      mouseY.set(nY);
    };
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('touchmove', handleMove);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('touchmove', handleMove);
    };
  }, [mouseX, mouseY]);

  // Subtle Parallax
  const moveX = useTransform(springX, [-1, 1], [-10, 10]);
  const moveY = useTransform(springY, [-1, 1], [-10, 10]);

  if (!mounted) return <div className="fixed inset-0 bg-[#050505]" />;

  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden bg-[#020405]">
      
      {/* 1. CINEMATIC LIGHTING */}
      {/* Top-down 'God Ray' Spotlight - darker and more subtle */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(30,41,59,0.3)_0%,transparent_70%)] pointer-events-none" />

      {/* 2. OPTIMIZED TEXTURE GENERATION */}
      {/* Removed heavy lighting filters to prevent UI freezes */}
      <svg className="absolute w-0 h-0">
        <defs>
          {/* A. Simple Stone Noise (Low CPU) */}
          <filter id="simple-noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="1" result="noise" />
            <feColorMatrix type="matrix" values="0.1 0 0 0 0  0 0.1 0 0 0  0 0 0.1 0 0  0 0 0 0.4 0" />
          </filter>

          {/* B. Liquid Distortion (Optimized) */}
          <filter id="mercury-fluid">
            {/* Reduced octaves and simplified chain */}
            <feTurbulence type="turbulence" baseFrequency="0.015" numOctaves="2" seed="5" />
            <feDisplacementMap in="SourceGraphic" scale="20" />
            <feGaussianBlur stdDeviation="1" />
            <feColorMatrix type="matrix" values="
              1 0 0 0 0
              0 1 0 0 0
              0 0 1 0 0
              0 0 0 18 -8" 
            /> 
          </filter>
        </defs>
      </svg>

      {/* --- THE ARTIFACT --- */}
      <motion.div 
        className="relative w-[340px] h-[340px] md:w-[680px] md:h-[680px] rounded-full shrink-0"
        style={{ x: moveX, y: moveY }}
      >
        
        {/* LAYER 1: THE BASIN BODY (Structure) */}
        {/* Deep shadow behind the basin */}
        <div className="absolute inset-0 rounded-full shadow-[0_40px_100px_-10px_rgba(0,0,0,0.9)] bg-[#0a0a0a]" />
        
        {/* LAYER 2: THE RIM (Detailed Bevel) */}
        {/* The rim container */}
        <div className="absolute inset-0 rounded-full rounded-full bg-gradient-to-br from-[#2a2a2a] via-[#111] to-[#050505]">
            
            {/* Texture applied subtly to the rim */}
            <div className="absolute inset-0 rounded-full opacity-30 mix-blend-overlay pointer-events-none" style={{ filter: "url(#simple-noise)" }} />

            {/* Top Highlight (Bevel Light) */}
            <div className="absolute inset-0 rounded-full border border-white/5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] pointer-events-none" />
            
            {/* Carved Rune Ring Area */}
            <div className="absolute inset-[10px] md:inset-[20px] rounded-full border-[1px] border-white/5 bg-[#080808] shadow-[inset_0_10px_20px_rgba(0,0,0,0.8)]">
                 {/* Glowing Runes */}
                 <div className="absolute inset-0 flex items-center justify-center animate-[spin_120s_linear_infinite]">
                   <svg viewBox="0 0 500 500" className="w-[110%] h-[110%] opacity-80">
                      <path id="runePath" d="M 250, 250 m -230, 0 a 230,230 0 1,1 460,0 a 230,230 0 1,1 -460,0" fill="none" />
                      <text className="fill-cyan-100/80 text-[10px] md:text-[12px] font-bold tracking-[16px]" style={{ filter: "drop-shadow(0 0 2px rgba(34,211,238,0.5))" }}>
                        <textPath href="#runePath" startOffset="0%">
                          {RUNES.repeat(3)}
                        </textPath>
                      </text>
                   </svg>
                 </div>
            </div>
        </div>

        {/* LAYER 3: THE INNER BOWL (The Abyss) */}
        {/* We create a smaller circle inside to represent the hollow part */}
        <div className="absolute inset-[40px] md:inset-[70px] rounded-full bg-black shadow-[inset_0_30px_60px_rgba(0,0,0,1),0_0_0_1px_rgba(0,0,0,0.5)] overflow-hidden">
          
          {/* Inner Slope Gradient (Wall of the basin) */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_50%,#0f172a_100%)] pointer-events-none z-10" />

          {/* LIQUID SIMULATION */}
          <div className="absolute inset-[-20%]" style={{ filter: "url(#mercury-fluid)" }}>
             {/* Base Dark Liquid */}
             <div className="absolute inset-0 bg-[#020617]" />
             
             {/* Moving Highlights (The Mercury) */}
             <div className="absolute inset-0 opacity-80 mix-blend-hard-light">
                <div className="absolute inset-0 bg-[repeating-conic-gradient(from_0deg_at_50%_50%,#0f172a_0deg,#475569_10deg,#0f172a_20deg)] animate-[spin_40s_linear_infinite]" />
             </div>
             
             {/* The Core Light (Silver/Pearl) - Enhanced brightness */}
             <div className="absolute inset-[25%] bg-[radial-gradient(circle_at_center,#f1f5f9_0%,#64748b_30%,transparent_70%)] mix-blend-plus-lighter opacity-90 animate-pulse" />
          </div>

          {/* SMOKE (Volumetric) - kept subtle */}
          <div className="absolute inset-0 pointer-events-none mix-blend-screen z-20">
             <div className="absolute inset-0 flex items-center justify-center opacity-30 animate-[spin_60s_linear_infinite_reverse]">
                <svg viewBox="0 0 400 400" className="w-full h-full" style={{ filter: "blur(15px)" }}>
                   <path d="M200 200 C 250 150 150 100 200 50" stroke="white" strokeWidth="15" fill="none" className="animate-[pulse_4s_ease-in-out_infinite]" />
                   <path d="M200 200 C 150 150 250 100 200 20" stroke="cyan" strokeWidth="10" fill="none" opacity="0.4" transform="rotate(90 200 200)" />
                </svg>
             </div>
          </div>

          {/* Vignette to sink the liquid deep */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_60%,black_100%)] pointer-events-none z-30" />
        </div>

      </motion.div>
    </div>
  );
};

export default LiquidBackground;
