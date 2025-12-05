
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ANIMATION_VARIANTS } from '../constants';
import { enhanceMemoryText } from '../services/geminiService';
import { TRANSLATIONS, Language } from '../utils/translations';

interface MemoryFormProps {
  onEncrypt: (text: string, key: string) => void;
  lang: Language;
}

const MemoryForm: React.FC<MemoryFormProps> = ({ onEncrypt, lang }) => {
  const [memory, setMemory] = useState('');
  const [secretKey, setSecretKey] = useState('');
  const [isEnhancing, setIsEnhancing] = useState(false);
  
  const t = TRANSLATIONS[lang];

  const handleEnhance = async () => {
    if (!memory) return;
    setIsEnhancing(true);
    const enhanced = await enhanceMemoryText(memory, lang);
    setMemory(enhanced);
    setIsEnhancing(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (memory && secretKey) {
      onEncrypt(memory, secretKey);
    }
  };

  return (
    <motion.div 
      className="relative z-10 w-full max-w-lg p-8 mx-auto text-center"
      initial="fadeIn"
      animate="visible"
      exit="exit"
      variants={ANIMATION_VARIANTS}
    >
      <h2 className="text-3xl md:text-4xl font-cinzel text-slate-200 mb-2 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
        {t.extractTitle}
      </h2>
      <p className="text-slate-400 italic mb-8 font-light text-lg font-serif">
        {t.extractQuote}
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="relative group">
          <textarea 
            value={memory}
            onChange={(e) => setMemory(e.target.value)}
            placeholder={t.placeholder}
            className="w-full bg-slate-900/30 backdrop-blur-md border-b border-slate-600 focus:border-cyan-200/50 text-slate-100 p-4 h-40 resize-none outline-none transition-colors duration-500 font-serif text-xl leading-relaxed placeholder:text-slate-600 rounded-t-lg"
            autoFocus
          />
          {/* Enhance Button (Gemini) */}
          <button
            type="button"
            onClick={handleEnhance}
            disabled={isEnhancing || !memory}
            className="absolute bottom-4 right-4 text-xs tracking-widest uppercase text-cyan-200/60 hover:text-cyan-100 disabled:opacity-30 transition-colors flex items-center gap-1 font-cinzel"
          >
            {isEnhancing ? (
              <span className="animate-pulse">{t.weaving}</span>
            ) : (
              <>
                <span>✦ {t.enhance}</span>
              </>
            )}
          </button>
        </div>

        <div className="relative">
          <input 
            type="text"
            value={secretKey}
            onChange={(e) => setSecretKey(e.target.value)}
            placeholder={t.keyPlaceholder}
            className="w-full bg-slate-900/30 backdrop-blur-md border-b border-slate-600 focus:border-cyan-200/50 text-center text-slate-100 p-3 outline-none transition-colors duration-500 font-cinzel tracking-widest rounded-t-lg"
          />
        </div>

        <div className="flex justify-center gap-6 mt-4">
          <button 
            type="submit"
            disabled={!memory || !secretKey}
            className="px-8 py-2 bg-slate-100/5 hover:bg-slate-100/10 border border-slate-500/30 rounded-full text-cyan-100 font-cinzel text-sm tracking-[0.2em] uppercase transition-all duration-500 shadow-[0_0_15px_rgba(165,243,252,0.1)] hover:shadow-[0_0_25px_rgba(165,243,252,0.2)] disabled:opacity-30 disabled:cursor-not-allowed"
          >
            {t.cast}
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default MemoryForm;
