
import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import LiquidBackground from './components/LiquidBackground';
import MemoryForm from './components/MemoryForm';
import MemoryReveal from './components/MemoryReveal';
import ShareModal from './components/ShareModal';
import { AppMode } from './types';
import { encryptMemory, encodePayload, decodePayload } from './utils/crypto';
import { audio } from './utils/audio';
import { TRANSLATIONS, Language } from './utils/translations';

const App: React.FC = () => {
  // Start in CREATE mode by default per requirement
  const [mode, setMode] = useState<AppMode>(AppMode.CREATE);
  const [hashData, setHashData] = useState<string | null>(null);
  const [shareLink, setShareLink] = useState<string | null>(null);
  const [lang, setLang] = useState<Language>('en');

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    // Check for hash on load. If present, it overrides the default CREATE mode.
    const hash = window.location.hash;
    if (hash && hash.startsWith('#m=')) {
      const payload = hash.substring(3); // Remove #m=
      const decoded = decodePayload(payload);
      if (decoded) {
        setHashData(decoded);
        setMode(AppMode.UNLOCK);
      } else {
        // Invalid hash, clear it and go to create
        cleanUrl();
        setMode(AppMode.CREATE);
      }
    }
  }, []);

  // Helper to cleanly remove the hash without reload
  const cleanUrl = () => {
      try {
          if (window.history && window.history.replaceState) {
              window.history.replaceState(null, '', window.location.pathname);
          } else {
              window.location.hash = '';
          }
      } catch (e) {
          console.error("Failed to clean URL", e);
      }
  };

  // Initialize audio on first user interaction
  const handleInteraction = () => {
    audio.init();
  };

  const handleCreateStart = () => {
    handleInteraction();
    audio.playLiquidInteraction();
    setMode(AppMode.CREATE);
  };

  const handleEncrypt = (text: string, key: string) => {
    audio.playSparkle();
    const encrypted = encryptMemory(text, key);
    if (!encrypted) return; 

    const payload = encodePayload(encrypted);
    const link = `${window.location.origin}${window.location.pathname}#m=${payload}`;
    
    setShareLink(link);
    // Stay in create mode, form acts as "success" state underneath modal
    setMode(AppMode.CREATE); 
  };

  const handleReset = () => {
    // When closing a viewed memory, go back to CREATE and clean URL
    setHashData(null);
    setShareLink(null);
    cleanUrl();
    setMode(AppMode.CREATE);
  };

  const handleCreateNew = () => {
    audio.playLiquidInteraction();
    
    // 1. Reset critical state first
    setHashData(null);
    setShareLink(null);
    
    // 2. Force clean URL history
    cleanUrl();
    
    // 3. Force switch mode
    setMode(AppMode.CREATE);
  };

  const toggleLang = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering background interaction
    setLang(prev => prev === 'en' ? 'zh' : 'en');
  };

  // Determine liquid intensity based on state
  const liquidIntensity = mode === AppMode.UNLOCK || mode === AppMode.VIEW ? 'storm' : mode === AppMode.CREATE ? 'active' : 'idle';

  return (
    <div 
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-slate-950 font-serif"
      onClick={handleInteraction} // Capture first click anywhere to start audio engine
    >
      
      {/* Visual Background - The Pensieve */}
      <LiquidBackground intensity={liquidIntensity} />

      {/* Language Switcher */}
      <div className="absolute top-6 right-6 z-50">
        <button 
          onClick={toggleLang}
          className="font-cinzel text-xs tracking-widest text-slate-500 hover:text-cyan-200 transition-colors duration-300 border border-slate-800 hover:border-cyan-900 px-3 py-1 rounded bg-slate-950/50 backdrop-blur-sm"
        >
          {lang === 'en' ? 'EN / 中' : '中 / EN'}
        </button>
      </div>

      {/* Main Content Overlay */}
      <div className="relative z-10 w-full flex flex-col items-center justify-center min-h-[100dvh]">
        <AnimatePresence mode="wait">
          
          {/* CREATE MODE - Default Screen */}
          {mode === AppMode.CREATE && (
            <MemoryForm key="create" onEncrypt={handleEncrypt} lang={lang} />
          )}

          {/* UNLOCK / VIEW MODE */}
          {(mode === AppMode.UNLOCK || mode === AppMode.VIEW) && hashData && (
            <MemoryReveal 
              key="reveal" 
              encryptedContent={hashData} 
              onReset={handleReset}
              onCreateNew={handleCreateNew}
              lang={lang} 
            />
          )}

        </AnimatePresence>
      </div>

      {/* Share Modal */}
      <AnimatePresence>
        {shareLink && (
          <ShareModal 
            link={shareLink} 
            onClose={() => setShareLink(null)} 
            lang={lang}
          />
        )}
      </AnimatePresence>

      {/* Footer Branding */}
      <div className="absolute bottom-8 left-0 right-0 text-center pointer-events-none opacity-40">
        <span className="font-cinzel text-[10px] text-slate-500 tracking-[0.5em] uppercase drop-shadow-lg">
          {t.footer}
        </span>
      </div>
    </div>
  );
};

export default App;
