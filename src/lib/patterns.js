/** द्वार-पटलों के लिए जाली (jaali) — दोहराने योग्य स्वर्णिम ज्यामितीय टाइल */
let cached = null;

export function jaaliUri() {
  if (cached) return cached;
  const c = '#e9bd6a';
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="112" height="112" viewBox="0 0 112 112">` +
    `<g fill="none" stroke="${c}" stroke-width="1.1" opacity="0.46">` +
    `<path d="M56 0 V112 M0 56 H112 M0 0 L112 112 M112 0 L0 112" opacity=".55"/>` +
    `<rect x="38" y="38" width="36" height="36"/>` +
    `<rect x="38" y="38" width="36" height="36" transform="rotate(45 56 56)"/>` +
    `<circle cx="56" cy="56" r="15"/>` +
    `<circle cx="56" cy="56" r="6"/>` +
    `<circle cx="0" cy="0" r="18"/><circle cx="112" cy="0" r="18"/><circle cx="0" cy="112" r="18"/><circle cx="112" cy="112" r="18"/>` +
    `<circle cx="0" cy="56" r="9"/><circle cx="112" cy="56" r="9"/><circle cx="56" cy="0" r="9"/><circle cx="56" cy="112" r="9"/>` +
    `<path d="M56 18 L66 32 L56 46 L46 32 Z"/><path d="M56 66 L66 80 L56 94 L46 80 Z"/>` +
    `<path d="M18 56 L32 46 L46 56 L32 66 Z"/><path d="M66 56 L80 46 L94 56 L80 66 Z"/>` +
    `</g>` +
    `<g fill="${c}" opacity=".62">` +
    `<circle cx="56" cy="56" r="2.6"/><circle cx="0" cy="0" r="2.6"/><circle cx="112" cy="0" r="2.6"/><circle cx="0" cy="112" r="2.6"/><circle cx="112" cy="112" r="2.6"/>` +
    `<circle cx="0" cy="56" r="2"/><circle cx="112" cy="56" r="2"/><circle cx="56" cy="0" r="2"/><circle cx="56" cy="112" r="2"/>` +
    `</g>` +
    `</svg>`;
  cached = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  return cached;
}
