/**
 * मेरीगोल्ड (गेंदा) एवं गुलाब की माला — दोहराने योग्य SVG टाइल (600×180)
 * CSS background (repeat-x) के रूप में प्रयोग होती है, जिससे DOM हल्का रहता है।
 */

const f = (n) => Number(n.toFixed(1));

function flowerSymbol(id, cols, petals = 10, outerR = 15) {
  let s = `<g id="${id}">`;
  s += `<circle r="${outerR}" fill="${cols.deep}"/>`;
  for (let i = 0; i < petals; i++) {
    const a = (i * 360) / petals;
    s += `<circle cx="0" cy="${-outerR * 0.68}" r="${f(outerR * 0.36)}" fill="${i % 2 ? cols.petal : cols.petal2}" transform="rotate(${f(a)})"/>`;
  }
  s += `<circle r="${f(outerR * 0.56)}" fill="${cols.mid}"/>`;
  for (let i = 0; i < 6; i++) {
    const a = (i * 60) + 30;
    s += `<circle cx="0" cy="${-outerR * 0.34}" r="${f(outerR * 0.2)}" fill="${cols.petal}" transform="rotate(${a})"/>`;
  }
  s += `<circle r="${f(outerR * 0.24)}" fill="${cols.center}"/>`;
  s += '</g>';
  return s;
}

function buildGarlandSvg() {
  const defs = [
    flowerSymbol('m1', { deep: '#b93a0c', petal: '#fb923c', petal2: '#f97316', mid: '#f59e0b', center: '#fcd34d' }),
    flowerSymbol('m2', { deep: '#c2570a', petal: '#fbbf24', petal2: '#f59e0b', mid: '#f97316', center: '#fde68a' }),
    flowerSymbol('m3', { deep: '#9a3412', petal: '#fdba74', petal2: '#fb923c', mid: '#ea580c', center: '#fcd34d' }),
    flowerSymbol('rose', { deep: '#9f1239', petal: '#fb7185', petal2: '#f43f5e', mid: '#be123c', center: '#fda4af' }, 8, 13),
    `<g id="leaf"><path d="M-13 0 C -7 -8 7 -8 13 0 C 7 8 -7 8 -13 0 Z" fill="#5b7f1f"/><path d="M-11 0 H 11" stroke="#9fbf4a" stroke-width="1.1" opacity=".7"/></g>`,
  ].join('');

  // स्वैग-वक्र: (0,4) → (600,4), नियंत्रण बिंदु नीचे — माला की झूलती डोरी
  const P = [
    [0, 4],
    [150, 168],
    [450, 168],
    [600, 4],
  ];
  const bez = (t) => {
    const u = 1 - t;
    const x = u * u * u * P[0][0] + 3 * u * u * t * P[1][0] + 3 * u * t * t * P[2][0] + t * t * t * P[3][0];
    const y = u * u * u * P[0][1] + 3 * u * u * t * P[1][1] + 3 * u * t * t * P[2][1] + t * t * t * P[3][1];
    return [x, y];
  };

  const parts = [];
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 180" width="600" height="180"><defs>${defs}</defs>`);
  // स्वर्णिम डोरी
  parts.push('<path d="M0 4 C 150 168 450 168 600 4" fill="none" stroke="#d9a441" stroke-width="2.2" opacity=".8"/>');
  parts.push('<path d="M0 9 C 150 173 450 173 600 9" fill="none" stroke="#7a4a14" stroke-width="1" opacity=".5"/>');

  // मेरीगोल्ड की मुख्य लड़ी
  const N = 21;
  const flowerIds = ['m1', 'm2', 'm1', 'm3', 'm2'];
  const sizes = [1.0, 0.86, 1.08, 0.9, 1.02, 0.84];
  for (let i = 0; i < N; i++) {
    const t = 0.035 + (i * (0.93 / (N - 1)));
    const [x, y] = bez(t);
    const sym = flowerIds[i % flowerIds.length];
    const sc = sizes[i % sizes.length];
    const rot = (i * 47) % 360;
    const yy = y + 8 + (i % 2 ? -2.5 : 2.5);
    parts.push(`<use href="#${sym}" transform="translate(${f(x)} ${f(yy)}) rotate(${rot}) scale(${sc})"/>`);
  }

  // बीच-बीच में गुलाब, पत्तियाँ एवं कलियाँ
  for (let i = 0; i < N - 1; i++) {
    const t = 0.035 + ((i + 0.5) * (0.93 / (N - 1)));
    const [x, y] = bez(t);
    if (i % 3 === 1) {
      parts.push(`<use href="#rose" transform="translate(${f(x)} ${f(y + 18)}) rotate(${(i * 31) % 360}) scale(${i % 2 ? 0.95 : 0.82})"/>`);
      parts.push(`<use href="#leaf" transform="translate(${f(x - 13)} ${f(y + 14)}) rotate(-140) scale(.62)"/>`);
    }
    if (i % 2 === 0) {
      parts.push(`<use href="#leaf" transform="translate(${f(x - 9)} ${f(y + 1)}) rotate(${i % 4 === 0 ? -42 : -138}) scale(.7)"/>`);
      parts.push(`<use href="#leaf" transform="translate(${f(x + 9)} ${f(y + 2)}) rotate(${i % 4 === 0 ? 42 : 138}) scale(.66)"/>`);
    }
  }

  // मध्य में लटकता छोटा गुच्छा
  parts.push('<path d="M300 132 V 156" stroke="#d9a441" stroke-width="2" opacity=".85"/>');
  parts.push('<use href="#leaf" transform="translate(291 152) rotate(-150) scale(.6)"/>');
  parts.push('<use href="#leaf" transform="translate(309 152) rotate(150) scale(.6)"/>');
  parts.push('<use href="#m2" transform="translate(300 168) rotate(20) scale(.82)"/>');
  parts.push('</svg>');
  return parts.join('');
}

const uriCache = {};
export function garlandUri() {
  if (!uriCache.g) {
    uriCache.g = `url("data:image/svg+xml,${encodeURIComponent(buildGarlandSvg())}")`;
  }
  return uriCache.g;
}
