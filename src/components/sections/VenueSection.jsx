import { CalendarDays, CalendarPlus, Clock3, Download, MapPin, Navigation } from 'lucide-react';
import { EVENT } from '../../data/event';
import { buildGoogleCalendarUrl, downloadIcs } from '../../lib/calendar';
import { mandalaStar, mandalaLotus } from '../../lib/mandala';
import VenueScene from '../art/VenueScene';
import { CornerFlourish, OmEmblem, OrnamentDivider, ScallopDivider } from '../art/Ornaments';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';

const M_BG = mandalaStar({ color: '#b07c2c' });
const M_BG2 = mandalaLotus({ color: '#b07c2c' });

/** आयोजन स्थल — वास्तविक पते पर आधारित Google Maps खोज (कोई कल्पित निर्देशांक नहीं) */
export function buildMapsUrl() {
  const query = encodeURIComponent(EVENT.venue.full);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export default function VenueSection() {
  const venue = EVENT.venue;

  return (
    <section
      id="venue"
      className="bg-parchment paper-grain relative overflow-hidden py-16 text-maroon-900 sm:py-24"
      aria-labelledby="venue-heading"
    >
      {/* पृष्ठभूमि */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-[24%] top-[4%] w-[min(520px,82vw)]">
          <div
            className="mandala-bg mandala-rot aspect-square w-full opacity-[0.12]"
            style={{ backgroundImage: M_BG, position: 'relative' }}
          />
        </div>
        <div className="absolute -right-[24%] bottom-[2%] w-[min(560px,86vw)]">
          <div
            className="mandala-bg mandala-rot-rev aspect-square w-full opacity-[0.1]"
            style={{ backgroundImage: M_BG2, position: 'relative' }}
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(700px 440px at 50% 0%, rgba(255,204,128,0.34), transparent 70%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            kicker={EVENT.ui.venueKicker}
            title={EVENT.ui.venueHeading}
            tone="light"
          >
            <span id="venue-heading" className="sr-only">
              {EVENT.ui.venueHeading}
            </span>
          </SectionHeading>
        </Reveal>

        <div className="mt-8 grid items-center gap-7 sm:mt-11 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          {/* स्थल-चित्र */}
          <Reveal className="relative" y={34} duration={1}>
            <div className="invite-card mx-auto max-w-xl">
              <div className="invite-card-inner overflow-hidden !rounded-[22px] p-2">
                <div className="relative overflow-hidden rounded-[17px]">
                  <VenueScene className="block h-auto w-full" />
                  <span
                    className="pointer-events-none absolute inset-0 rounded-[17px]"
                    style={{
                      boxShadow:
                        'inset 0 0 0 1px rgba(255,255,255,0.45), inset 0 0 40px rgba(120,60,10,0.18)',
                    }}
                    aria-hidden="true"
                  />
                  {/* स्थल-नाम पट्टिका */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-maroon-950 via-maroon-950/85 to-transparent px-4 pb-3.5 pt-16 text-center">
                    <p className="text-shadow-deep font-serif text-lg font-bold leading-snug text-gold-100 sm:text-[1.35rem]">
                      {venue.name}
                    </p>
                    <p className="text-shadow-deep mt-0.5 font-sans text-[0.8rem] font-medium tracking-wide text-gold-100/95 sm:text-sm">
                      {venue.addressPlain}
                    </p>
                  </div>
                </div>
              </div>
              <CornerFlourish className="pointer-events-none absolute -left-3 -top-3 h-12 w-12 text-gold-600 sm:-left-5 sm:-top-5 sm:h-16 sm:w-16" />
              <CornerFlourish className="pointer-events-none absolute -right-3 -top-3 h-12 w-12 rotate-90 text-gold-600 sm:-right-5 sm:-top-5 sm:h-16 sm:w-16" />
            </div>
          </Reveal>

          {/* पता एवं क्रियाएँ */}
          <Reveal className="flex flex-col" stagger={0.1} y={26}>
            <div className="rounded-[24px] border border-gold-500/50 bg-white/70 px-5 py-6 shadow-[inset_0_0_0_4px_rgba(255,252,245,0.65),0_22px_44px_-30px_rgba(80,35,12,0.5)] sm:px-7 sm:py-7">
              <div className="flex items-center gap-3">
                <OmEmblem size={46} glow={false} />
                <div>
                  <p className="section-kicker kicker-line !justify-start text-saffron-700">पावन आयोजन स्थली</p>
                  <h3 className="mt-0.5 font-serif text-[1.35rem] font-extrabold leading-snug text-maroon-900 sm:text-[1.6rem]">
                    {venue.name}
                  </h3>
                </div>
              </div>

              <OrnamentDivider className="my-3 !justify-start text-gold-600" width={240} />

              <p className="flex items-start gap-2.5 font-sans text-[1.02rem] leading-[1.85] text-maroon-900/90 sm:text-[1.08rem]">
                <MapPin size={21} className="mt-1 flex-none text-vermilion-500" aria-hidden="true" />
                <span>
                  {venue.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </p>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                <div className="flex items-center gap-2.5 rounded-xl border border-gold-500/40 bg-ivory-50 px-3.5 py-2.5">
                  <CalendarDays size={19} className="flex-none text-vermilion-500" aria-hidden="true" />
                  <span className="font-sans text-[0.93rem] font-semibold leading-snug text-maroon-900">
                    {EVENT.dateLabel}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-gold-500/40 bg-ivory-50 px-3.5 py-2.5">
                  <Clock3 size={19} className="flex-none text-vermilion-500" aria-hidden="true" />
                  <span className="font-sans text-[0.93rem] font-semibold leading-snug text-maroon-900">
                    {EVENT.timeLabel}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-[24px] border border-gold-500/45 bg-gradient-to-b from-white/85 to-ivory-100/80 px-5 py-5 shadow-[0_22px_44px_-32px_rgba(80,35,12,0.5)] sm:px-6">
              <a
                href={buildMapsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold btn-lg w-full"
              >
                <Navigation size={21} strokeWidth={2.2} aria-hidden="true" />
                <span>{EVENT.ui.directionsLabel}</span>
              </a>
              <p className="mt-2 text-center font-sans text-[0.82rem] text-maroon-800/70">
                {EVENT.ui.directionsNote}
              </p>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                <a
                  href={buildGoogleCalendarUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-maroon w-full !text-[0.98rem]"
                >
                  <CalendarPlus size={19} aria-hidden="true" />
                  <span>{EVENT.ui.calendarLabel}</span>
                </a>
                <button
                  type="button"
                  onClick={downloadIcs}
                  className="btn btn-outline-maroon w-full !text-[0.98rem]"
                  title={EVENT.ui.icsLabel}
                >
                  <Download size={19} aria-hidden="true" />
                  <span>कैलेंडर (.ics) डाउनलोड</span>
                </button>
              </div>
              <p className="mt-2 text-center font-sans text-[0.82rem] text-maroon-800/70">
                {EVENT.ui.calendarNote} · Apple / Outlook हेतु .ics फ़ाइल
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10">
        <ScallopDivider fill="#fffaf0" />
      </div>
    </section>
  );
}
