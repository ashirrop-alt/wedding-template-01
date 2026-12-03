import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { eventConfig } from '@/data/eventConfig';
import { useState, useEffect } from 'react';

// ============================================================
// Language Switcher Pill — persistent top-right pill with
// clear text labels (EN | اردو | Roman Urdu). One-time soft
// glow/pulse on first load so users notice it.
// ============================================================
export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();
  const [glow, setGlow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setGlow(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  const languages = [
    { code: 'en' as const, label: 'EN' },
    { code: 'ur' as const, label: 'اردو' },
    { code: 'roman_ur' as const, label: 'Roman Urdu' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="fixed top-4 right-4 z-[60]"
    >
      <motion.div
        animate={
          glow
            ? { boxShadow: ['0 0 0px rgba(209,138,30,0)', '0 0 20px rgba(209,138,30,0.5)', '0 0 0px rgba(209,138,30,0)'] }
            : { boxShadow: '0 0 0px rgba(209,138,30,0)' }
        }
        transition={glow ? { duration: 2, repeat: 2, ease: 'easeInOut' } : { duration: 0.5 }}
        className="flex items-center gap-0.5 rounded-full border border-gold-400/40 bg-maroon-950/80 backdrop-blur-md px-1.5 py-1 shadow-lg"
      >
        {languages.map((l, i) => (
          <div key={l.code} className="flex items-center">
            {i > 0 && <span className="text-gold-500/30 text-[10px] select-none">|</span>}
            <motion.button
              onClick={() => setLang(l.code)}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              className={`px-2.5 py-1 rounded-full text-xs transition-colors ${
                lang === l.code
                  ? 'bg-gold-500/25 text-gold-200 font-semibold'
                  : 'text-cream-300/60 hover:text-gold-300'
              } ${l.code === 'ur' ? 'font-urdu' : 'font-sans'}`}
            >
              {l.label}
            </motion.button>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}

// ============================================================
// Monogram — small tasteful logo in top-left corner throughout
// ============================================================
export function Monogram() {
  return (
    <div className="fixed top-4 left-4 z-40 pointer-events-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <circle cx="18" cy="18" r="16" stroke="#d18a1e" strokeWidth="0.5" opacity="0.4" fill="none" />
          <circle cx="18" cy="18" r="14" stroke="#f4dd9c" strokeWidth="0.3" opacity="0.3" fill="none" />
          <text x="18" y="23" textAnchor="middle" className="font-serif" fill="#f4dd9c" fontSize="12" fontWeight="700" opacity="0.7">
            {eventConfig.brandMonogram}
          </text>
        </svg>
      </motion.div>
    </div>
  );
}
