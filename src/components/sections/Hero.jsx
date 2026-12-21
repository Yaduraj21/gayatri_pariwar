import { useLayoutEffect, useRef } from 'react';
import { CalendarDays, CalendarPlus, ChevronDown, Clock3, MapPin, Share2 } from 'lucide-react';
import { gsap, ScrollTrigger } from '../../lib/gsap';
import { EVENT } from '../../data/event';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { garlandUri } from '../../lib/garland';
import { mandalaChakra, mandalaLotus, mandalaStar } from '../../lib/mandala';
import { buildGoogleCalendarUrl } from '../../lib/calendar';
import { buildWhatsAppUrl } from '../../lib/share';
import Diya from '../art/Diya';
import { OmEmblem, OrnamentDivider, ScallopDivider } from '../art/Ornaments';

const M_LOTUS = mandalaLotus({ color: '#e9bd6a' });
const M_STAR = mandalaStar({ color: '#e9bd6a' });
const M_CHAKRA = mandalaChakra({ color: '#e9bd6a' });

/**
 * मुख्य आमंत्रण (हीरो) — दिव्य प्रकाश, गेंदा-माला, जलते दीपक, घूमते मंडल।
 * `started` होने पर शीर्षक की सुडौल प्रकटन-समयरेखा चलती है।
 */
export default function Hero({ started }) {
  const sectionRef = useRef(null);
  const playedRef = useRef(false);
  const reduced = usePrefersReducedMotion();

  // ── प्रकटन एनिमेशन (द्वार खुलने के बाद) ──────────────────────
  useLayoutEffect(() => {
    if (!started) {
      playedRef.current = false;
      return undefined;
    }
    if (playedRef.current) return undefined;
    playedRef.current = true;
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(sectionRef);
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(q('.hero-arch'), { opacity: 0, scale: 0.96, y: 16 }, { opacity: 1, scale: 1, y: 0, duration: 1.05 }, 0)
        .fromTo(
          q('.hero-om'),
          { opacity: 0, scale: 0.55, y: 12 },
          { opacity: 1, scale: 1, y: 0, duration: 0.9, ease: 'back.out(1.8)' },
          0.12,
        )
        .fromTo(
          q('.hero-line'),
          { opacity: 0, y: 36 },
          { opacity: 1, y: 0, duration: 1, stagger: 0.17 },
          0.24,
        )
        .fromTo(
          q('.hero-fade'),
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.09 },
          0.62,
        )
        .fromTo(
          q('.hero-diya'),
          { opacity: 0, y: 26, scale: 0.88 },
          { opacity: 1, y: 0, scale: 1, duration: 1.05, stagger: 0.12 },
          0.5,
        )
        .fromTo(q('.hero-cue'), { opacity: 0 }, { opacity: 1, duration: 0.7 }, 1.2);
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [started, reduced]);

  // ── मंद पैरालैक्स (पृष्ठभूमि के मंडल) ────────────────────────
  useLayoutEffect(() => {
    if (reduced) return undefined;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-hero-parallax]').forEach((el) => {
        const amount = parseFloat(el.dataset.heroParallax) || 12;
        gsap.to(el, {
          yPercent: amount,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="bg-night paper-grain relative isolate overflow-hidden text-ivory-100"
      aria-label="मुख्य आमंत्रण"
    >
      {/* पृष्ठभूमि — घूमते मंडल एवं दिव्य प्रकाश */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(760px 540px at 50% 6%, rgba(255,168,66,0.34), transparent 70%), radial-gradient(520px 420px at 50% 92%, rgba(207,154,60,0.16), transparent 72%)',
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center" data-hero-parallax="10">
          <div
            className="mandala-bg mandala-rot aspect-square w-[min(1280px,170vw)] opacity-[0.17]"
            style={{ backgroundImage: M_LOTUS, position: 'relative' }}
          />
        </div>
        <div className="absolute -left-[16%] top-[6%] w-[min(560px,80vw)]" data-hero-parallax="26">
          <div
            className="mandala-bg mandala-rot-rev aspect-square w-full opacity-[0.13]"
            style={{ backgroundImage: M_STAR, position: 'relative' }}
          />
        </div>
        <div className="absolute -right-[18%] top-[38%] w-[min(600px,84vw)]" data-hero-parallax="-16">
          <div
            className="mandala-bg mandala-rot aspect-square w-full opacity-[0.12]"
            style={{ backgroundImage: M_CHAKRA, position: 'relative' }}
          />
        </div>
      </div>

      {/* गेंदा-माला */}
      <div
        className="garland z-[6] h-[82px] sm:h-[108px] lg:h-[124px]"
        style={{ '--garland': garlandUri() }}
        aria-hidden="true"
      />

      {/* जलते दीपक */}
      <div
        className="hero-diya pointer-events-none absolute bottom-[54px] left-[-22px] z-[4] w-[106px] sm:bottom-[62px] sm:left-[2%] sm:w-[150px] lg:w-[186px]"
        aria-hidden="true"
      >
        <Diya lit className="h-auto w-full" />
      </div>
      <div
        className="hero-diya pointer-events-none absolute right-[-22px] bottom-[54px] z-[4] w-[106px] sm:bottom-[62px] sm:right-[2%] sm:w-[150px] lg:w-[186px]"
        aria-hidden="true"
      >
        <Diya lit className="h-auto w-full" />
      </div>

      {/* मुख्य सामग्री */}
      <div
        className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-4 pb-24 pt-16 sm:px-6 sm:pb-14 sm:pt-24"
        style={{ minHeight: '100svh' }}
      >
        <div className="hero-arch flex w-full max-w-3xl flex-col items-center px-3 pb-6 pt-4 text-center sm:px-8 sm:pb-9 sm:pt-12">
          <div className="hero-om">
            <OmEmblem size={74} className="hidden sm:inline-flex" />
            <OmEmblem size={54} className="sm:hidden" />
          </div>

          <p className="hero-line mt-2.5 font-tiro text-[1.05rem] leading-relaxed text-gold-200 sm:mt-5 sm:text-2xl">
            {EVENT.invocation}
          </p>

          <span className="pill-badge hero-line mt-2.5 sm:mt-5">{EVENT.salutation}</span>

          <h1
            className="mt-2.5 flex flex-col items-center font-serif font-extrabold sm:mt-5"
            aria-label={EVENT.title}
          >
            <span
              className="hero-line block text-gold-100"
              style={{
                fontSize: 'clamp(1.45rem, 5.6vw, 2.5rem)',
                fontWeight: 700,
                lineHeight: 1.28,
                letterSpacing: '0.02em',
                textShadow: '0 2px 3px rgba(10,2,4,0.85), 0 3px 16px rgba(0,0,0,0.6)',
              }}
            >
              {EVENT.titleLines[0]}
            </span>
            <span
              className="hero-line gold-shimmer heading-shadow-dark mt-[calc(0.25rem_-_0.3em)] block"
              style={{
                fontSize: 'clamp(2.1rem, 9.8vw, 4.9rem)',
                lineHeight: 1.2,
              }}
            >
              {EVENT.titleLines[1]}
            </span>
          </h1>

          <p className="hero-fade mt-2.5 max-w-2xl text-balance font-sans text-[0.96rem] font-medium leading-snug text-ivory-100/95 sm:mt-3.5 sm:text-xl sm:leading-relaxed">
            {EVENT.occasion}
          </p>

          <OrnamentDivider className="hero-fade mt-2 text-gold-400 sm:mt-4" />

          {/* तिथि, समय एवं स्थान */}
          <div className="hero-fade mt-3 w-full max-w-xl rounded-2xl border border-gold-400/45 bg-maroon-950/60 px-4 py-3 shadow-[inset_0_0_0_1px_rgba(34,5,9,0.6),0_18px_40px_-24px_rgba(0,0,0,0.7)] backdrop-blur-sm sm:px-7 sm:py-5">
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5">
              <span className="inline-flex items-center gap-2 font-serif text-lg font-bold text-ivory-50 sm:text-[1.3rem]">
                <CalendarDays size={21} className="text-gold-300" aria-hidden="true" />
                {EVENT.dateLabel}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-center gap-2 font-sans text-[0.98rem] font-medium text-saffron-200 sm:text-lg">
              <Clock3 size={18} className="flex-none text-gold-300" aria-hidden="true" />
              <span>{EVENT.timeLabel}</span>
            </div>
            <div className="mx-auto my-2 flex max-w-xs items-center justify-center gap-2 text-gold-500/60 sm:my-3" aria-hidden="true">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold-500/60" />
              <span className="h-1.5 w-1.5 rotate-45 bg-gold-400" />
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold-500/60" />
            </div>
            <p className="flex items-start justify-center gap-2 text-center font-sans text-[0.9rem] leading-relaxed text-ivory-100/90 sm:text-base">
              <MapPin size={19} className="mt-0.5 flex-none text-gold-300" aria-hidden="true" />
              <span>
                <span className="font-semibold text-ivory-50">{EVENT.venue.name}</span>
                <span className="block text-ivory-100/80">{EVENT.venue.addressPlain}</span>
              </span>
            </p>
          </div>

          {/* मुख्य आह्वान */}
          <div className="hero-fade mt-3 flex w-full flex-col items-stretch justify-center gap-2 sm:mt-5 sm:flex-row sm:items-center sm:gap-3">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold btn-lg"
            >
              <Share2 size={21} strokeWidth={2.2} aria-hidden="true" />
              <span>{EVENT.share.buttonLabel}</span>
            </a>
            <a
              href={buildGoogleCalendarUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-gold btn-lg"
            >
              <CalendarPlus size={21} strokeWidth={2} aria-hidden="true" />
              <span>{EVENT.ui.calendarLabel}</span>
            </a>
          </div>
        </div>

        {/* स्क्रॉल संकेत */}
        <a
          href="#mantra"
          className="hero-cue mt-5 inline-flex flex-col items-center gap-1.5 rounded-full px-5 py-2 font-sans text-sm font-medium text-gold-200/90 transition hover:text-gold-100 sm:text-base"
          aria-label="गायत्री महामंत्र की ओर बढ़ें"
        >
          <span>{EVENT.ui.scrollHint}</span>
          <ChevronDown size={20} className="scroll-cue" aria-hidden="true" />
        </a>
      </div>

      {/* अगले भाग में मंदिर-मेहराबी संक्रमण */}
      <div className="relative z-10 -mb-px">
        <ScallopDivider fill="#fdf6e8" />
      </div>
    </section>
  );
}
