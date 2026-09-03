import { motion } from 'framer-motion';
import { useLanguage, t } from '@/context/LanguageContext';
import { eventConfig } from '@/data/eventConfig';
import { Sparkles, GoldDivider, FloralCorner, SectionHeading } from '@/components/Decorations';

// ============================================================
// Host Family / Compliments Section — "With Best Compliments From"
// heading with host family names, framed with decorative elements.
// ============================================================
export function HostFamilySection() {
  const { lang } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-maroon-900 via-maroon-950 to-maroon-900 px-6 py-20">
      <Sparkles count={8} />

      <FloralCorner className="absolute top-4 left-4" size={90} color="#931d41" accent="#d18a1e" />
      <FloralCorner className="absolute top-4 right-4" size={90} flipX color="#931d41" accent="#d18a1e" />
      <FloralCorner className="absolute bottom-4 left-4" size={90} flipY color="#931d41" accent="#d18a1e" />
      <FloralCorner className="absolute bottom-4 right-4" size={90} flipX flipY color="#931d41" accent="#d18a1e" />

      <div className="relative z-10 flex flex-col items-center text-center max-w-md mx-auto">
        <SectionHeading className="mb-6">
          <span className={lang === 'ur' ? 'font-urdu' : ''}>
            {lang === 'ur' ? 'بہترین تہہ دلوں سے' : lang === 'roman_ur' ? 'Behtareen teh-e-dilon se' : 'With Best Compliments From'}
          </span>
        </SectionHeading>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-4 mt-4"
        >
          {eventConfig.hostFamilyNames.map((family, i) => (
            <motion.div
              key={family}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="relative"
            >
              <div className="rounded-xl border border-gold-400/30 bg-gradient-to-b from-maroon-800/40 to-maroon-950/40 px-8 py-4 backdrop-blur-sm">
                <p className={`font-serif text-xl text-gold-gradient ${lang === 'ur' ? 'font-urdu' : ''}`}>
                  {family}
                </p>
              </div>
              {/* Decorative dots */}
              {i < eventConfig.hostFamilyNames.length - 1 && (
                <div className="flex items-center justify-center gap-1 mt-3">
                  <span className="w-1 h-1 rounded-full bg-gold-400/40" />
                  <span className="w-1 h-1 rounded-full bg-gold-400/30" />
                  <span className="w-1 h-1 rounded-full bg-gold-400/40" />
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>

        <GoldDivider width={200} className="mt-8" />

        {/* Dua */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6"
        >
          <p className="font-arabic text-xl text-gold-200/90 mb-3" dir="rtl">
            {eventConfig.dua.arabic}
          </p>
          <p className={`text-cream-300/60 text-xs italic max-w-xs ${lang === 'ur' ? 'font-urdu' : ''}`}>
            {t(eventConfig.dua.translation, lang)}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
