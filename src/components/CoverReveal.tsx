import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage, t } from '@/context/LanguageContext';
import { eventConfig } from '@/data/eventConfig';
import { Sparkles, GoldDivider } from '@/components/Decorations';

// ============================================================
// Cover Reveal — Royal rose-covered drape/curtain that parts
// open on tap. Static on load; "Open Invitation" button in
// center with soft pulsation. On tap: button fades with golden
// sparkle burst, curtains part with premium easing (~1.8s),
// then Bismillah + floral arch + names float up staggered.
// ============================================================

// Premium cubic-bezier easing for curtain parting
const CURTAIN_EASE: [number, number, number, number] = [0.7, 0, 0.3, 1];

type Phase = 'closed' | 'opening' | 'open';

export function CoverReveal({ onOpen }: { onOpen: () => void }) {
  const { lang } = useLanguage();
  const [phase, setPhase] = useState<Phase>('closed');
  const [burst, setBurst] = useState(false);

  const handleOpen = () => {
    setBurst(true);
    setPhase('opening');
    setTimeout(() => setBurst(false), 1200);
    setTimeout(() => {
      setPhase('open');
      onOpen();
    }, 1900);
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Deep maroon backdrop behind curtains */}
      <div className="absolute inset-0 bg-gradient-to-b from-maroon-950 via-maroon-900 to-maroon-950" />

      {/* Faint background content revealed behind curtain (Bismillah + names) */}
      <RevealedContent lang={lang} phase={phase} />

      {/* Left curtain */}
      <motion.div
        className="absolute top-0 bottom-0 left-0 w-1/2 z-30 will-change-transform"
        initial={{ x: '0%' }}
        animate={phase === 'closed' ? { x: '0%' } : { x: '-101%' }}
        transition={{ duration: 1.8, ease: CURTAIN_EASE }}
        style={{ transform: 'translateZ(0)' }}
      >
        <Curtain side="left" />
      </motion.div>

      {/* Right curtain */}
      <motion.div
        className="absolute top-0 bottom-0 right-0 w-1/2 z-30 will-change-transform"
        initial={{ x: '0%' }}
        animate={phase === 'closed' ? { x: '0%' } : { x: '101%' }}
        transition={{ duration: 1.8, ease: CURTAIN_EASE }}
        style={{ transform: 'translateZ(0)' }}
      >
        <Curtain side="right" />
      </motion.div>

      {/* Gold center seam (visible when closed) */}
      <AnimatePresence>
        {phase === 'closed' && (
          <motion.div
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px z-40 bg-gradient-to-b from-gold-400/0 via-gold-400/60 to-gold-400/0"
          />
        )}
      </AnimatePresence>

      {/* Open Invitation button + sparkle burst */}
      <AnimatePresence>
        {phase === 'closed' && (
          <motion.div
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4 }}
            className="absolute z-40 flex flex-col items-center"
          >
            <SparkleBurst active={burst} />
            <motion.button
              onClick={handleOpen}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative"
            >
              {/* Pulsing glow ring */}
              <motion.span
                className="absolute inset-0 rounded-full"
                animate={{ boxShadow: ['0 0 20px rgba(209,138,30,0.3)', '0 0 45px rgba(209,138,30,0.6)', '0 0 20px rgba(209,138,30,0.3)'] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              />
              <span className="relative flex items-center gap-2.5 rounded-full bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600 px-8 py-4 shadow-2xl shadow-gold-900/50 border border-gold-200/40">
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
                <span className={`relative text-maroon-950 font-semibold tracking-wide ${lang === 'ur' ? 'font-urdu text-lg' : 'font-serif text-base'}`}>
                  {lang === 'ur' ? 'دعوت نامہ کھولیں' : lang === 'roman_ur' ? 'Dawat Nama Kholein' : 'Open Invitation'}
                </span>
              </span>
            </motion.button>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className={`text-cream-300/40 text-xs mt-5 tracking-widest uppercase ${lang === 'ur' ? 'font-urdu' : ''}`}
            >
              {lang === 'ur' ? 'براہ کرم ٹیپ کریں' : lang === 'roman_ur' ? 'Bara-e-meharbani tap karein' : 'Please tap to begin'}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ============================================================
// Curtain — rose-covered royal drape panel (maroon + gold)
// ============================================================
function Curtain({ side }: { side: 'left' | 'right' }) {
  return (
    <div className="relative w-full h-full overflow-hidden">
      <svg
        viewBox="0 0 100 400"
        className="w-full h-full"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={`drape-${side}`} x1="0" y1="0" x2="1" y2="0">
            {side === 'left' ? (
              <>
                <stop offset="0%" stopColor="#4a0e21" />
                <stop offset="40%" stopColor="#6b1530" />
                <stop offset="80%" stopColor="#931d41" />
                <stop offset="100%" stopColor="#6b1530" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#6b1530" />
                <stop offset="20%" stopColor="#931d41" />
                <stop offset="60%" stopColor="#6b1530" />
                <stop offset="100%" stopColor="#4a0e21" />
              </>
            )}
          </linearGradient>
          <linearGradient id={`fold-${side}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.25" />
            <stop offset="50%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.25" />
          </linearGradient>
        </defs>

        {/* Drape body */}
        <rect width="100" height="400" fill={`url(#drape-${side})`} />

        {/* Vertical fold shadows for fabric texture */}
        {[10, 30, 50, 70, 90].map((x) => (
          <rect key={x} x={x - 1} y="0" width="2" height="400" fill={`url(#fold-${side})`} opacity="0.4" />
        ))}

        {/* Gold border edges */}
        {side === 'left' ? (
          <rect x="96" y="0" width="4" height="400" fill="#d18a1e" opacity="0.5" />
        ) : (
          <rect x="0" y="0" width="4" height="400" fill="#d18a1e" opacity="0.5" />
        )}

        {/* Gold inner trim */}
        {side === 'left' ? (
          <rect x="92" y="0" width="1.5" height="400" fill="#f4dd9c" opacity="0.3" />
        ) : (
          <rect x="6.5" y="0" width="1.5" height="400" fill="#f4dd9c" opacity="0.3" />
        )}

        {/* Rose pattern — scattered roses across drape */}
        <g opacity="0.45">
          {[
            { x: 15, y: 30 }, { x: 50, y: 55 }, { x: 80, y: 25 },
            { x: 25, y: 100 }, { x: 65, y: 120 }, { x: 40, y: 150 },
            { x: 75, y: 180 }, { x: 20, y: 210 }, { x: 50, y: 240 },
            { x: 80, y: 270 }, { x: 30, y: 300 }, { x: 60, y: 330 },
            { x: 15, y: 360 }, { x: 45, y: 385 },
          ].map((pos, i) => (
            <g key={i} transform={`translate(${pos.x},${pos.y})`}>
              <circle cx="0" cy="0" r="5" fill="#931d41" opacity="0.6" />
              <circle cx="0" cy="0" r="3.5" fill="#db5474" opacity="0.5" />
              <circle cx="0" cy="0" r="2" fill="#f4dd9c" opacity="0.4" />
              {/* Tiny leaves */}
              <path d="M-4 1 C -6 -1 -8 0 -7 2" stroke="#15803d" strokeWidth="0.4" fill="none" opacity="0.4" />
              <path d="M4 1 C 6 -1 8 0 7 2" stroke="#15803d" strokeWidth="0.4" fill="none" opacity="0.4" />
            </g>
          ))}
        </g>

        {/* Gold geometric border top & bottom */}
        <g opacity="0.3">
          {Array.from({ length: 5 }).map((_, i) => (
            <g key={`top-${i}`} transform={`translate(${10 + i * 20}, 8)`}>
              <path d="M0 -3 L 3 0 L 0 3 L -3 0 Z" stroke="#f4dd9c" strokeWidth="0.3" fill="none" />
            </g>
          ))}
          {Array.from({ length: 5 }).map((_, i) => (
            <g key={`bot-${i}`} transform={`translate(${10 + i * 20}, 392)`}>
              <path d="M0 -3 L 3 0 L 0 3 L -3 0 Z" stroke="#f4dd9c" strokeWidth="0.3" fill="none" />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

// ============================================================
// Sparkle Burst — golden sparkle particles radiating outward
// ============================================================
function SparkleBurst({ active }: { active: boolean }) {
  const particles = useMemo(
    () =>
      Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const dist = 50 + Math.random() * 40;
        return {
          id: i,
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist,
          size: 4 + Math.random() * 6,
          delay: Math.random() * 0.2,
        };
      }),
    []
  );

  if (!active) return null;

  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
          animate={{ x: p.x, y: p.y, opacity: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: p.delay, ease: 'easeOut' }}
          className="absolute"
          style={{ width: p.size, height: p.size }}
        >
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z" fill="#f4dd9c" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

// ============================================================
// Revealed Content — Bismillah, floral arch, names that float
// up behind the parting curtains with staggered fade-in
// ============================================================
function RevealedContent({ lang, phase }: { lang: 'en' | 'ur' | 'roman_ur'; phase: Phase }) {
  const isOpen = phase === 'opening' || phase === 'open';

  return (
    <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center max-w-md">
      {/* Floral arch */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isOpen ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="mb-4"
      >
        <FloralArch />
      </motion.div>

      {/* Bismillah */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isOpen ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1, delay: 0.95 }}
        className="mb-5"
      >
        <p className="font-arabic text-3xl text-gold-300 mb-2" dir="rtl">
          {eventConfig.bismillah.arabic}
        </p>
        <p className={`text-cream-300/60 text-xs italic max-w-xs ${lang === 'ur' ? 'font-urdu' : ''}`}>
          {t(eventConfig.bismillah.translation, lang)}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        animate={isOpen ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        <GoldDivider width={200} className="mb-5" />
      </motion.div>

      {/* Couple names */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isOpen ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1, delay: 1.1 }}
      >
        <p className={`text-cream-200/70 text-xs tracking-[0.25em] uppercase mb-3 ${lang === 'ur' ? 'font-urdu' : ''}`}>
          {t(eventConfig.eventType, lang)}
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-gold-gradient leading-tight">
          {eventConfig.coupleNames.groom}
        </h1>
        <p className="font-display italic text-2xl text-blush-300 my-1">&</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-gold-gradient leading-tight">
          {eventConfig.coupleNames.bride}
        </h1>
      </motion.div>
    </div>
  );
}

// ============================================================
// Floral Arch — decorative arch framing the revealed content
// ============================================================
function FloralArch() {
  return (
    <svg width="220" height="60" viewBox="0 0 220 60" fill="none">
      {/* Arch curve */}
      <path d="M10 55 C 40 10 80 5 110 5 C 140 5 180 10 210 55" stroke="#d18a1e" strokeWidth="0.8" opacity="0.5" fill="none" />
      <path d="M10 55 C 40 14 80 9 110 9 C 140 9 180 14 210 55" stroke="#f4dd9c" strokeWidth="0.4" opacity="0.3" fill="none" />
      {/* Center rose */}
      <g transform="translate(110,5)">
        <circle cx="0" cy="0" r="6" fill="#931d41" opacity="0.6" />
        <circle cx="0" cy="0" r="4" fill="#db5474" opacity="0.5" />
        <circle cx="0" cy="0" r="2" fill="#f4dd9c" opacity="0.6" />
      </g>
      {/* Side roses + leaves */}
      <g transform="translate(40,22)">
        <circle cx="0" cy="0" r="4" fill="#931d41" opacity="0.5" />
        <circle cx="0" cy="0" r="2" fill="#db5474" opacity="0.4" />
        <path d="M-5 2 C -8 0 -10 2 -8 4" stroke="#15803d" strokeWidth="0.5" fill="none" opacity="0.4" />
      </g>
      <g transform="translate(180,22)">
        <circle cx="0" cy="0" r="4" fill="#931d41" opacity="0.5" />
        <circle cx="0" cy="0" r="2" fill="#db5474" opacity="0.4" />
        <path d="M5 2 C 8 0 10 2 8 4" stroke="#15803d" strokeWidth="0.5" fill="none" opacity="0.4" />
      </g>
      {/* Hanging vines */}
      <path d="M55 30 C 58 38 55 45 52 52" stroke="#15803d" strokeWidth="0.5" fill="none" opacity="0.4" />
      <path d="M165 30 C 162 38 165 45 168 52" stroke="#15803d" strokeWidth="0.5" fill="none" opacity="0.4" />
      {/* Small petals */}
      <circle cx="75" cy="18" r="1.5" fill="#f4dd9c" opacity="0.4" />
      <circle cx="145" cy="18" r="1.5" fill="#f4dd9c" opacity="0.4" />
      <circle cx="95" cy="12" r="1" fill="#d18a1e" opacity="0.3" />
      <circle cx="125" cy="12" r="1" fill="#d18a1e" opacity="0.3" />
    </svg>
  );
}
