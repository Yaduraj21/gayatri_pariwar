import { useLayoutEffect, useRef } from 'react';
import { CalendarDays, Clock3, Sparkles } from 'lucide-react';
import { gsap } from '../../lib/gsap';
import { EVENT } from '../../data/event';
import { useCountdown } from '../../hooks/useCountdown';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { mandalaLotus, mandalaStar } from '../../lib/mandala';
import ScheduleIcon from '../art/ScheduleIcons';
import { ScallopDivider } from '../art/Ornaments';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';

const M_BG = mandalaLotus({ color: '#b07c2c' });
const M_SIDE = mandalaStar({ color: '#b07c2c' });

/**
 * कार्यक्रम की रूपरेखा — स्वर्णिम समयरेखा, स्क्रॉल पर प्रकट होती कार्ड-श्रृंखला।
 * आयोजन के दौरान चालू कार्यक्रम "अभी जारी" के रूप में उभरता है।
 */
export default function ScheduleSection() {
  const listRef = useRef(null);
  const progressRef = useRef(null);
  const reduced = usePrefersReducedMotion();
  const cd = useCountdown();
  const activeId = cd.phase === 'live' ? cd.current?.id : null;

  // समयरेखा की स्वर्णिम प्रगति-रेखा (स्क्रॉल-आधारित)
  useLayoutEffect(() => {
    if (reduced) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: listRef.current,
            start: 'top 72%',
            end: 'bottom 78%',
            scrub: 0.5,
          },
        },
      );
    }, listRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="schedule"
      className="bg-cream paper-grain relative overflow-hidden py-16 text-maroon-900 sm:py-24"
      aria-labelledby="schedule-heading"
    >
      {/* पृष्ठभूमि */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="mandala-bg mandala-rot aspect-square w-[min(900px,160vw)] opacity-[0.11]"
            style={{ backgroundImage: M_BG, position: 'relative' }}
          />
        </div>
        <div className="absolute -right-[24%] top-[6%] w-[min(520px,82vw)]">
          <div
            className="mandala-bg mandala-rot-rev aspect-square w-full opacity-[0.1]"
            style={{ backgroundImage: M_SIDE, position: 'relative' }}
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(700px 440px at 50% 0%, rgba(255,206,130,0.36), transparent 70%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            id="schedule-heading"
            kicker={EVENT.schedule.subheading}
            title={EVENT.schedule.heading}
            tone="light"
          />
        </Reveal>

        {activeId && (
          <Reveal className="mt-5 flex justify-center" y={12}>
            <span className="inline-flex items-center gap-2 rounded-full border border-saffron-500/60 bg-saffron-100 px-4 py-1.5 font-sans text-sm font-bold text-saffron-700 shadow-sm">
              <Sparkles size={16} aria-hidden="true" />
              <span>इस समय आयोजन जारी है — नीचे चालू कार्यक्रम देखें</span>
            </span>
          </Reveal>
        )}

        <ol ref={listRef} className="relative mx-auto mt-8 max-w-3xl sm:mt-12">
          {/* समयरेखा-रेखा */}
          <div className="tl-rail" aria-hidden="true">
            <div ref={progressRef} className="tl-progress" />
          </div>

          {EVENT.schedule.items.map((item, index) => {
            const active = activeId === item.id;
            return (
              <li
                key={item.id}
                className={`relative pb-5 pl-[70px] last:pb-0 sm:pb-7 sm:pl-[92px] ${
                  active ? 'is-current' : ''
                }`}
              >
                {/* समय-बिंदु */}
                <div
                  className={`tl-node ${active ? 'tl-node-active' : ''}`}
                  aria-hidden="true"
                >
                  <ScheduleIcon name={item.icon} size={25} />
                </div>

                <Reveal
                  className={`tl-card ${active ? 'tl-card-active' : ''} px-4 py-4 sm:px-6 sm:py-5`}
                  x={26}
                  y={10}
                  duration={0.8}
                  delay={Math.min(index * 0.03, 0.18)}
                  scale={1}
                >
                  <div className="flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <h3 className="font-serif text-[1.12rem] font-bold leading-snug text-maroon-900 sm:text-[1.28rem]">
                        {item.title}
                      </h3>
                      {active && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-saffron-500 px-2.5 py-0.5 font-sans text-[0.74rem] font-bold tracking-wide text-white shadow-sm sm:text-xs">
                          <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
                          अभी जारी
                        </span>
                      )}
                    </div>
                    <p className="flex items-start gap-1.5 font-sans text-[0.93rem] font-medium leading-relaxed text-saffron-700 sm:text-[1.02rem]">
                      <Clock3
                        size={17}
                        className="mt-0.5 flex-none text-vermilion-500"
                        aria-hidden="true"
                      />
                      <span>{item.time}</span>
                    </p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <Reveal className="mt-8 flex items-center justify-center gap-2 text-center font-sans text-sm text-maroon-800/75 sm:mt-10 sm:text-base" y={14}>
          <CalendarDays size={17} className="flex-none text-vermilion-500" aria-hidden="true" />
          <span>
            {EVENT.dateLabel} · {EVENT.venue.name}
          </span>
        </Reveal>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10">
        <ScallopDivider fill="#2a070c" />
      </div>
    </section>
  );
}
