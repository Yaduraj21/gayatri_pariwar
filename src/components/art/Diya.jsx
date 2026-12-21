import { useId } from 'react';

/**
 * पारंपरिक मिट्टी का दीया — मूल स्वरूप में, ज्वाला CSS से जीवंत।
 * lit=false → बुझा हुआ; lit=true → प्रज्वलित (ज्वाला, प्रभामंडल, झिलमिलाहट)।
 */
export default function Diya({ lit = true, className = '', ...rest }) {
  const raw = useId().replace(/[^a-zA-Z0-9]/g, '');
  const id = (name) => `${raw}-${name}`;

  return (
    <svg
      viewBox="0 0 300 280"
      className={`diya ${lit ? 'is-lit' : ''} ${className}`}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <defs>
        <radialGradient id={id('glow')} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff1c2" stopOpacity="0.95" />
          <stop offset="32%" stopColor="#ffc35c" stopOpacity="0.55" />
          <stop offset="66%" stopColor="#ff922b" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#ff922b" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id('aura')} cx="50%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#fff8e1" stopOpacity="0.95" />
          <stop offset="38%" stopColor="#ffcf6e" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ff9a2e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id('clay')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dd6d38" />
          <stop offset="42%" stopColor="#ad4620" />
          <stop offset="100%" stopColor="#5e1f0d" />
        </linearGradient>
        <linearGradient id={id('lip')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#90371a" />
          <stop offset="100%" stopColor="#461509" />
        </linearGradient>
        <linearGradient id={id('fOuter')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffc857" />
          <stop offset="52%" stopColor="#ff8a1f" />
          <stop offset="100%" stopColor="#e65c0a" />
        </linearGradient>
        <linearGradient id={id('fMid')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff3bd" />
          <stop offset="55%" stopColor="#ffc04d" />
          <stop offset="100%" stopColor="#ff8a1f" />
        </linearGradient>
        <radialGradient id={id('fCore')} cx="50%" cy="68%" r="62%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="58%" stopColor="#fff4b8" />
          <stop offset="100%" stopColor="#ffd36b" stopOpacity="0.25" />
        </radialGradient>
      </defs>

      {/* प्रभामंडल */}
      <circle className="diya-halo" cx="150" cy="102" r="136" fill={`url(#${id('glow')})`} />
      <ellipse className="diya-aura" cx="150" cy="118" rx="86" ry="92" fill={`url(#${id('aura')})`} />

      {/* भूमि-छाया */}
      <ellipse cx="150" cy="250" rx="114" ry="11" fill="#160407" opacity="0.5" />

      {/* पिछला किनारा */}
      <path
        d="M44 152 C 70 136 110 130 150 130 C 190 130 230 136 256 152 C 234 164 198 170 150 170 C 102 170 66 164 44 152 Z"
        fill={`url(#${id('lip')})`}
      />

      {/* बाती */}
      <path
        d="M150 166 C 149 156 151 146 154 136"
        fill="none"
        stroke="#2a110a"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <circle className="diya-ember" cx="154" cy="136" r="4.2" fill="#ffb347" />

      {/* ज्वाला */}
      <g className="flame-outer">
        <g transform="translate(154 137)">
          <g className="flame">
            <path
              d="M0 -86 C 20 -56 32 -34 24 -14 C 18 0 6 5 0 5 C -6 5 -18 0 -24 -14 C -32 -34 -20 -56 0 -86 Z"
              fill={`url(#${id('fOuter')})`}
            />
            <path
              d="M0 -62 C 12 -44 18 -28 14 -14 C 10 -2 4 1 0 1 C -4 1 -10 -2 -14 -14 C -18 -28 -12 -44 0 -62 Z"
              fill={`url(#${id('fMid')})`}
            />
            <path
              d="M0 -40 C 6 -29 10 -19 7 -11 C 5 -5 3 -3 0 -3 C -3 -3 -5 -5 -7 -11 C -10 -19 -6 -29 0 -40 Z"
              fill={`url(#${id('fCore')})`}
            />
          </g>
        </g>
      </g>

      {/* दीये का मुख (अग्र भाग) */}
      <path
        d="M38 152 C 54 198 94 234 150 234 C 206 234 246 198 262 152 C 238 165 197 172 150 172 C 103 172 62 165 38 152 Z"
        fill={`url(#${id('clay')})`}
      />
      {/* ऊपरी किनारे की स्वर्णिम रेखा */}
      <path
        d="M40 153 C 64 166 104 173 150 173 C 196 173 236 166 260 153"
        fill="none"
        stroke="#f4ad72"
        strokeWidth="2.6"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M54 166 C 82 179 116 186 150 186 C 184 186 218 179 246 166"
        fill="none"
        stroke="#efc06a"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="1 6.5"
        opacity="0.8"
      />
      {/* उत्कीर्ण कमल-अंकन */}
      <g
        fill="none"
        stroke="#f1b56b"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.55"
      >
        <path d="M150 194 C 138 202 136 214 150 222 C 164 214 162 202 150 194 Z" />
        <path d="M127 204 C 122 212 124 220 134 224" />
        <path d="M173 204 C 178 212 176 220 166 224" />
        <path d="M112 167 C 110 176 114 184 122 190" opacity="0.7" />
        <path d="M188 167 C 190 176 186 184 178 190" opacity="0.7" />
      </g>
    </svg>
  );
}
