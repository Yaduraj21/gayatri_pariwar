import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../../lib/gsap';
import { EVENT } from '../../data/event';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { mandalaChakra, mandalaLotus } from '../../lib/mandala';
import PortraitFrame from '../art/PortraitFrame';
import { OmEmblem, OrnamentDivider, ScallopDivider } from '../art/Ornaments';
import Reveal from '../ui/Reveal';

const M_MANTRA = mandalaLotus({ color: '#b07c2c' });
const M_SIDE = mandalaChakra({ color: '#b07c2c' });

/**
 * गायत्री महामंत्र — पंक्ति-दर-पंक्ति कोमल प्रकटन, घूमता मंडल, दिव्य प्रकाश,
 * एवं पूज्यनीय विभूतियों के चित्र-पट।
 */
export default function MantraSection() {
  const sectionRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  useLayoutEffect(() => {
    if (reduced) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.mantra-line',
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          stagger: 0.38,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.mantra-block',
            start: 'top 80%',
            once: true,
          },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="mantra"
      ref={sectionRef}
      className="bg-parchment paper-grain relative overflow-hidden py-16 text-maroon-900 sm:py-24"
      aria-labelledby="mantra-heading"
    >
      {/* दिव्य प्रकाश एवं मंडल */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(660px 440px at 50% 18%, rgba(255,196,104,0.42), transparent 70%), radial-gradient(520px 380px at 50% 72%, rgba(255,255,255,0.55), transparent 72%)',
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="mandala-bg mandala-rot aspect-square w-[min(820px,150vw)] opacity-[0.2]"
            style={{ backgroundImage: M_MANTRA, position: 'relative' }}
          />
        </div>
        <div className="absolute -right-[22%] top-[44%] w-[min(480px,70vw)]">
          <div
            className="mandala-bg mandala-rot-rev aspect-square w-full opacity-[0.16]"
            style={{ backgroundImage: M_SIDE, position: 'relative' }}
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 sm:px-6">
        {/* ॐ एवं शीर्षक */}
        <Reveal className="flex flex-col items-center text-center" y={22}>
          <div className="float-soft">
            <OmEmblem size={64} />
          </div>
          <p className="section-kicker kicker-line mt-4 text-saffron-700">{EVENT.mantra.kicker}</p>
          <h2 id="mantra-heading" className="sr-only">
            गायत्री महामंत्र
          </h2>
        </Reveal>

        {/* महामंत्र — प्रत्येक पंक्ति स्वतंत्र रूप से प्रकट */}
        <div className="mantra-block relative mx-auto mt-4 max-w-3xl py-3 text-center sm:mt-6">
          {EVENT.mantra.lines.map((line, i) => (
            <p
              key={line}
              className="mantra-line font-tiro text-maroon-900"
              style={{
                fontSize: 'clamp(1.5rem, 6.3vw, 3.05rem)',
                lineHeight: 1.72,
                textShadow: '0 1px 0 rgba(255,255,255,0.65), 0 0 26px rgba(255,196,104,0.35)',
                color: i === 0 || i === 3 ? '#571220' : '#4a0e19',
              }}
            >
              {line}
            </p>
          ))}
          <OrnamentDivider className="mt-4 text-gold-600" />
        </div>

        {/* पूज्यनीय विभूतियाँ */}
        <div className="mt-9 sm:mt-12">
          <Reveal className="text-center" y={18}>
            <p className="section-kicker kicker-line text-saffron-700">
              {EVENT.mantra.figuresHeading}
            </p>
          </Reveal>
          <Reveal
            className="mx-auto mt-6 grid max-w-3xl grid-cols-3 items-start gap-2.5 pb-5 sm:mt-8 sm:gap-8"
            stagger={0.14}
            y={30}
          >
            {EVENT.mantra.figures.map((figure) => (
              <PortraitFrame key={figure.id} figure={figure} />
            ))}
          </Reveal>

          {/* 📌 सूचना: `public/images/gayatri-pariwar-jyoti.jpg` (गायत्री परिवार की
              ज्योति) अब साइट के गोल ज्योति-पदक में प्रयुक्त हो रहा है —
              `src/data/event.js` → `brand.emblemImage` एवं
              `src/components/art/Ornaments.jsx` (OmEmblem) देखें। */}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10">
        <ScallopDivider fill="#fffaf0" />
      </div>
    </section>
  );
}
