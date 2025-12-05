import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ANIMATION_VARIANTS } from '../constants';
import { decryptMemory } from '../utils/crypto';
import { audio } from '../utils/audio';
import { TRANSLATIONS, Language } from '../utils/translations';

interface MemoryRevealProps {
  encryptedContent: string;
  onReset: () => void;
  onCreateNew: () => void;
  lang: Language;
}

const MemoryReveal: React.FC<MemoryRevealProps> = ({ encryptedContent, onReset, onCreateNew, lang }) => {
  const [key, setKey] = useState('');
  const [decryptedText, setDecryptedText] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);

  const t = TRANSLATIONS[lang];

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    setIsUnlocking(true);
    setError(false);
    audio.playLiquidInteraction();

    // Simulate a brief ritual delay
    setTimeout(() => {
      const result = decryptMemory(encryptedContent, key);
      if (result) {
        audio.playUnlockSuccess();
        setDecryptedText(result);
      } else {
        setError(true);
      }
      setIsUnlocking(false);
    }, 1200);
  };

  return (
    <AnimatePresence mode="wait">
      {!decryptedText ? (
        <motion.div 
          key="unlock-form"
          className="relative z-10 w-full max-w-md p-8 mx-auto text-center"
          initial="fadeIn"
          animate="visible"
          exit="exit"
          variants={ANIMATION_VARIANTS}
        >
          <div className="mb-8">
            <div className="w-16 h-16 border border-slate-600 rounded-full mx-auto mb-4 flex items-center justify-center animate-[spin_10s_linear_infinite]">
              <span className="font-cinzel text-xs text-slate-500">✦</span>
            </div>
            <h2 className="text-2xl font-cinzel text-slate-300 tracking-wider">
              {t.resides}
            </h2>
          </div>

          <form onSubmit={handleUnlock} className="flex flex-col gap-6 items-center">
            <input 
              type="password"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder={t.enterKey}
              className="w-full max-w-xs bg-transparent border-b border-slate-600 focus:border-cyan-200/50 text-center text-slate-100 p-2 outline-none font-cinzel tracking-widest transition-colors"
              autoFocus
            />
            
            {error && (
              <motion.p 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="text-red-300/60 text-sm font-serif italic"
              >
                {t.errorKey}
              </motion.p>
            )}

            <button 
              type="submit"
              disabled={!key || isUnlocking}
              className="mt-2 px-8 py-2 bg-slate-100/5 hover:bg-slate-100/10 border border-slate-500/30 rounded-full text-slate-200 font-cinzel text-sm tracking-[0.2em] uppercase transition-all duration-500 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] disabled:opacity-30"
            >
              {isUnlocking ? t.unsealing : t.reveal}
            </button>
            
            {/* Visual Separation */}
            <div className="w-full flex items-center justify-center my-2 opacity-40">
                <div className="h-px bg-slate-700 w-12"></div>
                <span className="font-cinzel text-[10px] text-slate-500 mx-3 tracking-widest uppercase">OR</span>
                <div className="h-px bg-slate-700 w-12"></div>
            </div>

            {/* High Visibility 'Create New' Button */}
            <button 
              type="button"
              onClick={onCreateNew}
              className="px-8 py-3 border border-cyan-400/50 hover:border-cyan-300 rounded-full text-cyan-100 font-cinzel text-xs tracking-[0.2em] uppercase transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.1)] hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] hover:bg-cyan-950/40 relative overflow-hidden group"
            >
              <span className="relative z-10">{t.createNew}</span>
              <div className="absolute inset-0 bg-cyan-400/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
          </form>
        </motion.div>
      ) : (
        <motion.div 
          key="memory-content"
          className="relative z-10 w-full max-w-2xl p-8 mx-auto"
          initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          {/* Decorative Lines */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-cyan-200/30" />
          
          <div className="text-center mb-12 mt-12">
            <h3 className="font-cinzel text-slate-500 text-sm tracking-[0.3em] uppercase mb-8">
              {t.restored}
            </h3>
            <p className="font-serif text-2xl md:text-3xl lg:text-4xl leading-relaxed text-transparent bg-clip-text bg-gradient-to-b from-slate-100 to-slate-400 drop-shadow-[0_0_15px_rgba(165,243,252,0.15)]">
              "{decryptedText}"
            </p>
          </div>

          <div className="flex flex-col items-center gap-6 mt-12">
            <button 
              onClick={onCreateNew}
              className="px-8 py-3 bg-slate-100/5 hover:bg-slate-100/10 border border-cyan-500/30 rounded-full text-cyan-100 font-cinzel text-xs tracking-[0.2em] uppercase transition-all duration-500 hover:shadow-[0_0_20px_rgba(165,243,252,0.2)]"
            >
              {t.createNew}
            </button>

            <button 
              onClick={onReset}
              className="text-slate-600 hover:text-slate-400 transition-colors font-cinzel text-xs tracking-widest uppercase border-b border-transparent hover:border-slate-600 pb-1"
            >
              {t.close}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MemoryReveal;