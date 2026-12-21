import { useId } from 'react';

/** आयोजन स्थली की कल्पनाशील झलक — पारंपरिक तोरण द्वार, उद्यान एवं मंगल ध्वज */
export default function VenueScene({ className = '' }) {
  const raw = useId().replace(/[^a-zA-Z0-9]/g, '');
  const id = (n) => `${raw}-${n}`;

  const garlandDots = (x0, x1, cx, top, count) =>
    Array.from({ length: count }).map((_, i) => {
      const t = (i + 0.5) / count;
      const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1;
      const y = (1 - t) * (1 - t) * top + 2 * (1 - t) * t * (top + 44) + t * t * top;
      return (
        <circle
          key={i}
          cx={x.toFixed(1)}
          cy={(y + 7).toFixed(1)}
          r={i % 2 ? 4.2 : 5}
          fill={i % 3 === 0 ? '#fbbf24' : i % 3 === 1 ? '#f97316' : '#f59e0b'}
        />
      );
    });

  return (
    <svg
      viewBox="0 0 600 270"
      className={className}
      role="img"
      aria-label="सजे-धजे तोरण द्वार सहित आयोजन स्थली का उद्यान"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff4dd" />
          <stop offset="60%" stopColor="#ffe4b5" />
          <stop offset="100%" stopColor="#f6c987" />
        </linearGradient>
        <radialGradient id={id('sun')} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff8e0" />
          <stop offset="55%" stopColor="#ffd581" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ffb347" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id('pillar')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#5b111c" />
          <stop offset="45%" stopColor="#8a2433" />
          <stop offset="100%" stopColor="#4c0d17" />
        </linearGradient>
        <linearGradient id={id('gold')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7d98c" />
          <stop offset="50%" stopColor="#d9a441" />
          <stop offset="100%" stopColor="#9c6b22" />
        </linearGradient>
        <linearGradient id={id('lawn')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b9b45f" />
          <stop offset="100%" stopColor="#8c9146" />
        </linearGradient>
        <linearGradient id={id('path')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7e3bd" />
          <stop offset="100%" stopColor="#e8c991" />
        </linearGradient>
      </defs>

      {/* आकाश */}
      <rect width="600" height="270" fill={`url(#${id('sky')})`} />
      {/* सूर्य */}
      <circle cx="300" cy="104" r="128" fill={`url(#${id('sun')})`} />
      <circle cx="300" cy="104" r="44" fill="#ffdf9c" opacity="0.85" />
      {/* दूर की हरित पहाड़ियाँ */}
      <path d="M0 196 C 70 168 130 178 190 190 C 250 176 350 176 420 190 C 480 172 550 168 600 184 V 270 H 0 Z" fill="#c9b078" opacity="0.45" />

      {/* पेड़ — बाएँ */}
      <g>
        <rect x="70" y="160" width="11" height="58" rx="4" fill="#7a4a22" />
        <circle cx="58" cy="146" r="28" fill="#8a9a4b" />
        <circle cx="90" cy="140" r="32" fill="#9dab58" />
        <circle cx="76" cy="118" r="28" fill="#a9b463" />
        <circle cx="100" cy="158" r="22" fill="#7f8f42" />
        <circle cx="70" cy="128" r="3.4" fill="#f59e0b" />
        <circle cx="92" cy="146" r="3" fill="#f97316" />
        <circle cx="60" cy="152" r="2.8" fill="#fbbf24" />
      </g>
      {/* पेड़ — दाएँ */}
      <g>
        <rect x="518" y="160" width="11" height="58" rx="4" fill="#7a4a22" />
        <circle cx="506" cy="146" r="28" fill="#8a9a4b" />
        <circle cx="538" cy="140" r="32" fill="#9dab58" />
        <circle cx="524" cy="118" r="28" fill="#a9b463" />
        <circle cx="548" cy="158" r="22" fill="#7f8f42" />
        <circle cx="516" cy="130" r="3.4" fill="#f59e0b" />
        <circle cx="540" cy="148" r="3" fill="#f97316" />
        <circle cx="502" cy="154" r="2.8" fill="#fbbf24" />
      </g>

      {/* लॉन */}
      <path d="M0 212 C 120 202 220 210 300 210 C 380 210 480 202 600 212 V 270 H 0 Z" fill={`url(#${id('lawn')})`} />
      {/* पथ */}
      <path d="M262 214 H 338 L 420 270 H 180 Z" fill={`url(#${id('path')})`} />
      <path d="M262 214 H 338" stroke="#c79a55" strokeWidth="1.5" opacity="0.6" />

      {/* तोरण द्वार */}
      <g>
        {/* ध्वज */}
        <path d="M176 86 L 176 64 L 150 72 Z" fill="#f97316" />
        <path d="M424 86 L 424 64 L 450 72 Z" fill="#f97316" />
        <line x1="176" y1="60" x2="176" y2="94" stroke="#8a5a24" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="424" y1="60" x2="424" y2="94" stroke="#8a5a24" strokeWidth="2.4" strokeLinecap="round" />
        {/* स्तंभ */}
        <rect x="174" y="100" width="34" height="116" fill={`url(#${id('pillar')})`} />
        <rect x="392" y="100" width="34" height="116" fill={`url(#${id('pillar')})`} />
        {/* स्वर्णिम पट्टियाँ */}
        <rect x="170" y="146" width="42" height="7" rx="2" fill={`url(#${id('gold')})`} />
        <rect x="170" y="186" width="42" height="7" rx="2" fill={`url(#${id('gold')})`} />
        <rect x="388" y="146" width="42" height="7" rx="2" fill={`url(#${id('gold')})`} />
        <rect x="388" y="186" width="42" height="7" rx="2" fill={`url(#${id('gold')})`} />
        {/* स्तंभ-शीर्ष व आधार */}
        <rect x="164" y="92" width="54" height="10" rx="3" fill={`url(#${id('gold')})`} />
        <rect x="382" y="92" width="54" height="10" rx="3" fill={`url(#${id('gold')})`} />
        <rect x="162" y="210" width="58" height="10" rx="3" fill={`url(#${id('gold')})`} />
        <rect x="380" y="210" width="58" height="10" rx="3" fill={`url(#${id('gold')})`} />
        {/* मेहराब */}
        <path d="M160 96 C 178 44 246 30 300 30 C 354 30 422 44 440 96" fill="none" stroke={`url(#${id('gold')})`} strokeWidth="10" strokeLinecap="round" />
        <path d="M160 96 C 178 44 246 30 300 30 C 354 30 422 44 440 96" fill="none" stroke="#7a1f2a" strokeWidth="2.6" strokeLinecap="round" opacity="0.7" />
        <path d="M186 98 C 202 60 250 48 300 48 C 350 48 398 60 414 98" fill="none" stroke="#c98a36" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />
        {/* मेहराब पर गेंदा-माला */}
        {garlandDots(160, 300, 210, 92, 11)}
        {garlandDots(300, 440, 390, 92, 11)}
        {/* शिखर पर कलश */}
        <g transform="translate(300 30)">
          <circle cx="-1" cy="-24" r="8" fill="#8a5a2b" />
          <path d="M-12 -14 C -16 -22 -24 -26 -26 -30 C -18 -30 -12 -26 -8 -20 Z" fill="#6f8f3a" />
          <path d="M10 -14 C 14 -22 22 -26 24 -30 C 16 -30 10 -26 6 -20 Z" fill="#6f8f3a" />
          <path d="M-13 -12 H 11 L 8 -4 C 16 2 18 12 12 20 C 6 27 -8 27 -14 20 C -20 12 -18 2 -10 -4 Z" fill={`url(#${id('gold')})`} />
          <path d="M-13 -12 H 11" stroke="#8a5a2b" strokeWidth="2" />
          <circle cx="0" cy="8" r="3.4" fill="#b3341e" opacity="0.85" />
        </g>
        {/* छोटे लटकते तोरण-गुच्छे */}
        {[196, 228, 260, 340, 372, 404].map((x, i) => (
          <g key={x}>
            <line x1={x} y1="84" x2={x} y2="98" stroke="#d9a441" strokeWidth="1.6" />
            <circle cx={x} cy="101" r="3.2" fill={i % 2 ? '#f59e0b' : '#f97316'} />
          </g>
        ))}
      </g>

      {/* लॉन में पुष्प-झाड़ियाँ */}
      <g>
        {[120, 148, 452, 480].map((x, i) => (
          <g key={x} transform={`translate(${x} 232)`}>
            <circle cx="0" cy="0" r="8" fill="#7f8f42" />
            <circle cx="-6" cy="4" r="6" fill="#93a04e" />
            <circle cx="6" cy="4" r="6" fill="#93a04e" />
            <circle cx="-2" cy="-3" r="2.4" fill={i % 2 ? '#fb7185' : '#fbbf24'} />
            <circle cx="4" cy="1" r="2.2" fill={i % 2 ? '#fbbf24' : '#fb7185'} />
          </g>
        ))}
      </g>
      {/* लाल-सुनहरी रंगोली-रेखा */}
      <path d="M0 252 C 120 246 200 250 230 256" fill="none" stroke="#d9a441" strokeWidth="1.6" strokeDasharray="2 7" strokeLinecap="round" opacity="0.7" />
      <path d="M370 256 C 400 250 480 246 600 252" fill="none" stroke="#d9a441" strokeWidth="1.6" strokeDasharray="2 7" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}
