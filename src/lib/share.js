import { EVENT } from '../data/event';

/** वर्तमान में खुले हुए invitation का स्वच्छ (clean) live URL */
export function getLiveUrl() {
  if (typeof window === 'undefined') return '';
  const { origin, pathname } = window.location;
  return `${origin}${pathname}`.replace(/index\.html$/i, '');
}

/** WhatsApp हेतु पूर्व-भरा संदेश (live URL सहित) */
export function buildShareMessage(url = getLiveUrl()) {
  return EVENT.share.message.replace('{url}', url);
}

/** WhatsApp share link (मोबाइल पर सीधे WhatsApp ऐप खोलता है) */
export function buildWhatsAppUrl(url = getLiveUrl()) {
  return `https://wa.me/?text=${encodeURIComponent(buildShareMessage(url))}`;
}

/** क्लिपबोर्ड पर कॉपी करें — पुराने ब्राउज़र के लिए fallback सहित */
export async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* नीचे fallback */
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}
