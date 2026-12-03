import { motion } from 'framer-motion';
import { useLanguage, t } from '@/context/LanguageContext';
import { eventConfig, EVENT_TIMEZONE, type Ceremony } from '@/data/eventConfig';
import { Sparkles, GoldDivider, FloralCorner, SectionHeading } from '@/components/Decorations';
import { MapPin, Clock, Navigation } from 'lucide-react';

// ============================================================
// Venue Section — one beautifully framed card per ceremony.
// Each card has venue name, decorative icon, time, and a
// Google Maps directions button.
// ============================================================

const accentMap = {
  maroon: { bg: 'from-maroon-800/60 to-maroon-950/60', border: 'border-maroon-500/40', text: 'text-maroon-300', glow: 'rgba(147,29,65,0.3)' },
  emerald: { bg: 'from-emerald-800/60 to-emerald-950/60', border: 'border-emerald-500/40', text: 'text-emerald-300', glow: 'rgba(21,128,61,0.3)' },
  blush: { bg: 'from-blush-800/60 to-blush-950/60', border: 'border-blush-500/40', text: 'text-blush-300', glow: 'rgba(165,36,77,0.3)' },
  gold: { bg: 'from-gold-800/60 to-gold-950/60', border: 'border-gold-500/40', text: 'text-gold-300', glow: 'rgba(209,138,30,0.3)' },
};

function CeremonyIcon({ icon, size = 40 }: { icon: string; size?: number }) {
  const icons: Record<string, React.ReactElement> = {
    rings: (
      <g>
        <circle cx="14" cy="20" r="8" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <circle cx="26" cy="20" r="8" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M16 12 L 18 8 L 20 12 Z" fill="currentColor" opacity="0.6" />
      </g>
    ),
    henna: (
      <g>
        <path d="M10 8 C 14 12 16 18 14 26 C 12 28 10 28 8 26 C 6 18 8 12 10 8 Z" stroke="currentColor" strokeWidth="1.2" fill="none" />
        <path d="M22 6 C 26 10 28 16 26 24 C 24 26 22 26 20 24 C 18 16 20 10 22 6 Z" stroke="currentColor" strokeWidth="1.2" fill="none" />
        <circle cx="11" cy="18" r="1" fill="currentColor" opacity="0.5" />
        <circle cx="23" cy="16" r="1" fill="currentColor" opacity="0.5" />
      </g>
    ),
    moon: (
      <g>
        <path d="M24 6 C 16 6 10 14 10 22 C 10 30 16 36 24 36 C 18 34 14 28 14 22 C 14 16 18 10 24 8 Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <circle cx="30" cy="10" r="1.5" fill="currentColor" opacity="0.5" />
        <circle cx="32" cy="16" r="1" fill="currentColor" opacity="0.4" />
      </g>
    ),
    cake: (
      <g>
        <rect x="8" y="18" width="24" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M8 24 H 32" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <path d="M14 18 V 14 M20 18 V 12 M26 18 V 14" stroke="currentColor" strokeWidth="1" />
        <circle cx="14" cy="13" r="1" fill="currentColor" />
        <circle cx="20" cy="11" r="1" fill="currentColor" />
        <circle cx="26" cy="13" r="1" fill="currentColor" />
      </g>
    ),
    star: (
      <g>
        <path d="M20 6 L 23 16 L 33 18 L 25 24 L 27 34 L 20 28 L 13 34 L 15 24 L 7 18 L 17 16 Z" stroke="currentColor" strokeWidth="1.2" fill="none" />
      </g>
    ),
  };
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className="text-gold-300">
      {icons[icon] || icons.star}
    </svg>
  );
}

function CeremonyCard({ ceremony, index }: { ceremony: Ceremony; index: number }) {
  const { lang } = useLanguage();
  const accent = accentMap[ceremony.accentColor];
  const date = new Date(ceremony.date);
  const dateStr = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: EVENT_TIMEZONE });

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      whileHover={{ scale: 1.02, y: -4 }}
      className={`relative rounded-2xl bg-gradient-to-b ${accent.bg} border ${accent.border} p-6 overflow-hidden backdrop-blur-sm`}
      style={{ boxShadow: `0 10px 40px ${accent.glow}` }}
    >
      {/* Floral corners */}
      <FloralCorner className="absolute top-0 left-0" size={50} color={ceremony.accentColor === 'emerald' ? '#15803d' : '#931d41'} accent="#d18a1e" />
      <FloralCorner className="absolute top-0 right-0" size={50} flipX color={ceremony.accentColor === 'emerald' ? '#15803d' : '#931d41'} accent="#d18a1e" />

      <div className="relative z-10 flex flex-col items-center text-center mt-4">
        {/* Icon */}
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: index * 0.3 }}
        >
          <CeremonyIcon icon={ceremony.icon} size={48} />
        </motion.div>

        {/* Ceremony name */}
        <h3 className={`font-serif text-2xl text-gold-gradient mt-3 mb-1 ${lang === 'ur' ? 'font-urdu' : ''}`}>
          {t(ceremony.name, lang)}
        </h3>

        <p className="text-cream-300/50 text-xs tracking-widest uppercase mb-4">{dateStr}</p>

        <div className="w-24 h-px bg-gold-400/30 mb-4" />

        {/* Venue name */}
        <p className={`text-cream-100 text-base font-medium mb-1 ${lang === 'ur' ? 'font-urdu' : ''}`}>
          {t(ceremony.venueName, lang)}
        </p>
        <p className={`text-cream-300/60 text-sm mb-3 ${lang === 'ur' ? 'font-urdu' : ''}`}>
          {t(ceremony.venueAddress, lang)}
        </p>

        {/* Time */}
        <div className="flex items-center gap-1.5 text-gold-300/80 mb-4">
          <Clock size={14} />
          <p className={`text-sm ${lang === 'ur' ? 'font-urdu' : ''}`}>{t(ceremony.time, lang)}</p>
        </div>

        {/* Maps button */}
        <motion.a
          href={ceremony.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 rounded-full bg-gold-500/20 border border-gold-400/40 px-5 py-2.5 text-gold-200 text-sm hover:bg-gold-500/30 transition-all"
        >
          <Navigation size={14} />
          <span className={lang === 'ur' ? 'font-urdu' : ''}>
            {lang === 'ur' ? 'نقشہ دیکھیں' : lang === 'roman_ur' ? 'Naksha dekhein' : 'Get Directions'}
          </span>
        </motion.a>
      </div>
    </motion.div>
  );
}

export function VenueSection() {
  const { lang } = useLanguage();
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-maroon-900 via-maroon-950 to-maroon-900 px-6 py-20">
      <Sparkles count={8} />

      <div className="relative z-10 max-w-md mx-auto">
        <SectionHeading className="mb-10">
          <span className={lang === 'ur' ? 'font-urdu' : ''}>
            {lang === 'ur' ? 'تقریبات' : lang === 'roman_ur' ? 'Taqreebat' : 'Ceremonies'}
          </span>
        </SectionHeading>

        <div className="flex flex-col gap-6">
          {eventConfig.ceremonies.map((c, i) => (
            <CeremonyCard key={c.id} ceremony={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
