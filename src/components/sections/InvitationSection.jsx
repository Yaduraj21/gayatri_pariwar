import { CalendarDays, Clock3, MapPin } from 'lucide-react';
import { EVENT } from '../../data/event';
import { mandalaChakra, mandalaStar } from '../../lib/mandala';
import HavanKund from '../art/HavanKund';
import { CornerFlourish, LotusMark, OmEmblem, OrnamentDivider, ScallopDivider } from '../art/Ornaments';
import Reveal from '../ui/Reveal';

const M_CORNER = mandalaStar({ color: '#b07c2c' });
const M_CORNER2 = mandalaChakra({ color: '#b07c2c' });

/**
 * मुख्य आमंत्रण पत्र — पारंपरिक कागज़ी निमंत्रण का गरिमामय डिजिटल रूप,
 * अंत में सजीव हवन कुण्ड।
 */
export default function InvitationSection() {
  const inv = EVENT.invitation;

  return (
    <section
      id="invitation"
      className="bg-cream paper-grain relative overflow-hidden py-14 sm:py-24"
      aria-labelledby="invitation-heading"
    >
      {/* मंद पृष्ठभूमि-मंडल */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(700px 480px at 50% 0%, rgba(255,214,150,0.36), transparent 70%)',
          }}
        />
        <div className="absolute -left-[20%] top-[8%] w-[min(540px,80vw)]">
          <div
            className="mandala-bg mandala-rot aspect-square w-full opacity-[0.13]"
            style={{ backgroundImage: M_CORNER, position: 'relative' }}
          />
        </div>
        <div className="absolute -right-[22%] top-[52%] w-[min(600px,86vw)]">
          <div
            className="mandala-bg mandala-rot-rev aspect-square w-full opacity-[0.11]"
            style={{ backgroundImage: M_CORNER2, position: 'relative' }}
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-4xl px-3 sm:px-6">
        <Reveal className="invite-card" y={40} duration={1}>
          <article className="invite-card-inner px-5 pb-6 pt-11 sm:px-12 sm:pb-8 sm:pt-14">
            {/* स्वर्णिम कोन-बेल */}
            <CornerFlourish className="pointer-events-none absolute left-5 top-5 z-10 h-11 w-11 text-gold-600 sm:h-[72px] sm:w-[72px]" />
            <CornerFlourish className="pointer-events-none absolute right-5 top-5 z-10 h-11 w-11 rotate-90 text-gold-600 sm:h-[72px] sm:w-[72px]" />
            <CornerFlourish className="pointer-events-none absolute bottom-5 left-5 z-10 h-11 w-11 -rotate-90 text-gold-600 sm:h-[72px] sm:w-[72px]" />
            <CornerFlourish className="pointer-events-none absolute right-5 bottom-5 z-10 h-11 w-11 rotate-180 text-gold-600 sm:h-[72px] sm:w-[72px]" />

            <header className="relative z-10 flex flex-col items-center text-center">
              <OmEmblem size={58} />
              <div className="mt-4 flex items-center justify-center gap-3 text-gold-600" aria-hidden="true">
                <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold-600/70 sm:w-20" />
                <LotusMark className="h-6 w-10 sm:h-7 sm:w-12" />
                <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold-600/70 sm:w-20" />
              </div>

              <h2
                id="invitation-heading"
                className="mt-3 font-serif font-extrabold leading-tight text-vermilion-600"
                style={{
                  fontSize: 'clamp(1.7rem, 6.4vw, 2.6rem)',
                  letterSpacing: '0.02em',
                  textShadow: '0 1px 0 rgba(255,255,255,0.75)',
                }}
              >
                {inv.heading}
              </h2>

              <p className="text-maroon-gradient mt-[calc(0.375rem_-_0.3em)] font-serif font-extrabold leading-[1.32] sm:mt-[calc(0.5rem_-_0.3em)]"
                style={{ fontSize: 'clamp(1.72rem, 6.6vw, 3.15rem)', textWrap: 'balance' }}
              >
                {inv.title}
              </p>

              <p className="mt-3 max-w-2xl font-sans text-[0.98rem] font-semibold leading-relaxed text-saffron-700 sm:text-lg">
                {inv.occasion}
              </p>

              <OrnamentDivider className="mt-4 text-gold-600" />
            </header>

            {/* निमंत्रण-पाठ */}
            <div className="relative z-10 mx-auto mt-4 max-w-2xl text-center sm:mt-5">
              <p className="font-serif text-xl font-bold text-maroon-900 sm:text-2xl">
                {inv.greeting}
              </p>
              <div className="mt-3 space-y-4 sm:mt-4 sm:space-y-5">
                {inv.paragraphs.map((para) => (
                  <p
                    key={para}
                    className="text-maroon-gradient font-tiro leading-[1.9] sm:leading-[2.02]"
                    style={{ fontSize: 'clamp(1.1rem, 4.5vw, 1.375rem)' }}
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>

            {/* दिनांक · समय · आयोजन स्थल */}
            <div className="relative z-10 mx-auto mt-7 grid max-w-2xl gap-3 sm:mt-9 sm:grid-cols-2 sm:gap-4">
              <div className="rounded-2xl border border-gold-500/50 bg-white/65 px-4 py-4 text-center shadow-[inset_0_0_0_3px_rgba(255,252,245,0.6)]">
                <p className="section-kicker kicker-line text-saffron-700">{inv.labels.date}</p>
                <p className="mt-2 flex items-center justify-center gap-2 font-serif text-lg font-bold leading-snug text-maroon-900 sm:text-xl">
                  <CalendarDays size={21} className="flex-none text-vermilion-500" aria-hidden="true" />
                  {EVENT.dateLabel}
                </p>
              </div>
              <div className="rounded-2xl border border-gold-500/50 bg-white/65 px-4 py-4 text-center shadow-[inset_0_0_0_3px_rgba(255,252,245,0.6)]">
                <p className="section-kicker kicker-line text-saffron-700">{inv.labels.time}</p>
                <p className="mt-2 flex items-center justify-center gap-2 font-serif text-lg font-bold leading-snug text-maroon-900 sm:text-xl">
                  <Clock3 size={21} className="flex-none text-vermilion-500" aria-hidden="true" />
                  {EVENT.timeLabel}
                </p>
              </div>
              <div className="rounded-2xl border border-gold-500/50 bg-white/65 px-4 py-4 text-center shadow-[inset_0_0_0_3px_rgba(255,252,245,0.6)] sm:col-span-2">
                <p className="section-kicker kicker-line text-saffron-700">{inv.labels.venue}</p>
                <p className="mt-2 flex items-start justify-center gap-2 font-serif text-lg font-bold leading-snug text-maroon-900 sm:text-xl">
                  <MapPin size={21} className="mt-1 flex-none text-vermilion-500" aria-hidden="true" />
                  <span>
                    {EVENT.venue.name}
                    <span className="mt-1 block font-sans text-base font-medium leading-relaxed text-maroon-800/85 sm:text-lg">
                      {EVENT.venue.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </span>
                  </span>
                </p>
              </div>
            </div>

            {/* सजीव हवन कुण्ड */}
            <div className="relative z-10 mt-7 flex flex-col items-center sm:mt-9">
              <div className="flex w-full items-center justify-center gap-3 text-gold-600" aria-hidden="true">
                <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold-600/60 sm:w-28" />
                <span className="h-1.5 w-1.5 rotate-45 bg-gold-500" />
                <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold-600/60 sm:w-28" />
              </div>
              <div className="mt-1 w-full max-w-[300px] sm:max-w-[400px]">
                <HavanKund className="h-auto w-full" />
              </div>
            </div>
          </article>
        </Reveal>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10">
        <ScallopDivider fill="#2a070c" />
      </div>
    </section>
  );
}
