import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { getPrimaryCeremony } from '@/data/eventConfig';
import { Sparkles, GoldDivider } from '@/components/Decorations';

// ============================================================
// Countdown Timer — styled to match the rich theme, with
// animated number transitions. Counts down to the Nikah date.
// ============================================================
function getTimeLeft(targetMs: number) {
  const diff = Math.max(0, targetMs - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function CountdownTimer() {
  const { lang } = useLanguage();
  const primary = getPrimaryCeremony();
  // A plain number is a stable dependency (a new Date object every render is not).
  const targetMs = new Date(primary.date).getTime();

  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(targetMs));

  useEffect(() => {
    setTimeLeft(getTimeLeft(targetMs));
    const interval = setInterval(() => setTimeLeft(getTimeLeft(targetMs)), 1000);
    return () => clearInterval(interval);
  }, [targetMs]);

  const labels = {
    days: { en: 'Days', ur: 'دن', roman_ur: 'Din' },
    hours: { en: 'Hours', ur: 'گھنٹے', roman_ur: 'Ghantay' },
    minutes: { en: 'Minutes', ur: 'منٹ', roman_ur: 'Minute' },
    seconds: { en: 'Seconds', ur: 'سیکنڈ', roman_ur: 'Second' },
  };

  const units = [
    { key: 'days', value: timeLeft.days },
    { key: 'hours', value: timeLeft.hours },
    { key: 'minutes', value: timeLeft.minutes },
    { key: 'seconds', value: timeLeft.seconds },
  ] as const;

  return (
    <section className="relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-emerald-950 via-maroon-950 to-maroon-900 px-6 py-16">
      <Sparkles count={8} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 flex flex-col items-center max-w-md w-full"
      >
        <h2 className={`font-serif text-2xl text-gold-gradient mb-2 ${lang === 'ur' ? 'font-urdu' : ''}`}>
          {lang === 'ur' ? 'شادی تک وقت' : lang === 'roman_ur' ? 'Shadi tak waqt' : 'Counting Down'}
        </h2>
        <GoldDivider width={200} className="mb-8" />

        <div className="grid grid-cols-4 gap-2 sm:gap-4 w-full">
          {units.map((unit) => (
            <motion.div
              key={unit.key}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, type: 'spring' }}
              className="flex flex-col items-center"
            >
              <div className="relative w-full aspect-square rounded-xl bg-gradient-to-b from-maroon-800/80 to-maroon-950/80 border border-gold-500/30 flex items-center justify-center overflow-hidden backdrop-blur-sm">
                {/* Inner glow */}
                <div className="absolute inset-0 bg-gradient-to-t from-gold-500/5 to-transparent" />
                <AnimatePresence mode="popLayout">
                  <motion.span
                    key={unit.value}
                    initial={{ y: -30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 30, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="relative font-serif text-2xl sm:text-4xl text-gold-gradient font-bold"
                  >
                    {String(unit.value).padStart(2, '0')}
                  </motion.span>
                </AnimatePresence>
              </div>
              <p className={`text-cream-300/60 text-[10px] sm:text-xs mt-2 tracking-widest uppercase ${lang === 'ur' ? 'font-urdu' : ''}`}>
                {labels[unit.key][lang]}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className={`text-blush-300/50 text-sm mt-6 text-center ${lang === 'ur' ? 'font-urdu' : ''}`}
        >
          {lang === 'ur' ? 'ہماری خوشی میں شامل ہوں' : lang === 'roman_ur' ? 'Hamari khushi mein shamil hon' : 'Join us in our happiness'}
        </motion.p>
      </motion.div>
    </section>
  );
}
