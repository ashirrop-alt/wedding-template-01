import { motion } from 'framer-motion';
import { useLanguage, t } from '@/context/LanguageContext';
import { eventConfig } from '@/data/eventConfig';
import { FloatingPetals, Sparkles, FloralCorner, GoldDivider } from '@/components/Decorations';
import { MessageCircle } from 'lucide-react';

// ============================================================
// Closing / Thank You Screen — warm thank-you message with
// an elegant animated closing floral illustration, plus
// branding CTA with business name, tagline, and WhatsApp
// click-to-chat button.
// ============================================================
export function ClosingSection() {
  const { lang } = useLanguage();
  const inquiryMsg = encodeURIComponent(t(eventConfig.businessInquiryMessage, lang));
  const whatsappUrl = `https://wa.me/${eventConfig.businessContact}?text=${inquiryMsg}`;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-maroon-900 via-maroon-950 to-maroon-950 px-6 py-20">
      <FloatingPetals count={12} />
      <Sparkles count={14} />

      <FloralCorner className="absolute top-4 left-4" size={120} color="#931d41" accent="#d18a1e" />
      <FloralCorner className="absolute top-4 right-4" size={120} flipX color="#931d41" accent="#d18a1e" />

      <div className="relative z-10 flex flex-col items-center text-center max-w-md mx-auto">
        {/* Animated closing floral illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, type: 'spring' }}
          className="relative mb-8"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
              {/* Outer ring */}
              <circle cx="60" cy="60" r="55" stroke="#d18a1e" strokeWidth="0.5" opacity="0.3" fill="none" />
              <circle cx="60" cy="60" r="50" stroke="#f4dd9c" strokeWidth="0.5" opacity="0.2" fill="none" />
              {/* Central rose */}
              <g transform="translate(60,60)">
                <circle cx="0" cy="0" r="22" fill="#931d41" opacity="0.2" />
                <path d="M0 -18 C 12 -16 18 -8 16 4 C 14 14 4 18 -6 16 C -16 14 -18 4 -16 -6 C -14 -16 -8 -18 0 -18 Z" fill="#931d41" opacity="0.8" />
                <path d="M0 -12 C 8 -10 12 -4 10 4 C 8 10 2 12 -4 10 C -10 8 -12 2 -10 -4 C -8 -10 -4 -12 0 -12 Z" fill="#931d41" />
                <path d="M0 -6 C 4 -5 6 -2 5 2 C 4 5 1 6 -2 5 C -5 4 -6 1 -5 -2 C -4 -5 -2 -6 0 -6 Z" fill="#db5474" opacity="0.8" />
                <circle cx="0" cy="0" r="3" fill="#d18a1e" />
              </g>
              {/* Leaves around */}
              <g transform="translate(30,35) rotate(-30)">
                <path d="M0 0 C 10 -4 18 -2 20 4 C 14 6 6 4 0 0 Z" fill="#15803d" opacity="0.5" />
              </g>
              <g transform="translate(90,35) rotate(30)">
                <path d="M0 0 C -10 -4 -18 -2 -20 4 C -14 6 -6 4 0 0 Z" fill="#15803d" opacity="0.5" />
              </g>
              <g transform="translate(30,85) rotate(30)">
                <path d="M0 0 C 10 4 18 2 20 -4 C 14 -6 6 -4 0 0 Z" fill="#15803d" opacity="0.5" />
              </g>
              <g transform="translate(90,85) rotate(-30)">
                <path d="M0 0 C -10 4 -18 2 -20 -4 C -14 -6 -6 -4 0 0 Z" fill="#15803d" opacity="0.5" />
              </g>
              {/* Sparkle accents */}
              <circle cx="20" cy="20" r="1.5" fill="#f4dd9c" opacity="0.6" />
              <circle cx="100" cy="20" r="1.5" fill="#f4dd9c" opacity="0.6" />
              <circle cx="20" cy="100" r="1.5" fill="#f4dd9c" opacity="0.6" />
              <circle cx="100" cy="100" r="1.5" fill="#f4dd9c" opacity="0.6" />
            </svg>
          </motion.div>
        </motion.div>

        {/* Thank you message */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className={`font-serif text-3xl text-gold-gradient mb-4 ${lang === 'ur' ? 'font-urdu' : ''}`}
        >
          {lang === 'ur' ? 'شکریہ' : lang === 'roman_ur' ? 'Shukriya' : 'Thank You'}
        </motion.h2>

        <GoldDivider width={200} className="mb-6" />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className={`text-cream-200/70 text-sm leading-relaxed mb-10 max-w-xs ${lang === 'ur' ? 'font-urdu' : ''}`}
        >
          {lang === 'ur'
            ? 'ہمارے ساتھ اس خوشی کے لمحے میں شامل ہونے کے لیے آپ کا شکریہ۔ آپ کی دعائیں ہماری زندگی کا سرمایہ ہیں۔'
            : lang === 'roman_ur'
            ? 'Hamare saath is khushi ke lamhe mein shamil hone ke liye aap ka shukriya. Aap ki duayein hamari zindagi ka sarMaya hain.'
            : 'Thank you for being part of this joyous moment with us. Your prayers are the greatest gift we could ask for.'}
        </motion.p>

        {/* Branding CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative w-full rounded-2xl border border-gold-400/30 bg-gradient-to-b from-maroon-800/40 to-maroon-950/40 p-8 backdrop-blur-sm overflow-hidden"
        >
          <FloralCorner className="absolute top-0 left-0" size={60} color="#931d41" accent="#d18a1e" />
          <FloralCorner className="absolute top-0 right-0" size={60} flipX color="#931d41" accent="#d18a1e" />
          <FloralCorner className="absolute bottom-0 left-0" size={60} flipY color="#931d41" accent="#d18a1e" />
          <FloralCorner className="absolute bottom-0 right-0" size={60} flipX flipY color="#931d41" accent="#d18a1e" />

          <div className="relative z-10 flex flex-col items-center">
            {/* Monogram */}
            <div className="w-12 h-12 mb-3">
              <svg viewBox="0 0 48 48" className="w-full h-full">
                <circle cx="24" cy="24" r="22" stroke="#d18a1e" strokeWidth="0.5" fill="none" opacity="0.5" />
                <text x="24" y="30" textAnchor="middle" className="font-serif" fill="#f4dd9c" fontSize="16" fontWeight="700">
                  N
                </text>
              </svg>
            </div>

            <p className="font-serif text-xl text-gold-gradient mb-1">
              {eventConfig.businessName}
            </p>
            <p className={`text-cream-300/60 text-xs italic mb-5 max-w-xs ${lang === 'ur' ? 'font-urdu' : ''}`}>
              {t(eventConfig.businessTagline, lang)}
            </p>

            {/* WhatsApp inquiry button */}
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative overflow-hidden rounded-full bg-gradient-to-r from-gold-600 to-gold-700 px-6 py-3 shadow-lg shadow-gold-900/30"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
              <div className="relative flex items-center gap-2 text-cream-50 text-sm font-medium">
                <MessageCircle size={18} />
                <span className={lang === 'ur' ? 'font-urdu' : ''}>
                  {lang === 'ur' ? 'اپنا دعوت نامہ بنوائیں' : lang === 'roman_ur' ? 'Apna dawat nama banwaien' : 'Get Your Invitation'}
                </span>
              </div>
            </motion.a>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
          className="text-cream-300/30 text-[10px] mt-8 tracking-widest"
        >
          {eventConfig.businessName} · {lang === 'ur' ? 'جميع حقوق محفوظہ ہیں' : '© 2026'}
        </motion.p>
      </div>
    </section>
  );
}
