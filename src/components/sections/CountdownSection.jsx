import { AnimatePresence, motion } from 'motion/react';
import { CalendarClock, CheckCircle2, Hourglass, Sparkles, Sunrise } from 'lucide-react';
import { EVENT } from '../../data/event';
import { useCountdown } from '../../hooks/useCountdown';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { mandalaChakra, mandalaStar } from '../../lib/mandala';
import { OmEmblem, OrnamentDivider, ScallopDivider } from '../art/Ornaments';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';

const M_BG = mandalaChakra({ color: '#e9bd6a' });
const M_SIDE = mandalaStar({ color: '#e9bd6a' });

const pad2 = (n) => String(n).padStart(2, '0');

function Digit({ value }) {
  const reduced = usePrefersReducedMotion();
  const text = pad2(value);
  if (reduced) {
    return (
      <span className="clock-digit-gradient tabular-nums" suppressHydrationWarning>
        {text}
      </span>
    );
  }
  // पुराना अंक ऊपर की ओर निकलता है और नया अंक नीचे से उसी अवधि/गति-वक्र में
  // भीतर आता है। दोनों अलग-अलग ऊर्ध्वाधर खानों में रहते हैं (कभी ओवरलैप नहीं),
  // इसलिए हर सेकंड-परिवर्तन एक साफ़ स्लॉट-रोल जैसा दिखता है।
  // ग्रेडिएंट प्रत्येक घूमने वाले span पर ही है (पूर्वज पर background-clip:text
  // रखने से ट्रांसफ़ॉर्म के दौरान अंक गायब हो जाते थे)।
  const roll = { duration: 0.34, ease: [0.3, 0, 0.2, 1] };
  return (
    <span className="relative inline-flex h-[1.2em] min-w-[2ch] items-center justify-center overflow-hidden align-middle tabular-nums leading-none">
      <AnimatePresence initial={false}>
        <motion.span
          key={text}
          initial={{ y: '100%' }}
          animate={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={roll}
          className="clock-digit-gradient absolute inset-0 flex items-center justify-center"
          suppressHydrationWarning
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function CountdownSection() {
  const cd = useCountdown();
  const { phase } = cd;
  const values = {
    days: cd.days,
    hours: cd.hours,
    minutes: cd.minutes,
    seconds: cd.seconds,
  };

  return (
    <section
      id="countdown"
      className="bg-night-warm paper-grain relative overflow-hidden py-16 text-ivory-50 sm:py-24"
      aria-labelledby="countdown-heading"
      aria-live="off"
    >
      {/* पृष्ठभूमि */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="mandala-bg mandala-rot aspect-square w-[min(900px,160vw)] opacity-[0.14]"
            style={{ backgroundImage: M_BG, position: 'relative' }}
          />
        </div>
        <div className="absolute -left-[22%] -top-[6%] w-[min(460px,74vw)]">
          <div
            className="mandala-bg mandala-rot-rev aspect-square w-full opacity-[0.13]"
            style={{ backgroundImage: M_SIDE, position: 'relative' }}
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(720px 420px at 50% 62%, rgba(255,170,60,0.26), transparent 70%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            kicker={EVENT.schedule.subheading}
            title={EVENT.countdown.heading}
            tone="dark"
            as="h2"
          >
            <span id="countdown-heading" className="sr-only">
              {EVENT.countdown.heading}
            </span>
          </SectionHeading>
        </Reveal>

        {/* ── आयोजन से पूर्व: लाइव काउंटडाउन ───────────────────── */}
        {phase === 'before' && (
          <Reveal className="mt-8 sm:mt-11" delay={0.08}>
            <div className="mx-auto grid max-w-3xl grid-cols-4 gap-2 sm:gap-5" role="timer" aria-label="आयोजन प्रारंभ होने में शेष समय">
              {EVENT.countdown.units.map((u, i) => (
                <div key={u.key} className="time-frame">
                  <div className="time-frame-inner flex flex-col items-center px-1 pb-2.5 pt-3 sm:pb-4 sm:pt-5">
                    <span
                      className="font-serif font-extrabold leading-none"
                      style={{
                        fontSize: 'clamp(1.7rem, 8.2vw, 4.1rem)',
                        filter: 'drop-shadow(0 0 14px rgba(255,180,80,0.35))',
                      }}
                    >
                      <Digit value={values[u.key]} />
                    </span>
                    <span className="mt-2 font-sans text-[0.8rem] font-semibold tracking-wide text-saffron-200 sm:mt-3 sm:text-base">
                      {u.label}
                    </span>
                    <span className="sr-only">
                      {values[u.key]} {u.label}
                    </span>
                    {/* मंद अलंकरण */}
                    <span
                      className="pointer-events-none absolute inset-x-4 bottom-1 hidden h-px bg-gradient-to-r from-transparent via-gold-400/50 to-transparent sm:block"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="sr-only">{i === 3 ? '' : ','}</span>
                </div>
              ))}
            </div>

            <p className="mx-auto mt-6 flex max-w-xl items-start justify-center gap-2 text-center font-sans text-[0.92rem] leading-relaxed text-ivory-100/80 sm:mt-8 sm:text-base">
              <CalendarClock size={18} className="mt-0.5 flex-none text-gold-300" aria-hidden="true" />
              <span>{EVENT.ui.timeRemainingNote}</span>
            </p>
          </Reveal>
        )}

        {/* ── आयोजन के दौरान: जारी है ──────────────────────────── */}
        {phase === 'live' && (
          <Reveal className="mt-8 sm:mt-11" delay={0.05}>
            <div className="mx-auto max-w-2xl text-center">
              <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-saffron-400/70 bg-saffron-500/15 px-5 py-2 font-sans text-sm font-bold tracking-wide text-saffron-200 sm:text-base">
                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-saffron-300 opacity-70" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-saffron-300" />
                </span>
                <Sparkles size={17} aria-hidden="true" />
                <span>आयोजन अभी जारी है</span>
              </div>

              <div className="time-frame mx-auto mt-6 max-w-xl text-left">
                <div className="time-frame-inner px-5 py-6 text-center sm:px-8 sm:py-8">
                  <p className="font-serif text-3xl font-extrabold leading-snug text-gold-gradient sm:text-4xl">
                    {EVENT.countdown.live.title}
                  </p>
                  <p className="mx-auto mt-3 max-w-lg font-tiro text-lg leading-relaxed text-ivory-100/95 sm:text-xl">
                    {EVENT.countdown.live.message}
                  </p>

                  {cd.current && (
                    <div className="mt-5 rounded-2xl border border-gold-400/40 bg-maroon-950/55 px-4 py-3.5">
                      <p className="font-sans text-[0.82rem] font-semibold tracking-wide text-saffron-200">
                        {EVENT.countdown.live.currentLabel}
                      </p>
                      <p className="mt-1 font-serif text-lg font-bold leading-snug text-ivory-50 sm:text-xl">
                        {cd.current.title}
                      </p>
                      <p className="mt-0.5 font-sans text-sm text-ivory-100/80 sm:text-base">
                        {cd.current.time}
                      </p>
                    </div>
                  )}

                  {cd.next && (
                    <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-sans text-sm leading-relaxed text-ivory-100/80 sm:text-base">
                      <Hourglass size={16} className="flex-none text-gold-300" aria-hidden="true" />
                      <span className="font-semibold text-gold-200">{EVENT.countdown.live.nextLabel}:</span>
                      <span>
                        {cd.next.title} — {cd.next.time}
                      </span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* ── आयोजन के पश्चात: धन्यवाद ─────────────────────────── */}
        {phase === 'ended' && (
          <Reveal className="mt-8 sm:mt-11" delay={0.05}>
            <div className="mx-auto max-w-2xl text-center">
              <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-gold-400/60 bg-maroon-950/60 px-5 py-2 font-sans text-sm font-semibold tracking-wide text-gold-200 sm:text-base">
                <CheckCircle2 size={17} aria-hidden="true" />
                <span>आयोजन सम्पन्न</span>
              </div>

              <div className="time-frame mx-auto mt-6 max-w-xl">
                <div className="time-frame-inner px-5 py-7 text-center sm:px-9 sm:py-9">
                  <OmEmblem size={56} className="mx-auto" />
                  <p className="mt-[calc(1rem_-_0.3em)] font-serif text-3xl font-extrabold leading-snug text-gold-gradient sm:text-4xl">
                    {EVENT.countdown.ended.title}
                  </p>
                  <p className="mx-auto mt-3 max-w-lg font-tiro text-lg leading-relaxed text-ivory-100/95 sm:text-xl">
                    {EVENT.countdown.ended.message}
                  </p>
                  <OrnamentDivider className="mt-4 text-gold-400" width={320} />
                  <p className="mt-1 inline-flex items-center gap-2 font-sans text-sm text-ivory-100/75 sm:text-base">
                    <Sunrise size={16} className="text-gold-300" aria-hidden="true" />
                    {EVENT.invocation}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10">
        <ScallopDivider fill="#fffaf0" />
      </div>
    </section>
  );
}
