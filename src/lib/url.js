/**
 * सार्वजनिक फ़ाइलों के path में base URL (जैसे GitHub Pages का sub-path) जोड़ें।
 * उदा. withBase('/images/ma-gayatri.jpg') → '/repo/images/ma-gayatri.jpg'
 */
export function withBase(path) {
  if (!path) return path;
  if (/^(https?:|data:|blob:)/i.test(path)) return path;
  const base = (import.meta.env && import.meta.env.BASE_URL) || '/';
  const cleanBase = base.endsWith('/') ? base.slice(0, -1) : base;
  return `${cleanBase}/${String(path).replace(/^\//, '')}`;
}

export default withBase;
