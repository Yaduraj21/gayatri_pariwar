import { useState } from 'react';
import { EVENT } from '../../data/event';
import { withBase } from '../../lib/url';
import { mandalaChakra, mandalaLotus } from '../../lib/mandala';
import { KalashEmblem, LotusEmblem } from '../art/Emblems';
import { OrnamentDivider, ScallopDivider } from '../art/Ornaments';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';

const M_BG = mandalaLotus({ color: '#b07c2c' });
const M_BG2 = mandalaChakra({ color: '#b07c2c' });
const EMBLEMS = { lotus: LotusEmblem, kalash: KalashEmblem };

/**
 * आयोजक का गोल चित्र-पदक।
 * 📷 PHOTO TO REPLACE — चित्र `src/data/event.js` → `organizers.list[].image`
 * से आता है (फ़ाइलें `public/images/` में)। चित्र मूल रूप में, बिना किसी
 * फ़िल्टर के, दिखता है; पथ खाली होने या चित्र लोड न होने पर कमल / कलश पदक
 * स्वतः दिखाई देता है।
 */
function OrganizerPortrait({ person }) {
  const [failed, setFailed] = useState(false);
  const Emblem = EMBLEMS[person.emblem] || LotusEmblem;
  const showPhoto = Boolean(person.image) && !failed;

  return (
    <span
      className="relative flex h-[68px] w-[68px] flex-none items-center justify-center overflow-hidden rounded-full border-2 border-gold-500 text-gold-200 shadow-[inset_0_0_0_3px_rgba(30,5,9,0.85),inset_0_0_0_4px_rgba(227,178,90,0.45),0_12px_22px_-10px_rgba(60,20,10,0.55)] sm:h-[86px] sm:w-[86px]"
      style={{
        background:
          'radial-gradient(circle at 34% 26%, #832a39 0%, #52111c 48%, #2b070c 100%)',
      }}
      aria-hidden="true"
    >
      {showPhoto ? (
        <>
          <img
            src={withBase(person.image)}
            alt=""
            loading="lazy"
            decoding="async"
            draggable="false"
            className="h-full w-full object-cover"
            style={{
              objectPosition: person.imagePosition || '50% 20%',
              transform: person.imageScale ? `scale(${person.imageScale})` : undefined,
            }}
            onError={() => setFailed(true)}
          />
          {/* स्वर्णिम आंतरिक वलय — चित्र के ऊपर पारभासी छाया */}
          <span className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_0_2px_rgba(255,228,172,0.6),inset_0_0_12px_2px_rgba(30,5,9,0.4)]" />
        </>
      ) : (
        <Emblem className="h-8 w-8 sm:h-11 sm:w-11" />
      )}
    </span>
  );
}

export default function OrganizersSection() {
  const org = EVENT.organizers;

  return (
    <section
      id="organizers"
      className="bg-cream paper-grain relative overflow-hidden py-16 text-maroon-900 sm:py-24"
      aria-labelledby="organizers-heading"
    >
      {/* पृष्ठभूमि */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="mandala-bg mandala-rot aspect-square w-[min(880px,158vw)] opacity-[0.1]"
            style={{ backgroundImage: M_BG2, position: 'relative' }}
          />
        </div>
        <div className="absolute -left-[24%] top-[10%] w-[min(520px,82vw)]">
          <div
            className="mandala-bg mandala-rot-rev aspect-square w-full opacity-[0.11]"
            style={{ backgroundImage: M_BG, position: 'relative' }}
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

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:max-w-6xl">
        <Reveal>
          <SectionHeading
            kicker={EVENT.ui.organizersKicker}
            title={org.heading}
            tone="light"
          >
            <span id="organizers-heading" className="sr-only">
              {org.heading}
            </span>
          </SectionHeading>
        </Reveal>

        {/* आयोजक-पटल — मोबाइल/टैबलेट पर 2×2, बड़ी स्क्रीन पर चारों एक ही पंक्ति में */}
        <Reveal
          className="mt-8 grid grid-cols-2 gap-3 sm:mt-11 sm:gap-5 lg:grid-cols-4 lg:gap-6"
          stagger={0.12}
          y={34}
          duration={0.9}
        >
          {org.list.map((person) => (
            <article key={person.name} className="org-frame h-full">
              <div className="org-frame-inner flex h-full flex-col items-center px-2 pb-4 pt-5 sm:px-[1.1rem] sm:pb-[1.6rem] sm:pt-[1.9rem] lg:px-3 xl:px-[1.1rem]">
                <OrganizerPortrait person={person} />

                <span className="mt-3 inline-flex max-w-full items-center justify-center rounded-full border border-saffron-500/45 bg-saffron-100 px-2 py-0.5 text-center font-sans text-[0.68rem] font-bold leading-tight text-saffron-700 sm:mt-4 sm:px-3.5 sm:py-1 sm:text-[0.82rem] sm:leading-normal sm:tracking-wide lg:px-2.5 lg:text-[0.75rem] lg:tracking-normal xl:px-3.5 xl:text-[0.82rem] xl:tracking-wide">
                  {person.role}
                </span>

                <h3 className="mt-2 font-serif text-[1.08rem] font-extrabold leading-snug text-maroon-900 sm:mt-2.5 sm:text-[1.38rem]">
                  {person.name}
                </h3>

                <span
                  className="mx-auto mt-2.5 flex w-16 items-center justify-center gap-1.5 text-gold-600 sm:mt-3 sm:w-24"
                  aria-hidden="true"
                >
                  <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold-500/70" />
                  <span className="h-1.5 w-1.5 rotate-45 bg-gold-500" />
                  <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold-500/70" />
                </span>

                <p className="mt-2 font-sans text-[0.8rem] font-medium leading-relaxed text-maroon-800/90 sm:mt-2.5 sm:text-[0.95rem]">
                  {person.org}
                </p>
              </div>
            </article>
          ))}
        </Reveal>

        {/* एवं समस्त कॉलोनीवासी */}
        <Reveal className="mt-8 flex flex-col items-center text-center sm:mt-10" y={22}>
          <OrnamentDivider className="text-gold-600" width={360} />
          <p className="mt-1 font-serif text-2xl font-bold text-vermilion-600 sm:text-[1.8rem]">
            {org.and}
          </p>
          <p className="mt-[calc(0.25rem_-_0.3em)] font-serif text-[1.5rem] font-extrabold leading-snug text-maroon-gradient sm:text-[2rem]">
            {org.collective}
          </p>
          <p className="mt-2 max-w-2xl font-tiro text-[1.06rem] leading-relaxed text-maroon-800/90 sm:text-[1.25rem]">
            {org.committee}
          </p>
        </Reveal>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10">
        <ScallopDivider fill="#2a070c" />
      </div>
    </section>
  );
}
