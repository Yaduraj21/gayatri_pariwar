import { useCallback, useEffect, useState } from 'react';
import { EVENT } from './data/event';
import { ScrollTrigger } from './lib/gsap';
import OpeningGate from './components/OpeningGate';
import AmbientCanvas from './components/AmbientCanvas';
import TopBar from './components/layout/TopBar';
import MenuSheet from './components/layout/MenuSheet';
import MusicToggle from './components/layout/MusicToggle';
import BackToTop from './components/layout/BackToTop';
import Hero from './components/sections/Hero';
import MantraSection from './components/sections/MantraSection';
import InvitationSection from './components/sections/InvitationSection';
import CountdownSection from './components/sections/CountdownSection';
import ScheduleSection from './components/sections/ScheduleSection';
import DiyaSection from './components/sections/DiyaSection';
import VenueSection from './components/sections/VenueSection';
import OrganizersSection from './components/sections/OrganizersSection';
import ShareSection from './components/sections/ShareSection';
import ClosingSection from './components/sections/ClosingSection';

export default function App() {
  // gate: 'closed' (बंद कपाट) → 'opening' (खुल रहे हैं) → 'open'
  const [gate, setGate] = useState('closed');
  const [revealed, setRevealed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isOpen = gate === 'open';

  // द्वार बंद रहने तक पृष्ठ-स्क्रॉल अवरुद्ध
  useEffect(() => {
    const locked = !isOpen;
    document.body.classList.toggle('gate-locked', locked);
    return () => document.body.classList.remove('gate-locked');
  }, [isOpen]);

  // प्रकटन के बाद ScrollTrigger की स्थितियाँ पुनः गणना करें
  useEffect(() => {
    if (!revealed) return undefined;
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(t);
  }, [revealed]);

  // दस्तावेज़ शीर्षक
  useEffect(() => {
    document.title = EVENT.ui.docTitle;
  }, []);

  const handleReveal = useCallback(() => setRevealed(true), []);

  const handleSkip = useCallback(() => {
    setRevealed(true);
    setGate('open');
    setMenuOpen(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  const handleReplay = useCallback(() => {
    setMenuOpen(false);
    setRevealed(false);
    setGate('closed');
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      {/* स्किप-लिंक — कीबोर्ड एवं स्क्रीन-रीडर उपयोगकर्ताओं हेतु */}
      {isOpen && (
        <a
          href="#home"
          className="sr-only z-[120] rounded-full bg-gold-200 px-5 py-2.5 font-sans font-bold text-maroon-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          मुख्य आमंत्रण पर जाएँ
        </a>
      )}

      {/* पृष्ठभूमि-पंखुड़ियाँ एवं कण (द्वार खुलते समय भी दृश्य) */}
      <AmbientCanvas />

      {/* मुख्य अनुभव — द्वार खुलने तक inert (कीबोर्ड/स्क्रीन-रीडर से अवरुद्ध) */}
      <div
        className="relative min-h-screen"
        style={{ backgroundColor: '#220509' }}
        inert={!isOpen}
        aria-hidden={!isOpen}
      >
        <TopBar onOpenMenu={() => setMenuOpen(true)} menuOpen={menuOpen} />

        <main id="main-content">
          <Hero started={revealed} />
          <MantraSection />
          <InvitationSection />
          <CountdownSection />
          <ScheduleSection />
          <DiyaSection />
          <VenueSection />
          <OrganizersSection />
          <ShareSection />
        </main>

        <ClosingSection onReplay={handleReplay} />

        <BackToTop />
        <MusicToggle />
        <MenuSheet open={menuOpen} onClose={closeMenu} />
      </div>

      {/* प्रवेश-द्वार — खुलने की प्रक्रिया पूर्ण होने पर हट जाता है */}
      {!isOpen && (
        <OpeningGate
          gate={gate}
          setGate={setGate}
          onReveal={handleReveal}
          onSkip={handleSkip}
        />
      )}
    </>
  );
}
