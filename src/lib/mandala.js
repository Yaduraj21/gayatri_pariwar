/**
 * हल्के, तेज़-गति वाले अलंकृत मंडल — SVG से बनकर data-URI के रूप में
 * CSS background पर घूमते हैं (GPU-अनुकूल, DOM पर बोझ नहीं)।
 * सभी आकृतियाँ केन्द्र (200,200) से त्रिज्या के आधार पर बनाई जाती हैं।
 */

const f = (n) => Number(n.toFixed(2));

function svgWrap(inner, size = 400) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="${size}" height="${size}" fill="none">${inner}</svg>`;
}

function toUri(svg) {
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/**
 * ऊपर की ओर इशारा करने वाली पंखुड़ी — आधार त्रिज्या rBase पर, नोक rTip पर
 * (rTip > rBase)। मंडल के केन्द्र (200,200) के सापेक्ष।
 */
function radialPetal(rBase, rTip, halfW) {
  const cy = 200 - rBase;
  const tipR = rTip - rBase;
  const top = cy - tipR;
  return `M200 ${f(cy)} C${f(200 - halfW)} ${f(cy - tipR * 0.38)} ${f(200 - halfW * 0.72)} ${f(top + tipR * 0.1)} 200 ${f(top)} C${f(200 + halfW * 0.72)} ${f(top + tipR * 0.1)} ${f(200 + halfW)} ${f(cy - tipR * 0.38)} 200 ${f(cy)} Z`;
}

/** त्रिज्या r पर एक बिंदु (कोण डिग्री में, 0° = ऊपर) */
function polar(r, deg) {
  const a = (deg * Math.PI) / 180;
  return [f(200 + r * Math.sin(a)), f(200 - r * Math.cos(a))];
}

/**
 * lotus — 24 पंखुड़ियों वाला पारंपरिक मंडल
 */
export function mandalaLotus({ color = '#d9a441', size = 400 } = {}) {
  const parts = [];
  parts.push(`<g stroke="${color}" stroke-width="1.4" stroke-linecap="round">`);
  parts.push(`<circle cx="200" cy="200" r="196" stroke-width="1"/>`);
  parts.push(`<circle cx="200" cy="200" r="191" stroke-dasharray="1.5 6.5" stroke-width="2.6"/>`);
  parts.push(`<circle cx="200" cy="200" r="150"/>`);
  parts.push(`<circle cx="200" cy="200" r="112" stroke-width="1"/>`);
  parts.push(`<circle cx="200" cy="200" r="34"/>`);
  // बाहरी 24 पंखुड़ियाँ (r 150 → 186)
  for (let i = 0; i < 24; i++) {
    parts.push(
      `<g transform="rotate(${i * 15} 200 200)">` +
        `<path d="${radialPetal(150, 186, 10)}" stroke-width="1.4"/>` +
        `<path d="M200 170 L200 184" stroke-width="1" opacity=".7"/>` +
        `</g>`,
    );
  }
  // मध्य 16 पंखुड़ियाँ (r 112 → 150)
  for (let i = 0; i < 16; i++) {
    parts.push(
      `<g transform="rotate(${i * 22.5 + 11.25} 200 200)">` +
        `<path d="${radialPetal(112, 149, 11)}" stroke-width="1.5"/>` +
        `</g>`,
    );
  }
  // भीतरी 8 पंखुड़ियाँ (r 34 → 86)
  for (let i = 0; i < 8; i++) {
    parts.push(
      `<g transform="rotate(${i * 45} 200 200)">` +
        `<path d="${radialPetal(34, 88, 15)}" stroke-width="1.6"/>` +
        `<circle cx="200" cy="${f(200 - 70)}" r="1.8" fill="${color}" stroke="none"/>` +
        `</g>`,
    );
  }
  parts.push(`<circle cx="200" cy="200" r="9" fill="${color}" stroke="none"/>`);
  // बाहरी बिंदु
  for (let i = 0; i < 48; i++) {
    const [x, y] = polar(i % 2 === 0 ? 199 : 194, i * 7.5);
    parts.push(`<circle cx="${x}" cy="${y}" r="${i % 2 === 0 ? 1.7 : 1.1}" fill="${color}" stroke="none"/>`);
  }
  parts.push('</g>');
  return toUri(svgWrap(parts.join(''), size));
}

/**
 * star — 16-कोणीय ज्यामितीय मंडल (यन्त्र भाव)
 */
export function mandalaStar({ color = '#d9a441', size = 400 } = {}) {
  const parts = [];
  parts.push(`<g stroke="${color}" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round">`);
  parts.push(`<circle cx="200" cy="200" r="196"/>`);
  parts.push(`<circle cx="200" cy="200" r="186" stroke-dasharray="2 7" stroke-width="2.8"/>`);
  parts.push(`<circle cx="200" cy="200" r="128" stroke-width="1"/>`);
  parts.push(`<circle cx="200" cy="200" r="70"/>`);
  // आठ लंबी कीलें — 16-कोणीय तारा
  for (let i = 0; i < 8; i++) {
    parts.push(
      `<g transform="rotate(${i * 45} 200 200)">` +
        `<path d="M200 20 L222 200 L200 380 L178 200 Z" stroke-width="1.3"/>` +
        `<path d="M200 64 L212 200 L200 336 L188 200 Z" stroke-width="1" opacity=".8"/>` +
        `</g>`,
    );
  }
  // 16 पंखुड़ियाँ (r 128 → 170)
  for (let i = 0; i < 16; i++) {
    parts.push(
      `<g transform="rotate(${i * 22.5 + 11.25} 200 200)">` +
        `<path d="${radialPetal(128, 171, 12)}" stroke-width="1.4"/>` +
        `</g>`,
    );
  }
  // भीतरी 8 पंखुड़ियाँ (r 70 → 110)
  for (let i = 0; i < 8; i++) {
    parts.push(
      `<g transform="rotate(${i * 45} 200 200)">` +
        `<path d="${radialPetal(70, 112, 14)}" stroke-width="1.5"/>` +
        `</g>`,
    );
  }
  for (let i = 0; i < 32; i++) {
    const [x, y] = polar(178, i * 11.25);
    parts.push(`<circle cx="${x}" cy="${y}" r="2.2" fill="${color}" stroke="none"/>`);
  }
  parts.push(`<circle cx="200" cy="200" r="8" fill="${color}" stroke="none"/>`);
  parts.push('</g>');
  return toUri(svgWrap(parts.join(''), size));
}

/**
 * chakra — 24 तीलियों वाला सूर्य/चक्र मंडल
 */
export function mandalaChakra({ color = '#d9a441', size = 400 } = {}) {
  const parts = [];
  parts.push(`<g stroke="${color}" stroke-width="1.3" stroke-linecap="round">`);
  parts.push(`<circle cx="200" cy="200" r="196" stroke-width="1"/>`);
  parts.push(`<circle cx="200" cy="200" r="190" stroke-dasharray="3 5" stroke-width="2.2"/>`);
  parts.push(`<circle cx="200" cy="200" r="172"/>`);
  parts.push(`<circle cx="200" cy="200" r="140"/>`);
  parts.push(`<circle cx="200" cy="200" r="112" stroke-width="1"/>`);
  parts.push(`<circle cx="200" cy="200" r="58"/>`);
  parts.push(`<circle cx="200" cy="200" r="44" stroke-width="1"/>`);
  // 24 बड़ी पंखुड़ियाँ (r 140 → 170)
  for (let i = 0; i < 24; i++) {
    parts.push(
      `<g transform="rotate(${i * 15} 200 200)">` +
        `<path d="${radialPetal(140, 170, 9)}" stroke-width="1.3"/>` +
        `<circle cx="200" cy="22" r="2" fill="${color}" stroke="none"/>` +
        `</g>`,
    );
  }
  // 12 मध्य पंखुड़ियाँ (r 112 → 138)
  for (let i = 0; i < 12; i++) {
    parts.push(
      `<g transform="rotate(${i * 30 + 15} 200 200)">` +
        `<path d="${radialPetal(112, 138, 11)}" stroke-width="1.4"/>` +
        `</g>`,
    );
  }
  // 24 तीलियाँ (r 58 → 108)
  for (let i = 0; i < 24; i++) {
    parts.push(
      `<g transform="rotate(${i * 15} 200 200)">` +
        `<line x1="200" y1="92" x2="200" y2="142" stroke-width="1.5"/>` +
        `</g>`,
    );
  }
  // भीतरी 8 पंखुड़ियाँ (r 44 → 56) — कोमल
  for (let i = 0; i < 8; i++) {
    parts.push(
      `<g transform="rotate(${i * 45} 200 200)">` +
        `<path d="${radialPetal(40, 56, 7)}" stroke-width="1.2"/>` +
        `</g>`,
    );
  }
  parts.push(`<circle cx="200" cy="200" r="10" fill="${color}" stroke="none"/>`);
  parts.push('</g>');
  return toUri(svgWrap(parts.join(''), size));
}

/** पतला अलंकृत वृत्त-बॉर्डर (स्थिर सजावट हेतु) */
export function ringOrnament({ color = '#d9a441' } = {}) {
  const parts = [];
  parts.push(`<g stroke="${color}" stroke-width="1.5" stroke-linecap="round">`);
  parts.push(`<circle cx="200" cy="200" r="196" stroke-dasharray="1 9" stroke-width="3.2"/>`);
  parts.push(`<circle cx="200" cy="200" r="184"/>`);
  parts.push(`<circle cx="200" cy="200" r="174" stroke-width="0.8"/>`);
  for (let i = 0; i < 36; i++) {
    parts.push(
      `<g transform="rotate(${i * 10} 200 200)">` +
        `<path d="${radialPetal(172, 190, 5)}" fill="${color}" stroke="none"/>` +
        `</g>`,
    );
  }
  parts.push('</g>');
  return toUri(svgWrap(parts.join('')));
}
