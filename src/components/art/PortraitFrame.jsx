import { useId, useState } from 'react';
import { withBase } from '../../lib/url';

/* ══════════════════════════════════════════════════════════════════════════
   📷 PHOTO TO REPLACE / फ़ोटो बदलने की जगह — पूज्य विभूतियों के चित्र-पट
   ──────────────────────────────────────────────────────────────────────────
   वास्तविक छायाचित्र यहाँ रखे हैं (मूल रूप में, बिना किसी फ़िल्टर/विकृति के):
     • माँ गायत्री                    → public/images/ma-gayatri.jpg
     • पंडित श्रीराम शर्मा आचार्य    → public/images/shriram-sharma-acharya.jpg
     • वंदनीया माता भगवती देवी शर्मा → public/images/mata-bhagwati-devi.jpg
   इन्हें बदलना हो तो इन्हीं नामों से नई फ़ाइल `public/images/` में रखें,
   या `src/data/event.js` → `mantra.figures` में `image` पथ बदलें।
   (फ़ाइल न मिलने/लोड न होने पर नीचे बना सम्मानजनक प्रतीकात्मक चित्र दिखता है।)

   📌 ज्योति पदक (लोगो): `public/images/gayatri-pariwar-jyoti.jpg` (शांतिकुंज / गायत्री
      परिवार की ज्योति) अब साइट के गोल पदकों में प्रयुक्त होता है — देखें
      `src/data/event.js` → `brand.emblemImage` एवं `Ornaments.jsx` (OmEmblem)।
   ══════════════════════════════════════════════════════════════════════════ */

/* ── सम्मानजनक प्रतीकात्मक चित्र (जब तक वास्तविक छायाचित्र न जोड़े जाएँ) ── */

function GayatriSymbol() {
  const raw = useId().replace(/[^a-zA-Z0-9]/g, '');
  const id = (n) => `${raw}-${n}`;
  return (
    <svg viewBox="0 0 200 260" className="h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={id('bg')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde7b0" />
          <stop offset="55%" stopColor="#f7c873" />
          <stop offset="100%" stopColor="#e39a3b" />
        </linearGradient>
        <radialGradient id={id('sun')} cx="50%" cy="42%" r="55%">
          <stop offset="0%" stopColor="#fffbea" />
          <stop offset="55%" stopColor="#ffe19a" />
          <stop offset="100%" stopColor="#f3a63f" />
        </radialGradient>
      </defs>
      <rect width="200" height="260" fill={`url(#${id('bg')})`} />
      <g transform="translate(100 98)">
        {Array.from({ length: 28 }).map((_, i) => (
          <line
            key={i}
            x1="0"
            y1="-66"
            x2="0"
            y2={i % 2 ? -80 : -88}
            stroke="#fff6da"
            strokeWidth={i % 2 ? 2 : 3}
            strokeLinecap="round"
            opacity="0.85"
            transform={`rotate(${(i * 360) / 28})`}
          />
        ))}
        <circle r="60" fill="none" stroke="#b45309" strokeWidth="1.5" opacity="0.5" />
        <circle r="52" fill={`url(#${id('sun')})`} />
        <text
          x="0"
          y="2"
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily="'Noto Serif Devanagari', serif"
          fontWeight="800"
          fontSize="54"
          fill="#7a1522"
        >
          ॐ
        </text>
      </g>
      {/* कमल */}
      <g transform="translate(100 212)" fill="#fff1d0" stroke="#b45309" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M0 -34 C -15 -18 -15 0 0 14 C 15 0 15 -18 0 -34 Z" />
        <path d="M-4 10 C -24 2 -35 -12 -35 -28 C -20 -22 -8 -8 -4 10 Z" fill="#ffe3a8" />
        <path d="M4 10 C 24 2 35 -12 35 -28 C 20 -22 8 -8 4 10 Z" fill="#ffe3a8" />
        <path d="M-10 14 C -28 12 -42 2 -48 -12 C -32 -10 -18 -2 -10 14 Z" fill="#ffd68c" />
        <path d="M10 14 C 28 12 42 2 48 -12 C 32 -10 18 -2 10 14 Z" fill="#ffd68c" />
        <path d="M-24 22 C -10 28 10 28 24 22" fill="none" strokeWidth="2" />
      </g>
    </svg>
  );
}

function AcharyaSymbol() {
  const raw = useId().replace(/[^a-zA-Z0-9]/g, '');
  const id = (n) => `${raw}-${n}`;
  return (
    <svg viewBox="0 0 200 260" className="h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={id('bg')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff3dc" />
          <stop offset="55%" stopColor="#f6dcae" />
          <stop offset="100%" stopColor="#e2b877" />
        </linearGradient>
        <radialGradient id={id('halo')} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fffdf4" />
          <stop offset="60%" stopColor="#ffe3a1" />
          <stop offset="100%" stopColor="#f0b357" stopOpacity="0.2" />
        </radialGradient>
      </defs>
      <rect width="200" height="260" fill={`url(#${id('bg')})`} />
      {/* प्रकाश-वलय */}
      <g transform="translate(100 86)">
        {Array.from({ length: 24 }).map((_, i) => (
          <line key={i} x1="0" y1="-62" x2="0" y2="-74" stroke="#e2a23a" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" transform={`rotate(${i * 15})`} />
        ))}
        <circle r="58" fill={`url(#${id('halo')})`} />
        <circle r="58" fill="none" stroke="#c98a36" strokeWidth="1.6" strokeDasharray="2 5" strokeLinecap="round" />
        <circle r="42" fill="none" stroke="#c98a36" strokeWidth="1.2" opacity="0.6" />
        {/* ज्ञान-दीप */}
        <g transform="translate(0 2)">
          <path d="M-15 22 C -11 32 11 32 15 22 C 8 25 -8 25 -15 22 Z" fill="#b45309" />
          <path d="M0 -22 C 10 -8 12 2 6 9 C 3 12 0 13 -1 14 C -4 12 -8 9 -9 5 C -12 -2 -9 -11 0 -22 Z" fill="#e2620f" />
          <path d="M0 -8 C 4 -2 5 2 2 6 C 1 8 -1 8 -2 6 C -4 3 -3 -2 0 -8 Z" fill="#ffe08a" />
        </g>
      </g>
      {/* खुला ग्रंथ */}
      <g transform="translate(100 196)" stroke="#7a3c12" strokeWidth="1.8" strokeLinejoin="round">
        <path d="M0 0 C -18 -12 -42 -12 -62 -4 L -62 30 C -42 22 -18 22 0 34 C 18 22 42 22 62 30 L 62 -4 C 42 -12 18 -12 0 0 Z" fill="#fffaf0" />
        <path d="M0 0 V 34" fill="none" />
        <g fill="none" stroke="#c98a36" strokeWidth="1.3" opacity="0.85">
          <path d="M-52 6 C -38 2 -22 3 -10 9" />
          <path d="M-52 14 C -38 10 -22 11 -10 17" />
          <path d="M-52 22 C -38 18 -22 19 -10 25" />
          <path d="M52 6 C 38 2 22 3 10 9" />
          <path d="M52 14 C 38 10 22 11 10 17" />
          <path d="M52 22 C 38 18 22 19 10 25" />
        </g>
      </g>
      <rect x="0" y="0" width="200" height="260" fill="none" stroke="#b07c2c" strokeWidth="2" opacity="0.25" />
    </svg>
  );
}

function MataSymbol() {
  const raw = useId().replace(/[^a-zA-Z0-9]/g, '');
  const id = (n) => `${raw}-${n}`;
  return (
    <svg viewBox="0 0 200 260" className="h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={id('bg')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde2d6" />
          <stop offset="50%" stopColor="#f6c7a8" />
          <stop offset="100%" stopColor="#e2a377" />
        </linearGradient>
        <radialGradient id={id('glow')} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fffce8" />
          <stop offset="45%" stopColor="#ffe29a" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ffb347" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="200" height="260" fill={`url(#${id('bg')})`} />
      <g transform="translate(100 100)">
        <circle r="92" fill={`url(#${id('glow')})`} />
        {Array.from({ length: 20 }).map((_, i) => (
          <circle key={i} cx="0" cy="-70" r={i % 2 ? 1.6 : 2.4} fill="#fff3d0" opacity="0.85" transform={`rotate(${i * 18})`} />
        ))}
        <path d="M0 -46 C 17 -20 22 4 12 24 C 6 35 0 38 -1 42 C -5 38 -13 33 -17 22 C -25 2 -18 -22 0 -46 Z" fill="#ff9a2e" transform="translate(0 14)" />
        <path d="M0 -28 C 10 -12 13 3 7 16 C 3 24 0 26 -1 28 C -3 26 -8 22 -10 15 C -15 3 -11 -12 0 -28 Z" fill="#ffd66e" transform="translate(0 16)" />
        <path d="M0 -8 C 5 0 7 8 3 15 C 2 17 -1 18 -1 19 C -3 17 -6 14 -7 10 C -9 4 -6 -2 0 -8 Z" fill="#fff8dc" transform="translate(0 18)" />
      </g>
      {/* दीये का पात्र */}
      <g transform="translate(100 166)">
        <path d="M-68 0 C -46 30 -22 42 0 42 C 22 42 46 30 68 0 C 40 14 -40 14 -68 0 Z" fill="#b4532a" />
        <path d="M-68 0 C -46 12 -22 16 0 16 C 22 16 46 12 68 0" fill="none" stroke="#ffd9a0" strokeWidth="2.2" opacity="0.75" />
        <path d="M-44 14 C -26 26 26 26 44 14" fill="none" stroke="#ffe2b0" strokeWidth="1.4" strokeDasharray="1 6" strokeLinecap="round" opacity="0.8" />
      </g>
      {/* कमल-दल */}
      <g transform="translate(100 228)">
        <path d="M0 -22 C -10 -12 -10 0 0 10 C 10 0 10 -12 0 -22 Z" fill="#fff2e2" stroke="#b8613a" strokeWidth="1.4" />
        <path d="M-4 8 C -20 2 -30 -8 -30 -20 C -16 -16 -6 -6 -4 8 Z" fill="#ffe0cc" stroke="#b8613a" strokeWidth="1.4" />
        <path d="M4 8 C 20 2 30 -8 30 -20 C 16 -16 6 -6 4 8 Z" fill="#ffe0cc" stroke="#b8613a" strokeWidth="1.4" />
        <path d="M-22 14 C -8 20 8 20 22 14" fill="none" stroke="#b8613a" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </svg>
  );
}

const FALLBACKS = { gayatri: GayatriSymbol, acharya: AcharyaSymbol, mata: MataSymbol };

/**
 * पूज्य विभूतियों के चित्र-पट।
 * वास्तविक छायाचित्र `/images/...` में रखने पर वही मूल रूप में (बिना किसी फ़िल्टर/विकृति के)
 * दिखता है; फ़ाइल न होने पर सम्मानजनक प्रतीकात्मक चित्र।
 * (यहाँ देवनागरी पाठ सहित कुछ भी विकृत/स्टाइलाइज़ नहीं किया जाता।)
 *
 * 📷 PHOTO TO REPLACE: चित्र बदलने के लिए `figure.image` (src/data/event.js) का
 *    पथ बदलें या `public/images/` में इन्हीं नामों से फ़ाइल बदलें।
 *    यदि किसी चित्र का चेहरा फ़्रेम में नीचे-ऊपर खिसकाना हो तो उसी figure में
 *    `imagePosition: '50% 20%'` (object-position) जोड़ सकते हैं।
 */
export default function PortraitFrame({ figure }) {
  const [imageOk, setImageOk] = useState(Boolean(figure.image));
  const Fallback = FALLBACKS[figure.fallback] || GayatriSymbol;
  const isGayatri = figure.fallback === 'gayatri';

  return (
    <figure className="group flex flex-col items-center">
      <div className="portrait-frame">
        <div className="portrait-arch">
          {/* 📷 PHOTO TO REPLACE HERE — वास्तविक छायाचित्र (मूल रूप में, कोई फ़िल्टर नहीं) */}
          {imageOk ? (
            <img
              src={withBase(figure.image)}
              alt={figure.name}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
              style={{ objectPosition: figure.imagePosition || '50% 0%' }}
              onError={() => setImageOk(false)}
            />
          ) : (
            <Fallback />
          )}
          <span className="portrait-sheen" aria-hidden="true" />
        </div>
        <span className="portrait-lotus" aria-hidden="true">
          {isGayatri ? '॥' : '❖'}
        </span>
      </div>
      <figcaption className="mt-5 max-w-[11rem] text-center font-serif text-[0.95rem] font-semibold leading-snug text-maroon-900 sm:max-w-[13rem] sm:text-lg">
        {figure.name}
      </figcaption>
    </figure>
  );
}
