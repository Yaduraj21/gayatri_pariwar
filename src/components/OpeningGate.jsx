import { useEffect, useRef } from 'react';
import { CalendarDays, ChevronRight, DoorOpen, Volume2, VolumeX } from 'lucide-react';
import { gsap } from '../lib/gsap';
import { EVENT } from '../data/event';
import { useAudio } from '../audio/AudioProvider';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { garlandUri } from '../lib/garland';
import { jaaliUri } from '../lib/patterns';
import { mandalaChakra, mandalaLotus } from '../lib/mandala';
import Diya from './art/Diya';
import { OmEmblem } from './art/Ornaments';

const DOOR_LOTUS = mandalaLotus({ color: '#e9bd6a' });
const DOOR_CHAKRA = mandalaChakra({ color: '#e9bd6a' });

/**
 * सिनेमाई प्रवेश-द्वार — बंद पारंपरिक मंदिर-कपाट।
 * "आमंत्रण खोलें" पर: मंगल घंटी → कपाट खुलना → दिव्य स्वर्णिम प्रकाश →
 * पुष्प-वर्षा → मुख्य आमंत्रण का प्रकट होना।
 */
export default function OpeningGate({ gate, setGate, onReveal, onSkip }) {
  const reduced = usePrefersReducedMotion();
  const { enabled, toggleSound, skipIntro, startExperience } = useAudio();

  const rootRef = useRef(null);
  const lightRef = useRef(null);
  const contentRef = useRef(null);
  const doorLRef = useRef(null);
  const doorRRef = useRef(null);
  const tlRef = useRef(null);
  const begunRef = useRef(false);
  const revealRef = useRef(onReveal);
  revealRef.current = onReveal;
  const skipRef = useRef(onSkip);
  skipRef.current = onSkip;

  // ── द्वार खोलना प्रारंभ ────────────────────────────────────
  const beginOpen = () => {
    if (begunRef.current) return;
    begunRef.current = true;
    // उपयोगकर्ता के स्पर्श पर ही ध्वनि (घंटी + मंद संगीत)
    startExperience({ bell: true });
    window.dispatchEvent(new CustomEvent('gp:petals', { detail: { mode: 'rain', count: 30 } }));

    if (reduced) {
      revealRef.current?.();
      setGate('open');
      return;
    }
    setGate('opening');
  };

  const handleSkip = () => {
    if (tlRef.current) {
      tlRef.current.kill();
      tlRef.current = null;
    }
    if (doorLRef.current) gsap.set([doorLRef.current, doorRRef.current], { clearProps: 'all' });
    skipIntro();
    skipRef.current?.();
  };

  // ── सिनेमाई समयरेखा ─────────────────────────────────────────
  useEffect(() => {
    if (gate !== 'opening') return undefined;
    const q = gsap.utils.selector(rootRef);
    const tl = gsap.timeline({
      defaults: { ease: 'power3.inOut' },
      onComplete: () => {
        tlRef.current = null;
        setGate('open');
      },
    });
    tlRef.current = tl;

    tl.to(
      contentRef.current,
      { opacity: 0, y: -28, scale: 0.97, duration: 0.42, ease: 'power2.in' },
      0,
    )
      .fromTo(
        lightRef.current,
        { opacity: 0, scale: 0.5 },
        { opacity: 1, scale: 1.14, duration: 1.7, ease: 'power2.out' },
        0.14,
      )
      .to(
        doorLRef.current,
        { rotationY: -106, xPercent: -7, duration: 1.5, ease: 'power3.inOut' },
        0.2,
      )
      .to(
        doorRRef.current,
        { rotationY: 106, xPercent: 7, duration: 1.5, ease: 'power3.inOut' },
        0.2,
      )
      .to(q('.garland'), { opacity: 0.25, duration: 1.1, ease: 'power1.in' }, 0.5)
      .call(
        () => {
          revealRef.current?.();
        },
        null,
        0.95,
      )
      .to(rootRef.current, { opacity: 0, duration: 0.6, ease: 'power1.inOut' }, 1.5);

    return () => {
      if (tlRef.current === tl) {
        tl.kill();
        tlRef.current = null;
      }
    };
  }, [gate, setGate]);

  // ── Escape से दृश्य छोड़ें ───────────────────────────────────
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') handleSkip();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const doorStyle = { '--jaali': jaaliUri() };

  return (
    <div
      ref={rootRef}
      className="gate"
      role="dialog"
      aria-modal="true"
      aria-label="आमंत्रण द्वार — आमंत्रण खोलें"
    >
      {/* दिव्य प्रकाश (कपाट खुलने पर) */}
      <div ref={lightRef} className="gate-light" aria-hidden="true" />

      {/* कपाट-युग्म */}
      <div className="gate-stage" aria-hidden="true">
        <div ref={doorLRef} className="gate-door gate-door-left" style={doorStyle}>
          <div className="door-frame" />
          <div className="door-band door-band-top" />
          <div className="door-band door-band-bottom" />
          <div className="door-medallion" style={{ backgroundImage: DOOR_LOTUS }} />
          <div className="door-medallion door-medallion-low" style={{ backgroundImage: DOOR_CHAKRA }} />
          <div className="door-studs" />
          <div className="door-ring" />
        </div>
        <div ref={doorRRef} className="gate-door gate-door-right" style={doorStyle}>
          <div className="door-frame" />
          <div className="door-band door-band-top" />
          <div className="door-band door-band-bottom" />
          <div className="door-medallion" style={{ backgroundImage: DOOR_LOTUS }} />
          <div className="door-medallion door-medallion-low" style={{ backgroundImage: DOOR_CHAKRA }} />
          <div className="door-studs" />
          <div className="door-ring" />
        </div>
      </div>

      {/* मंद आवरण — पाठ की स्पष्टता हेतु (कपाट खुलते ही हल्का पड़ जाता है ताकि दिव्य प्रकाश चमके) */}
      <div className={`gate-veil ${gate === 'opening' ? 'gate-veil-open' : ''}`} aria-hidden="true" />

      {/* गेंदा-माला */}
      <div
        className="garland h-[76px] sm:h-[104px] lg:h-[118px]"
        style={{ '--garland': garlandUri() }}
        aria-hidden="true"
      />

      {/* तल पर दो जलते दीपक */}
      <div
        className="pointer-events-none absolute left-[-20px] bottom-[-14px] z-[5] w-[118px] opacity-95 sm:left-[-8px] sm:w-[168px] lg:left-[2%] lg:w-[190px]"
        aria-hidden="true"
      >
        <Diya lit className="h-auto w-full" />
      </div>
      <div
        className="pointer-events-none absolute right-[-20px] bottom-[-14px] z-[5] w-[118px] opacity-95 sm:right-[-8px] sm:w-[168px] lg:right-[2%] lg:w-[190px]"
        aria-hidden="true"
      >
        <Diya lit className="h-auto w-full" />
      </div>

      {/* मुख्य आमंत्रण-पटल */}
      <div
        ref={contentRef}
        className="gate-content relative z-10 mx-auto flex min-h-screen w-full max-w-3xl flex-col items-center justify-center px-5 pb-24 pt-24 text-center sm:pb-28 sm:pt-28"
        style={{ minHeight: '100svh' }}
      >
        <OmEmblem size={60} className="mb-4 sm:mb-5 sm:scale-110" />

        <p
          className="text-shadow-deep font-tiro text-[1.08rem] leading-relaxed text-gold-100 sm:text-2xl"
        >
          {EVENT.invocation}
        </p>

        <span className="pill-badge mt-4 sm:mt-5">{EVENT.salutation}</span>

        <h1 className="mt-5 font-serif font-extrabold leading-[1.25] heading-shadow-dark sm:mt-6">
          <span
            className="block text-gold-gradient"
            style={{ fontSize: 'clamp(2rem, 9.4vw, 4.6rem)' }}
          >
            {EVENT.titleLines[0]}
          </span>
          <span
            className="block gold-shimmer"
            style={{ fontSize: 'clamp(2.05rem, 9.8vw, 4.9rem)' }}
          >
            {EVENT.titleLines[1]}
          </span>
        </h1>

        <div className="mt-5 flex items-center justify-center gap-2.5 sm:mt-6 sm:gap-3">
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold-400 sm:w-20" aria-hidden="true" />
          <CalendarDays size={18} className="shrink-0 text-gold-200" aria-hidden="true" />
          <span className="text-shadow-deep font-serif text-lg font-semibold text-ivory-50 sm:text-2xl">
            {EVENT.dateShort}
          </span>
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold-400 sm:w-20" aria-hidden="true" />
        </div>

        {/* मुख्य आह्वान-बटन */}
        <div className="relative mt-8 sm:mt-10">
          <span
            aria-hidden="true"
            className="absolute -inset-4 rounded-full bg-[radial-gradient(closest-side,rgba(255,190,90,0.6),transparent)] blur-md"
            style={{ animation: 'softPulse 3.4s ease-in-out infinite' }}
          />
          <button
            type="button"
            onClick={beginOpen}
            className="btn btn-gold btn-lg relative z-10 min-w-[15.5rem]"
          >
            <DoorOpen size={24} strokeWidth={2.2} aria-hidden="true" />
            <span>{EVENT.ui.openButton}</span>
          </button>
        </div>

        {/* ध्वनि-विकल्प (स्पर्श से पहले ही नियंत्रण) */}
        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={enabled}
          aria-label={enabled ? EVENT.ui.soundToggleAriaOn : EVENT.ui.soundToggleAriaOff}
          className="text-shadow-deep mt-4 inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 font-sans text-sm font-medium text-gold-100 transition hover:bg-white/5 hover:text-gold-50 sm:text-base"
        >
          {enabled ? (
            <Volume2 size={19} aria-hidden="true" />
          ) : (
            <VolumeX size={19} aria-hidden="true" />
          )}
          <span>{enabled ? EVENT.ui.soundOn : EVENT.ui.soundOff}</span>
        </button>

        <p className="text-shadow-deep mt-1 max-w-xs font-sans text-[0.8rem] leading-relaxed text-gold-100/85 sm:max-w-sm sm:text-sm">
          द्वार खुलते ही मंगल घंटी, मंद संगीत एवं पुष्प-वर्षा के साथ आमंत्रण प्रकट होगा।
        </p>
      </div>

      {/* दृश्य छोड़ें */}
      <button
        type="button"
        onClick={handleSkip}
        aria-label={EVENT.ui.skipIntroAria}
        className="gate-skip absolute right-3 z-20 inline-flex min-h-11 items-center gap-1 rounded-full border border-gold-400/45 bg-maroon-950/65 px-4 py-2 font-sans text-sm font-medium text-gold-100 backdrop-blur-sm transition hover:border-gold-200 hover:text-white sm:right-6 sm:text-base"
        style={{ top: 'max(0.75rem, env(safe-area-inset-top))' }}
      >
        <span>{EVENT.ui.skipIntro}</span>
        <ChevronRight size={18} aria-hidden="true" />
      </button>
    </div>
  );
}
