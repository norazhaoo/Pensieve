
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TRANSLATIONS, Language } from '../utils/translations';

interface ShareModalProps {
  link: string;
  onClose: () => void;
  lang: Language;
}

const ShareModal: React.FC<ShareModalProps> = ({ link, onClose, lang }) => {
  const [copied, setCopied] = useState(false);
  const t = TRANSLATIONS[lang];

  const handleCopy = () => {
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} />
      <div className="relative bg-slate-900 border border-slate-700 p-8 max-w-sm w-full rounded-2xl shadow-[0_0_50px_rgba(165,243,252,0.1)] text-center">
        
        <div className="w-12 h-12 rounded-full border border-cyan-500/30 flex items-center justify-center mx-auto mb-4 bg-cyan-950/30 animate-pulse">
          <span className="text-cyan-200 text-xl">✦</span>
        </div>

        <h3 className="font-cinzel text-2xl text-slate-100 mb-2 tracking-wider">{t.boundTitle}</h3>
        <p className="font-serif text-slate-400 mb-8 italic text-sm">
          {t.boundQuote}
        </p>
        
        {/* Hidden Input for Screen Readers / Fallback but visually hidden */}
        <input className="sr-only" readOnly value={link} />

        <div className="flex flex-col gap-3">
          <button 
            onClick={handleCopy}
            className="w-full py-3 bg-gradient-to-r from-cyan-950 to-slate-900 border border-cyan-700/50 hover:border-cyan-500 rounded text-cyan-100 font-cinzel text-sm tracking-widest uppercase transition-all shadow-[0_0_15px_rgba(0,0,0,0.5)] hover:shadow-[0_0_20px_rgba(8,145,178,0.2)] group"
          >
            {copied ? (
              <span className="flex items-center justify-center gap-2">
                <span>✓</span> {t.copied}
              </span>
            ) : (
              <span className="group-hover:text-white transition-colors">{t.copy}</span>
            )}
          </button>
          
          <button 
            onClick={onClose}
            className="mt-2 text-slate-600 hover:text-slate-500 text-xs font-serif italic"
          >
            {t.dismiss}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ShareModal;
