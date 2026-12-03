import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage, t } from '@/context/LanguageContext';
import { eventConfig, getPrimaryCeremony, EVENT_TIMEZONE } from '@/data/eventConfig';
import { Sparkles, GoldDivider, FloralCorner } from '@/components/Decorations';

// ============================================================
// Date Reveal — an ornamental card that opens on tap to reveal
// the wedding date with a satisfying animation.
// ============================================================
export function DateReveal() {
  const { lang } = useLanguage();
  const [opened, setOpened] = useState(false);
  const primary = getPrimaryCeremony();
  const date = new Date(primary.date);

  // Always format in the event's timezone so guests abroad see the right day.
  const tz = EVENT_TIMEZONE;
  const dateStr = date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: tz,
  });

  const part = (opts: Intl.DateTimeFormatOptions) =>
    Number(date.toLocaleDateString('en-US', { ...opts, timeZone: tz }));
  const URDU_MONTHS = ['جنوری','فروری','مارچ','اپریل','مئی','جون','جولائی','اگست','ستمبر','اکتوبر','نومبر','دسمبر'];
  const urduDate = `${part({ day: 'numeric' })} ${URDU_MONTHS[part({ month: 'numeric' }) - 1]} ${part({ year: 'numeric' })}`;
  const romanDate = date.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: tz });

  const displayDate = lang === 'ur' ? urduDate : lang === 'roman_ur' ? romanDate : dateStr;

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-maroon-950 via-maroon-900 to-emerald-950 px-6 py-20">
      <Sparkles count={10} />

      <div className="relative z-10 flex flex-col items-center max-w-md w-full">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className={`font-serif text-2xl text-gold-gradient mb-2 ${lang === 'ur' ? 'font-urdu' : ''}`}
        >
          {lang === 'ur' ? 'تاریخ معلوم کریں' : lang === 'roman_ur' ? 'Tareekh maloom karein' : 'Discover the Date'}
        </motion.h2>
        <p className={`text-cream-300/60 text-sm mb-8 ${lang === 'ur' ? 'font-urdu' : ''}`}>
          {lang === 'ur' ? 'کارڈ کھولنے کے لیے ٹیپ کریں' : lang === 'roman_ur' ? 'Card khulne ke liye tap karein' : 'Tap the card to reveal'}
        </p>

        {/* Closed / Open card */}
        <div className="relative" style={{ perspective: '1000px' }}>
          <motion.div
            onClick={() => setOpened(!opened)}
            className="relative w-64 h-80 cursor-pointer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <AnimatePresence mode="wait">
              {!opened ? (
                /* Closed card — ornate envelope */
                <motion.div
                  key="closed"
                  initial={{ opacity: 0, rotateY: 0 }}
                  animate={{ opacity: 1, rotateY: 0 }}
                  exit={{ opacity: 0, rotateY: -180 }}
                  transition={{ duration: 0.8 }}
                  className="absolute inset-0"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <div className="relative w-full h-full rounded-2xl bg-gradient-to-b from-maroon-800 to-maroon-950 border-2 border-gold-500/50 shadow-2xl overflow-hidden">
                    <FloralCorner className="absolute top-0 left-0" size={70} color="#d18a1e" accent="#f4dd9c" />
                    <FloralCorner className="absolute top-0 right-0" size={70} flipX color="#d18a1e" accent="#f4dd9c" />
                    <FloralCorner className="absolute bottom-0 left-0" size={70} flipY color="#d18a1e" accent="#f4dd9c" />
                    <FloralCorner className="absolute bottom-0 right-0" size={70} flipX flipY color="#d18a1e" accent="#f4dd9c" />

                    {/* Wax seal */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <motion.div
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        className="relative"
                      >
                        <svg width="80" height="80" viewBox="0 0 80 80">
                          <circle cx="40" cy="40" r="36" fill="#931d41" stroke="#d18a1e" strokeWidth="1" />
                          <circle cx="40" cy="40" r="30" fill="none" stroke="#f4dd9c" strokeWidth="0.5" opacity="0.5" />
                          <text x="40" y="47" textAnchor="middle" className="font-serif" fill="#f4dd9c" fontSize="18" fontWeight="700">
                            {eventConfig.coupleMonogram}
                          </text>
                        </svg>
                      </motion.div>
                      <p className={`text-cream-300/50 text-xs mt-4 tracking-widest uppercase ${lang === 'ur' ? 'font-urdu' : ''}`}>
                        {lang === 'ur' ? 'کھولیں' : lang === 'roman_ur' ? 'Kholein' : 'Open'}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ) : (
                /* Open card — date revealed */
                <motion.div
                  key="open"
                  initial={{ opacity: 0, rotateY: 180 }}
                  animate={{ opacity: 1, rotateY: 0 }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="absolute inset-0"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <div className="relative w-full h-full rounded-2xl bg-gradient-to-b from-emerald-900 to-maroon-950 border-2 border-gold-500/60 shadow-2xl overflow-hidden animate-glow">
                    <FloralCorner className="absolute top-0 left-0" size={70} color="#15803d" accent="#f4dd9c" />
                    <FloralCorner className="absolute top-0 right-0" size={70} flipX color="#15803d" accent="#f4dd9c" />
                    <FloralCorner className="absolute bottom-0 left-0" size={70} flipY color="#15803d" accent="#f4dd9c" />
                    <FloralCorner className="absolute bottom-0 right-0" size={70} flipX flipY color="#15803d" accent="#f4dd9c" />

                    <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.4, duration: 0.6, type: 'spring' }}
                      >
                        <svg width="50" height="50" viewBox="0 0 50 50" fill="none">
                          <circle cx="25" cy="25" r="22" stroke="#f4dd9c" strokeWidth="0.5" opacity="0.4" />
                          <path d="M25 8 L 28 20 L 40 22 L 30 30 L 33 42 L 25 35 L 17 42 L 20 30 L 10 22 L 22 20 Z" fill="#f4dd9c" opacity="0.8" />
                        </svg>
                      </motion.div>

                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.5 }}
                        className={`text-gold-300 text-sm tracking-widest uppercase mt-4 mb-2 ${lang === 'ur' ? 'font-urdu' : ''}`}
                      >
                        {lang === 'ur' ? 'تاریخ' : lang === 'roman_ur' ? 'Tareekh' : 'The Date'}
                      </motion.p>

                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.8, duration: 0.6, type: 'spring' }}
                      >
                        <p className={`font-serif text-2xl text-gold-gradient leading-tight ${lang === 'ur' ? 'font-urdu' : ''}`}>
                          {displayDate}
                        </p>
                      </motion.div>

                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 1, duration: 0.5 }}
                      >
                        <GoldDivider width={160} className="mt-4" />
                      </motion.div>

                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2, duration: 0.5 }}
                        className={`text-cream-200/70 text-sm mt-4 ${lang === 'ur' ? 'font-urdu' : ''}`}
                      >
                        {t(primary.time, lang)}
                      </motion.p>
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.4, duration: 0.5 }}
                        className={`text-blush-300/60 text-xs mt-1 ${lang === 'ur' ? 'font-urdu' : ''}`}
                      >
                        {t(primary.venueName, lang)}
                      </motion.p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {opened && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
            className={`text-cream-300/40 text-xs mt-6 ${lang === 'ur' ? 'font-urdu' : ''}`}
          >
            {lang === 'ur' ? 'دوبارہ بند کرنے کے لیے ٹیپ کریں' : lang === 'roman_ur' ? 'Dobara band karne ke liye tap karein' : 'Tap to close again'}
          </motion.p>
        )}
      </div>
    </section>
  );
}
