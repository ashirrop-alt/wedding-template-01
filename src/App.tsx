import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LanguageProvider, useLanguage } from '@/context/LanguageContext';
import { CoverReveal } from '@/components/CoverReveal';
import { HeroSection } from '@/components/HeroSection';
import { DateReveal } from '@/components/DateReveal';
import { CountdownTimer } from '@/components/CountdownTimer';
import { VenueSection } from '@/components/VenueSection';
import { RsvpSection, AddToCalendar } from '@/components/RsvpSection';
import { HostFamilySection } from '@/components/HostFamilySection';
import { ClosingSection } from '@/components/ClosingSection';
import { LanguageSwitcher, Monogram } from '@/components/LanguageSwitcher';
import { FloatingPetals } from '@/components/Decorations';
import { eventConfig } from '@/data/eventConfig';

type Stage = 'cover' | 'invitation';

function InvitationContent() {
  return (
    <div className="relative">
      <FloatingPetals count={8} />
      <Monogram />
      <HeroSection />
      <DateReveal />
      <CountdownTimer />
      <VenueSection />
      <RsvpSection />
      {eventConfig.showCompliments && eventConfig.hostFamilyNames.length > 0 && <HostFamilySection />}
      <AddToCalendar />
      <ClosingSection />
    </div>
  );
}

function AppContent() {
  const { lang } = useLanguage();
  const [stage, setStage] = useState<Stage>('cover');

  return (
    <div className="relative min-h-screen overflow-x-hidden" dir={lang === 'ur' ? 'rtl' : 'ltr'}>
      {/* Language switcher pill — visible on every screen */}
      <LanguageSwitcher />

      <AnimatePresence mode="wait">
        {stage === 'cover' && (
          <CoverReveal key="cover" onOpen={() => setStage('invitation')} />
        )}
      </AnimatePresence>

      {stage === 'invitation' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <InvitationContent />
        </motion.div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
