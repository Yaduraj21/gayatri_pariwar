import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Hand, Sparkles } from 'lucide-react';
import { EVENT } from '../../data/event';
import { useAudio } from '../../audio/AudioProvider';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { mandalaChakra, mandalaLotus } from '../../lib/mandala';
import Diya from '../art/Diya';
import { Orbit, ScallopDivider } from '../art/Ornaments';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';

const M_RING = mandalaLotus({ color: '#e9bd6a' });
const M_RING2 = mandalaChakra({ color: '#e9bd6a' });
const STORAGE_KEY = 'gp-diya-lit';

function readLit() {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

/**
 * दीप अनुभव — दीप पर स्पर्श करते ही बाती प्रज्वलित, प्रभामंडल, पुष्प-वर्षा एवं मंगल ध्वनि।
 */
export default function DiyaSection() {
  const [lit, setLit] = useState(readLit);
  const [burstCount, setBurstCount] = useState(0);
  const diyaBtnRef = useRef(null);
  const { playDiyaChime } = useAudio();
  const reduced = usePrefersReducedMotion();

  const ignite = useCallback(() => {
    setLit(true);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      /* ignore */
    }

    const el = diyaBtnRef.current;
    if (el) {
      const r = el.getBoundingClientRect();
      window.dispatchEvent(
        new CustomEvent('gp:petals', {
          detail: {
            mode: 'fountain',
            count: lit ? 18 : 32,
            x: r.left + r.width / 2,
            y: r.top + r.height * 0.36,
          },
        }),
      );
    }
    // दीप-प्रज्वलन पर मंगल ध्वनि (केवल स्पर्श पर, ध्वनि चालू होने पर)
    if (!lit) playDiyaChime();
    setBurstCount((c) => c + 1);
  }, [lit, playDiyaChime]);

  const onKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      ignite();
    }
  };

  return (
    <section
      id="diya"
      className="bg-night-warm paper-grain relative overflow-hidden py-16 text-ivory-50 sm:py-24"
      aria-labelledby="diya-heading"
    >
      {/* पृष्ठभूमि */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(640px 520px at 50% 58%, rgba(255,158,50,0.3), transparent 70%)',
          }}
        />
        <div className="absolute left-1/2 top-[54%] aspect-square w-[min(1120px,190vw)] -translate-x-1/2 -translate-y-1/2">
          <div
            className="mandala-bg mandala-rot h-full w-full opacity-[0.16]"
            style={{ backgroundImage: M_RING2, position: 'relative' }}
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-4 text-center sm:px-6">
        <Reveal>
          <SectionHeading
            kicker="॥ दीप श्रद्धा ॥"
            title={EVENT.diya.heading}
            tone="dark"
          >
            <span id="diya-heading" className="sr-only">
              {EVENT.diya.heading}
            </span>
          </SectionHeading>
        </Reveal>

        <Reveal className="mt-2 font-tiro text-[1.08rem] leading-relaxed text-gold-100 sm:text-xl" y={16}>
          {lit ? EVENT.diya.retapHint : EVENT.diya.hint}
        </Reveal>

        {/* दीप-मंच */}
        <Reveal className="relative mt-4 flex w-full flex-col items-center sm:mt-6" y={30} duration={1}>
          <div className="relative flex w-full max-w-[420px] items-center justify-center">
            {/* घूर्णनशील प्रभा-वलय */}
            <div
              className="mandala-bg mandala-rot-rev left-1/2 top-1/2 aspect-square w-[min(430px,96vw)] -translate-x-1/2 -translate-y-1/2 opacity-30"
              style={{ backgroundImage: M_RING, position: 'absolute' }}
              aria-hidden="true"
            />
            {/* तेजो-वलय */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(390px,88vw)] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-1000 ${
                lit ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                background:
                  'radial-gradient(circle at 50% 44%, rgba(255,214,130,0.5) 0%, rgba(255,158,54,0.28) 34%, rgba(255,140,40,0.08) 56%, transparent 70%)',
              }}
            />

            <button
              ref={diyaBtnRef}
              type="button"
              onClick={ignite}
              onKeyDown={onKeyDown}
              aria-pressed={lit}
              aria-label={
                lit
                  ? 'प्रज्वलित दीप — पुनः पुष्प वर्षा के लिए स्पर्श करें'
                  : 'बुझे दीप पर स्पर्श करके श्रद्धा का दीप जलाएँ'
              }
              className="diya-interactive group relative z-10 -mb-2 block w-[min(310px,76vw)] rounded-[42%] border-0 bg-transparent p-0 focus-visible:outline-offset-8 sm:w-[360px]"
            >
              <Diya lit={lit} className="h-auto w-full" />
              {!lit && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-[46%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5 rounded-full border border-gold-300/60 bg-maroon-950/70 px-4 py-2 font-sans text-sm font-semibold text-gold-100 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.8)] backdrop-blur-sm transition group-hover:border-gold-200 group-hover:text-white"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Hand size={17} aria-hidden="true" />
                    <span>स्पर्श करें</span>
                  </span>
                </span>
              )}
            </button>
          </div>

          {/* स्थिति-पट्टी */}
          <div className="relative z-10 mt-3 flex min-h-[2.25rem] items-center justify-center" aria-live="polite">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-sans text-sm font-semibold transition-colors duration-500 ${
                lit
                  ? 'border-gold-300/70 bg-gold-400/15 text-gold-100'
                  : 'border-gold-400/40 bg-maroon-950/55 text-gold-100/90'
              }`}
            >
              <Sparkles size={16} aria-hidden="true" />
              <span>{lit ? 'दीप प्रज्वलित है' : 'दीप प्रतीक्षा में है'}</span>
            </span>
          </div>

          {/* श्रद्धा-संदेश */}
          <div className="relative z-10 mt-5 w-full max-w-xl" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              {lit ? (
                <motion.div
                  key={`lit-${burstCount > 0 ? 'on' : 'restored'}`}
                  initial={reduced ? false : { opacity: 0, y: 18, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduced ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="time-frame"
                >
                  <div className="time-frame-inner px-5 py-5 sm:px-8 sm:py-6">
                    <Orbit className="mx-auto h-6 w-28 text-gold-400" />
                    <p className="mt-2 font-tiro text-[1.18rem] font-normal leading-[1.85] text-gold-50 sm:text-[1.5rem] sm:leading-[1.8]">
                      &ldquo;{EVENT.diya.message}&rdquo;
                    </p>
                    <p className="mt-2 font-serif text-base font-semibold text-saffron-200 sm:text-lg">
                      {EVENT.closing.jai}
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.p
                  key="unlit"
                  initial={false}
                  exit={reduced ? undefined : { opacity: 0 }}
                  className="text-shadow-deep font-sans text-[0.95rem] leading-relaxed text-ivory-100/90 sm:text-base"
                >
                  जैसे ही आप दीप को स्पर्श करेंगे, श्रद्धा का यह प्रकाश आपके हृदय तक पहुँचेगा।
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10">
        <ScallopDivider fill="#fdf6e8" />
      </div>
    </section>
  );
}
