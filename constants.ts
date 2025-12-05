import { Variants } from 'framer-motion';

export const COLORS = {
  liquidBase: '#020617', // slate-950 (Deep void)
  liquidSilver: '#cbd5e1', // slate-300 (Memory mist)
  liquidGlow: '#e2e8f0', // slate-200 (Bright threads)
  magicCyan: '#a5f3fc', // cyan-200 (Subtle magic)
  textMain: '#f1f5f9', // slate-100
  textDim: '#94a3b8', // slate-400
};

export const ANIMATION_VARIANTS: Variants = {
  fadeIn: {
    opacity: 0,
    y: 20,
    scale: 0.95,
    filter: "blur(5px)",
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
  },
  exit: {
    opacity: 0,
    y: -20,
    scale: 1.05,
    filter: "blur(10px)",
    transition: { duration: 0.8, ease: "easeInOut" }
  }
};
