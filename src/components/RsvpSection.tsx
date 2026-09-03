import { motion } from 'framer-motion';
import { useLanguage, t } from '@/context/LanguageContext';
import { eventConfig } from '@/data/eventConfig';
import { Sparkles, GoldDivider, FloralCorner } from '@/components/Decorations';
import { MessageCircle, Heart, CalendarPlus } from 'lucide-react';

// ============================================================
// RSVP Section — "Confirm your presence" button that opens
// WhatsApp with a pre-filled message to the configured number.
// ============================================================
export function RsvpSection() {
  const { lang } = useLanguage();
  const message = encodeURIComponent(t(eventConfig.rsvpMessage, lang));
  const whatsappUrl = `https://wa.me/${eventConfig.whatsappNumber}?text=${message}`;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-maroon-900 via-maroon-950 to-blush-950 px-6 py-20">
      <Sparkles count={10} />

      <FloralCorner className="absolute top-4 left-4" size={100} color="#db5474" accent="#d18a1e" />
      <FloralCorner className="absolute top-4 right-4" size={100} flipX color="#db5474" accent="#d18a1e" />

      <div className="relative z-10 flex flex-col items-center text-center max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="relative"
          >
            <div className="absolute inset-0 rounded-full bg-blush-500/20 blur-2xl" />
            <Heart className="relative text-blush-400 fill-blush-500/30" size={48} />
          </motion.div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={`font-serif text-3xl text-gold-gradient mb-3 ${lang === 'ur' ? 'font-urdu' : ''}`}
        >
          {lang === 'ur' ? 'اپنی موجودگی کی تصدیق کریں' : lang === 'roman_ur' ? 'Apni maujoodgi ki tasdeeq karein' : 'Confirm Your Presence'}
        </motion.h2>

        <GoldDivider width={200} className="mb-6" />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className={`text-cream-200/70 text-sm leading-relaxed mb-8 max-w-xs ${lang === 'ur' ? 'font-urdu' : ''}`}
        >
          {lang === 'ur'
            ? 'براہ کرم ہمیں بتائیں کہ آپ ہماری خوشی میں شامل ہوں گے۔ آپ کی دعائیں اور موجودگی ہمارے لیے قیمتی ہے۔'
            : lang === 'roman_ur'
            ? 'Bara-e-meharbani hamein batayein ke aap hamari khushi mein shamil honge. Aap ki duayein aur maujoodgi hamare liye qeemti hai.'
            : 'Please let us know if you will be joining us in our celebration. Your prayers and presence mean the world to us.'}
        </motion.p>

        {/* RSVP Button */}
        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="group relative overflow-hidden rounded-full bg-gradient-to-r from-emerald-600 to-emerald-700 px-8 py-4 shadow-2xl shadow-emerald-900/50"
        >
          {/* Glow */}
          <span className="absolute inset-0 rounded-full bg-emerald-400/30 blur-xl group-hover:bg-emerald-400/40 transition-all" />
          {/* Shimmer */}
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
          <div className="relative flex items-center gap-3 text-white font-medium">
            <MessageCircle size={22} />
            <span className={lang === 'ur' ? 'font-urdu text-lg' : 'text-lg'}>
              {lang === 'ur' ? 'تصدیق کریں' : lang === 'roman_ur' ? 'Tasdeeq karein' : 'RSVP via WhatsApp'}
            </span>
          </div>
        </motion.a>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className={`text-cream-300/40 text-xs mt-4 ${lang === 'ur' ? 'font-urdu' : ''}`}
        >
          {lang === 'ur' ? 'واٹس ایپ پر ایک کلک میں' : lang === 'roman_ur' ? 'WhatsApp par ek click mein' : 'One tap on WhatsApp'}
        </motion.p>
      </div>
    </section>
  );
}

// ============================================================
// Add to Calendar — one-tap add to Google Calendar
// ============================================================
export function AddToCalendar() {
  const { lang } = useLanguage();
  const nikah = eventConfig.ceremonies.find((c) => c.id === 'nikah') || eventConfig.ceremonies[0];
  const start = new Date(nikah.date);
  const end = new Date(start.getTime() + 3 * 60 * 60 * 1000); // 3 hour event

  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const googleCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(eventConfig.calendarTitle)}&dates=${fmt(start)}/${fmt(end)}&details=${encodeURIComponent(eventConfig.calendarDescription)}&location=${encodeURIComponent(t(nikah.venueName, 'en'))}`;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blush-950 via-maroon-950 to-maroon-900 px-6 py-12">
      <div className="relative z-10 flex flex-col items-center text-center max-w-md mx-auto">
        <motion.a
          href={googleCalUrl}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="group flex items-center gap-3 rounded-full border border-gold-400/40 bg-maroon-800/40 px-6 py-3 backdrop-blur-sm hover:bg-maroon-800/60 transition-all"
        >
          <CalendarPlus size={20} className="text-gold-300" />
          <span className={`text-gold-200 text-sm ${lang === 'ur' ? 'font-urdu' : ''}`}>
            {lang === 'ur' ? 'کیلنڈر میں شامل کریں' : lang === 'roman_ur' ? 'Calendar mein shamil karein' : 'Add to Calendar'}
          </span>
        </motion.a>
      </div>
    </section>
  );
}
