import { useId } from 'react';

/** पवित्र अग्नि की एक लौ — आधार (0,0) से ऊपर की ओर */
const FLAME_PATH =
  'M0 0 C -25 -13 -34 -42 -22 -72 C -15 -90 -4 -101 -9 -128 C 8 -115 19 -96 19 -78 C 29 -93 39 -112 32 -138 C 49 -110 50 -76 39 -50 C 48 -31 35 -8 0 0 Z';

/**
 * सुकोमल, शांत एवं आध्यात्मिक हवन कुण्ड —
 * ताम्र-युक्त कुण्ड, सामग्री-काष्ठ, अंगारे, धीमी लौ, चिंगारियाँ एवं मंद धुआँ।
 * सभी गतियाँ CSS keyframes से नियंत्रित होती हैं।
 */
export default function HavanKund({ className = '' }) {
  const raw = useId().replace(/[^a-zA-Z0-9]/g, '');
  const id = (name) => `${raw}-${name}`;

  return (
    <svg
      viewBox="0 0 440 420"
      className={`havan ${className}`}
      role="img"
      aria-label="पवित्र हवन कुण्ड में सुकोमल अग्नि, अंगारे एवं मंद धुआँ"
    >
      <defs>
        <radialGradient id={id('glow')} cx="50%" cy="56%" r="52%">
          <stop offset="0%" stopColor="#ffe6a0" stopOpacity="0.9" />
          <stop offset="38%" stopColor="#ffb04a" stopOpacity="0.5" />
          <stop offset="72%" stopColor="#ff8a1f" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#ff8a1f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id('copper')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dd8d3e" />
          <stop offset="42%" stopColor="#b1581f" />
          <stop offset="100%" stopColor="#743110" />
        </linearGradient>
        <linearGradient id={id('rim')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#a86a2a" />
          <stop offset="22%" stopColor="#f0c06b" />
          <stop offset="50%" stopColor="#c88a3a" />
          <stop offset="78%" stopColor="#f3c979" />
          <stop offset="100%" stopColor="#9c6024" />
        </linearGradient>
        <radialGradient id={id('inside')} cx="50%" cy="60%" r="60%">
          <stop offset="0%" stopColor="#5a1a0c" />
          <stop offset="60%" stopColor="#2c0c07" />
          <stop offset="100%" stopColor="#180504" />
        </radialGradient>
        <linearGradient id={id('wood')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#96643a" />
          <stop offset="100%" stopColor="#4a2a13" />
        </linearGradient>
        <linearGradient id={id('stone')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5f1a22" />
          <stop offset="100%" stopColor="#310a10" />
        </linearGradient>
        <radialGradient id={id('ember')} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff0b0" />
          <stop offset="45%" stopColor="#ff9a2e" />
          <stop offset="100%" stopColor="#c2410c" stopOpacity="0.2" />
        </radialGradient>
        <linearGradient id={id('f1')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe08a" />
          <stop offset="45%" stopColor="#ffa236" />
          <stop offset="100%" stopColor="#e8620f" />
        </linearGradient>
        <linearGradient id={id('f2')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff4c8" />
          <stop offset="55%" stopColor="#ffc04d" />
          <stop offset="100%" stopColor="#ff8a1f" />
        </linearGradient>
        <radialGradient id={id('f3')} cx="50%" cy="70%" r="62%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#fff3b5" />
          <stop offset="100%" stopColor="#ffd36b" stopOpacity="0.3" />
        </radialGradient>
        <filter id={id('soft')} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      {/* दिव्य प्रकाश */}
      <ellipse className="havan-glow" cx="220" cy="180" rx="208" ry="172" fill={`url(#${id('glow')})`} />

      {/* पावन धुआँ — लौ के ऊपर मंद बादल */}
      <g
        className="havan-smoke-wrap"
        fill="none"
        stroke="#efdcc4"
        strokeWidth="15"
        strokeLinecap="round"
        filter={`url(#${id('soft')})`}
      >
        <path className="havan-smoke smoke-1" d="M220 102 C 204 76 238 58 222 22" />
        <path className="havan-smoke smoke-2" d="M212 108 C 194 84 220 62 206 34" />
        <path className="havan-smoke smoke-3" d="M229 106 C 246 80 226 58 240 28" />
      </g>

      {/* चौकी / पावन वेदी */}
      <ellipse cx="220" cy="394" rx="176" ry="13" fill="#150306" opacity="0.5" />
      <rect x="82" y="378" width="276" height="16" rx="7" fill="#2c080d" />
      <rect x="56" y="356" width="328" height="26" rx="8" fill={`url(#${id('stone')})`} />
      <rect x="56" y="356" width="328" height="4" rx="2" fill="#e9b95f" opacity="0.85" />
      <g fill="#e9b95f" opacity="0.7">
        {[78, 102, 126, 150, 174, 198, 222, 246, 270, 294, 318, 342, 362].map((x) => (
          <circle key={x} cx={x} cy="370" r="1.7" />
        ))}
      </g>

      {/* ताम्र हवन कुण्ड */}
      <g>
        {/* अग्र भाग */}
        <path
          d="M100 260 L340 260 L288 344 Q 283 354 272 354 L168 354 Q 157 354 152 344 Z"
          fill={`url(#${id('copper')})`}
        />
        {/* स्वर्णिम पट्टियाँ */}
        <path d="M106 276 L334 276 L329 294 L111 294 Z" fill="#f0bd63" opacity="0.72" />
        <path d="M150 334 L290 334 L285 352 L155 352 Z" fill="#e9b45a" opacity="0.55" />
        {/* उत्कीर्ण रेखाएँ */}
        <g stroke="#3f1708" strokeWidth="1.3" opacity="0.38" strokeLinecap="round">
          <path d="M142 296 L127 332" />
          <path d="M180 296 L172 332" />
          <path d="M220 296 L220 332" />
          <path d="M260 296 L268 332" />
          <path d="M298 296 L313 332" />
        </g>
        {/* मध्य कमल-अंकन */}
        <g
          fill="none"
          stroke="#ffe2a3"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.85"
        >
          <path d="M220 300 C 208 308 206 320 220 328 C 234 320 232 308 220 300 Z" />
          <path d="M199 309 C 195 316 196 323 204 327" />
          <path d="M241 309 C 245 316 244 323 236 327" />
          <circle cx="220" cy="284" r="2.2" fill="#ffe2a3" stroke="none" />
          <circle cx="206" cy="284" r="1.5" fill="#ffe2a3" stroke="none" />
          <circle cx="234" cy="284" r="1.5" fill="#ffe2a3" stroke="none" />
        </g>

        {/* कुण्ड का ऊपरी किनारा (तोरण) */}
        <ellipse cx="220" cy="258" rx="126" ry="28" fill={`url(#${id('rim')})`} />
        <ellipse cx="220" cy="257" rx="110" ry="21" fill={`url(#${id('inside')})`} />
        <ellipse
          cx="220"
          cy="257"
          rx="126"
          ry="28"
          fill="none"
          stroke="#ffe3a6"
          strokeWidth="1.4"
          opacity="0.55"
        />

        {/* प्रज्वलित अंगारे */}
        <g className="havan-embers">
          {[
            [172, 262, 10, 4.2],
            [196, 268, 13, 5],
            [222, 266, 14, 5],
            [248, 266, 12, 4.6],
            [268, 259, 9, 3.8],
            [210, 258, 9, 3.4],
            [236, 258, 8, 3],
          ].map(([cx, cy, rx, ry], i) => (
            <ellipse
              key={i}
              className={`ember ember-${i % 4}`}
              cx={cx}
              cy={cy}
              rx={rx}
              ry={ry}
              fill={`url(#${id('ember')})`}
            />
          ))}
          <g fill="#ffcf6b">
            {[
              [160, 256, 1.8],
              [184, 264, 1.4],
              [208, 270, 1.7],
              [230, 270, 1.3],
              [254, 263, 1.6],
              [280, 254, 1.4],
            ].map(([cx, cy, r], i) => (
              <circle key={i} className={`ember ember-${(i + 1) % 4}`} cx={cx} cy={cy} r={r} />
            ))}
          </g>
        </g>

        {/* सामग्री काष्ठ (समिधा) */}
        <g>
          <g transform="rotate(-9 216 248)">
            <rect x="126" y="242" width="182" height="13" rx="6.5" fill={`url(#${id('wood')})`} />
            <ellipse cx="128" cy="248.5" rx="4.5" ry="6.5" fill="#c58e55" />
            <ellipse cx="306" cy="248.5" rx="4.5" ry="6.5" fill="#c58e55" />
            <path d="M150 247 H286" stroke="#c58e55" strokeWidth="1" opacity="0.35" />
          </g>
          <g transform="rotate(8 222 247)">
            <rect x="134" y="241" width="176" height="12" rx="6" fill={`url(#${id('wood')})`} />
            <ellipse cx="136" cy="247" rx="4.2" ry="6" fill="#b98350" />
            <ellipse cx="308" cy="247" rx="4.2" ry="6" fill="#b98350" />
          </g>
        </g>

        {/* पवित्र अग्नि — मुख्य, पार्श्व एवं भीतरी लौ */}
        <g>
          {/* पार्श्व लौ (बाएँ) */}
          <g className="yagya-outer" transform="translate(178 254) rotate(-9) scale(0.6)">
            <g className="yagya-flame yf-a">
              <path d={FLAME_PATH} fill={`url(#${id('f1')})`} opacity="0.9" />
              <path d={FLAME_PATH} fill={`url(#${id('f2')})`} transform="translate(1 2) scale(0.58)" />
            </g>
          </g>
          {/* पार्श्व लौ (दाएँ) */}
          <g className="yagya-outer" transform="translate(262 254) rotate(10) scale(0.66)">
            <g className="yagya-flame yf-b">
              <path d={FLAME_PATH} fill={`url(#${id('f1')})`} opacity="0.92" />
              <path d={FLAME_PATH} fill={`url(#${id('f2')})`} transform="translate(-1 2) scale(0.56)" />
            </g>
          </g>
          {/* मुख्य लौ */}
          <g className="yagya-outer" transform="translate(220 256) scale(0.98)">
            <g className="yagya-flame yf-c">
              <path d={FLAME_PATH} fill={`url(#${id('f1')})`} opacity="0.95" />
              <path d={FLAME_PATH} fill={`url(#${id('f2')})`} transform="translate(0 2) scale(0.64)" />
              <path d={FLAME_PATH} fill={`url(#${id('f3')})`} transform="translate(0 3) scale(0.36)" />
            </g>
          </g>
        </g>

        {/* ऊपर उठती सूक्ष्म चिंगारियाँ */}
        <g>
          {[
            [204, 150, 2.2, 'sp-1'],
            [232, 134, 1.8, 'sp-2'],
            [244, 168, 1.5, 'sp-3'],
            [188, 172, 1.4, 'sp-4'],
            [222, 112, 1.6, 'sp-5'],
          ].map(([cx, cy, r, cls], i) => (
            <circle key={i} className={`havan-spark ${cls}`} cx={cx} cy={cy} r={r} fill="#ffd77a" />
          ))}
        </g>
      </g>

      {/* वेदी के दोनों ओर छोटे दीपक */}
      <g className="havan-side-diya">
        <g transform="translate(84 344)">
          <g className="yagya-outer" transform="scale(0.3)">
            <g className="yagya-flame yf-b">
              <path d={FLAME_PATH} fill={`url(#${id('f1')})`} />
              <path d={FLAME_PATH} fill={`url(#${id('f3')})`} transform="translate(0 3) scale(0.4)" />
            </g>
          </g>
          <path d="M-20 0 C -16 12 16 12 20 0 C 10 4 -10 4 -20 0 Z" fill={`url(#${id('copper')})`} />
          <path d="M-21 0 C -10 4 10 4 21 0" fill="none" stroke="#f4ad72" strokeWidth="1.2" />
        </g>
        <g transform="translate(356 344)">
          <g className="yagya-outer" transform="scale(0.3)">
            <g className="yagya-flame yf-c">
              <path d={FLAME_PATH} fill={`url(#${id('f1')})`} />
              <path d={FLAME_PATH} fill={`url(#${id('f3')})`} transform="translate(0 3) scale(0.4)" />
            </g>
          </g>
          <path d="M-20 0 C -16 12 16 12 20 0 C 10 4 -10 4 -20 0 Z" fill={`url(#${id('copper')})`} />
          <path d="M-21 0 C -10 4 10 4 21 0" fill="none" stroke="#f4ad72" strokeWidth="1.2" />
        </g>
      </g>
    </svg>
  );
}
