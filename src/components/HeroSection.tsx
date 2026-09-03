import { motion } from 'framer-motion';
import { useLanguage, t } from '@/context/LanguageContext';
import { eventConfig } from '@/data/eventConfig';
import { FloatingPetals, Sparkles, FloralCorner, GoldDivider } from '@/components/Decorations';

export function HeroSection() {
  const { lang } = useLanguage();

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-maroon-950 via-maroon-900 to-maroon-950 px-6 py-20">
      <FloatingPetals count={10} />
      <Sparkles count={10} />

      <FloralCorner className="absolute top-4 left-4" size={100} color="#931d41" accent="#d18a1e" />
      <FloralCorner className="absolute top-4 right-4" size={100} flipX color="#931d41" accent="#d18a1e" />

      <div className="relative z-10 flex flex-col items-center text-center max-w-md">
        {/* Bismillah */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-8"
        >
          <p className="font-arabic text-3xl text-gold-300 mb-3" dir="rtl">
            {eventConfig.bismillah.arabic}
          </p>
          <p className="text-cream-300/70 text-sm italic max-w-xs">
            {t(eventConfig.bismillah.translation, lang)}
          </p>
        </motion.div>

        <GoldDivider width={200} className="mb-8" />

        {/* Invitation wording */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className={`text-cream-200/80 text-base leading-relaxed mb-8 max-w-sm ${lang === 'ur' ? 'font-urdu text-right' : ''}`}
        >
          {t(eventConfig.invitationWording, lang)}
        </motion.p>

        {/* Couple names */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="relative"
        >
          {/* Decorative frame around names */}
          <div className="absolute -inset-8 pointer-events-none">
            <svg viewBox="0 0 300 200" className="w-full h-full" fill="none">
              <path d="M150 10 C 200 10 280 30 280 80 C 280 130 200 190 150 190 C 100 190 20 130 20 80 C 20 30 100 10 150 10 Z" stroke="#d18a1e" strokeWidth="0.5" opacity="0.3" fill="none" />
            </svg>
          </div>

          <h1 className="font-serif text-5xl sm:text-6xl text-gold-gradient leading-tight">
            {eventConfig.coupleNames.groom}
          </h1>
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="my-2"
          >
            <p className="font-display italic text-3xl text-blush-300">&</p>
          </motion.div>
          <h1 className="font-serif text-5xl sm:text-6xl text-gold-gradient leading-tight">
            {eventConfig.coupleNames.bride}
          </h1>
        </motion.div>

        {/* Quran ayah */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-10 max-w-sm"
        >
          <p className="font-arabic text-xl text-gold-200/90 leading-loose mb-3" dir="rtl">
            {eventConfig.quranAyah.arabic}
          </p>
          <p className={`text-cream-300/60 text-xs italic leading-relaxed ${lang === 'ur' ? 'font-urdu text-right' : ''}`}>
            {t(eventConfig.quranAyah.translation, lang)}
          </p>
          <p className="text-gold-400/50 text-xs mt-2 tracking-wide">
            {eventConfig.quranAyah.reference}
          </p>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className={`text-cream-300/50 text-xs tracking-widest uppercase ${lang === 'ur' ? 'font-urdu' : ''}`}>
          {lang === 'ur' ? 'نیچے سکرول کریں' : lang === 'roman_ur' ? 'Neeche scroll karein' : 'Scroll Down'}
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 4 V 20 M6 14 L 12 20 L 18 14" stroke="#f4dd9c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
