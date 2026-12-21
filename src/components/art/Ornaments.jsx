import { useState } from 'react';
import { EVENT } from '../../data/event';
import { withBase } from '../../lib/url';

/**
 * लघु अलंकरण — ज्योति पदक, स्वर्णिम विभाजक, कोनों की बेल, मंदिर-मेहराब विभाजक
 */

/**
 * ज्योति पदक (पूर्व में ॐ पदक) — स्वर्णिम वृत्त के भीतर गायत्री परिवार की
 * ज्योति का चित्र (`EVENT.brand.emblemImage`)। पथ खाली होने या चित्र लोड न
 * होने पर पुराना ॐ प्रतीक स्वतः दिखाई देता है।
 * 📷 चित्र बदलने हेतु: `src/data/event.js` → `brand.emblemImage`
 */
export function OmEmblem({ size = 64, className = '', glow = true }) {
  const [failed, setFailed] = useState(false);
  const emblemImage = EVENT.brand?.emblemImage;
  const showPhoto = Boolean(emblemImage) && !failed;

  return (
    <span
      className={`om-emblem ${glow ? 'om-emblem-glow' : ''} ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {showPhoto ? (
        <img
          src={withBase(emblemImage)}
          alt=""
          width={size}
          height={size}
          draggable="false"
          decoding="async"
          className="om-emblem-photo"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="om-glyph" style={{ fontSize: Math.round(size * 0.54) }}>
          ॐ
        </span>
      )}
    </span>
  );
}

export function OrnamentDivider({ className = '', width = 420 }) {
  return (
    <div className={`flex justify-center ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 440 40"
        className="h-8 w-full"
        style={{ maxWidth: width }}
        fill="none"
        focusable="false"
      >
        <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 20 H158" strokeWidth="1.3" opacity="0.55" />
          <path d="M282 20 H430" strokeWidth="1.3" opacity="0.55" />
          <path d="M168 20 H184" strokeWidth="1.6" />
          <path d="M256 20 H272" strokeWidth="1.6" />
          <path d="M22 16 l4 4 -4 4 -4 -4z" fill="currentColor" stroke="none" opacity="0.7" />
          <path d="M418 16 l4 4 -4 4 -4 -4z" fill="currentColor" stroke="none" opacity="0.7" />
          <path d="M196 15 l4 5 -4 5 -4 -5z" fill="currentColor" stroke="none" />
          <path d="M244 15 l4 5 -4 5 -4 -5z" fill="currentColor" stroke="none" />
          {/* मध्य कमल */}
          <g transform="translate(220 30)">
            <path d="M0 -24 C -7 -14 -7 -4 0 4 C 7 -4 7 -14 0 -24 Z" strokeWidth="1.6" />
            <path d="M-2 2 C -14 -7 -21 -16 -20 -24 C -11 -20 -3 -12 -2 2 Z" strokeWidth="1.6" />
            <path d="M2 2 C 14 -7 21 -16 20 -24 C 11 -20 3 -12 2 2 Z" strokeWidth="1.6" />
            <path d="M-7 4 C -16 1 -24 -5 -26 -10 C -17 -10 -9 -6 -7 4 Z" strokeWidth="1.4" opacity="0.85" />
            <path d="M7 4 C 16 1 24 -5 26 -10 C 17 -10 9 -6 7 4 Z" strokeWidth="1.4" opacity="0.85" />
            <path d="M-14 6 C -8 10 8 10 14 6" strokeWidth="1.6" />
          </g>
        </g>
      </svg>
    </div>
  );
}

export function CornerFlourish({ className = '' }) {
  return (
    <svg viewBox="0 0 84 84" className={className} fill="none" aria-hidden="true" focusable="false">
      <g stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 79 V23 Q5 5 23 5 H79" />
        <path d="M13 69 V27 Q13 13 27 13 H69" strokeWidth="1" opacity="0.65" />
        <path
          d="M24 50 C 23 35 34 24 50 23 C 43 28 39 34 39 42 C 45 36 53 36 58 40 C 50 42 44 48 44 57 C 38 52 31 52 24 50 Z"
          fill="currentColor"
          stroke="none"
          opacity="0.9"
        />
        <path d="M5 79 Q 20 74 32 62" opacity="0.6" />
        <circle cx="61" cy="20" r="2.6" fill="currentColor" stroke="none" />
        <circle cx="20" cy="61" r="2.6" fill="currentColor" stroke="none" />
        <circle cx="55" cy="51" r="1.6" fill="currentColor" stroke="none" opacity="0.8" />
      </g>
    </svg>
  );
}

/** देवालय शैली की मेहराबों वाला विभाजक — अगले भाग के रंग में, ऊपर स्वर्ण रेखा */
export function ScallopDivider({ fill = '#fdf5e4', arches = 12, className = '' }) {
  const step = 1440 / arches;
  const q = step / 2;
  let d = `M0 64 L0 36 `;
  for (let i = 0; i < arches; i++) {
    const x = i * step;
    d += `Q ${x + q} -14 ${x + step} 36 `;
  }
  d += 'L1440 64 Z';
  const line = (() => {
    let p = 'M0 36 ';
    for (let i = 0; i < arches; i++) {
      const x = i * step;
      p += `Q ${x + q} -14 ${x + step} 36 `;
    }
    return p;
  })();

  return (
    <div className={`pointer-events-none w-full leading-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        className="block h-[34px] w-full sm:h-[52px]"
        focusable="false"
      >
        <path d={d} fill={fill} />
        <path d={line} fill="none" stroke="#d9a441" strokeWidth="2.4" vectorEffect="non-scaling-stroke" opacity="0.9" />
        <path d={line} fill="none" stroke="#f7d98c" strokeWidth="0.9" vectorEffect="non-scaling-stroke" opacity="0.7" transform="translate(0 5)" />
      </svg>
    </div>
  );
}

/** लघु स्वर्णिम अलंकरण-रेखा (दीप-संदेश आदि हेतु) */
export function Orbit({ className = '' }) {
  return (
    <svg viewBox="0 0 160 24" className={className} fill="none" aria-hidden="true" focusable="false">
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 12 H58" opacity="0.6" />
        <path d="M102 12 H152" opacity="0.6" />
        <path d="M66 12 C 70 4 78 4 80 12 C 78 20 70 20 66 12 Z" />
        <path d="M94 12 C 90 4 82 4 80 12 C 82 20 90 20 94 12 Z" />
        <circle cx="80" cy="12" r="2.2" fill="currentColor" stroke="none" />
        <circle cx="61" cy="12" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="99" cy="12" r="1.4" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

/** सजावटी पंखुड़ी-वलय (स्थिर SVG) */
export function LotusMark({ className = '' }) {
  return (
    <svg viewBox="0 0 64 40" className={className} fill="none" aria-hidden="true" focusable="false">
      <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M32 4 C 26 12 26 20 32 27 C 38 20 38 12 32 4 Z" />
        <path d="M30 25 C 21 18 16 11 16 4 C 24 8 29 15 30 25 Z" />
        <path d="M34 25 C 43 18 48 11 48 4 C 40 8 35 15 34 25 Z" />
        <path d="M26 28 C 17 25 10 19 7 12 C 16 13 23 18 26 28 Z" />
        <path d="M38 28 C 47 25 54 19 57 12 C 48 13 41 18 38 28 Z" />
        <path d="M6 33 C 20 37 44 37 58 33" strokeWidth="1.6" />
      </g>
    </svg>
  );
}
