import { useEffect, useState } from 'react';
import { Menu, Share2 } from 'lucide-react';
import { EVENT } from '../../data/event';
import { buildWhatsAppUrl } from '../../lib/share';
import { OmEmblem } from '../art/Ornaments';

const DESKTOP_IDS = ['mantra', 'invitation', 'countdown', 'schedule', 'venue'];

/** ऊपरी पट्टी — केवल द्वार खुलने के बाद सक्रिय; स्क्रॉल पर मैरून रंग में सिमट जाती है */
export default function TopBar({ onOpenMenu, menuOpen }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = DESKTOP_IDS.map((id) => EVENT.navigation.find((n) => n.id === id)).filter(Boolean);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[80] transition-[background-color,box-shadow,border-color] duration-500 ${
        scrolled || menuOpen
          ? 'border-b border-gold-500/35 bg-maroon-950/95 shadow-[0_10px_30px_-14px_rgba(0,0,0,0.7)] backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-maroon-950/85 via-maroon-950/35 to-transparent'
      }`}
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
    >
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6">
        <a
          href="#home"
          className="flex min-h-11 min-w-0 items-center gap-2.5 rounded-lg"
          aria-label="मुख्य आमंत्रण पर जाएँ"
        >
          <OmEmblem size={36} glow={false} />
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-sans text-[0.64rem] font-medium text-gold-300 sm:text-[0.72rem]">
              ॥ श्री गायत्र्यै नमः ॥
            </span>
            <span className="block truncate font-serif text-[0.95rem] font-bold leading-snug text-ivory-50 sm:text-[1.05rem]">
              {EVENT.title}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="मुख्य अनुभाग">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="rounded-full px-3 py-2 font-sans text-[0.95rem] font-medium text-ivory-100/85 transition hover:bg-gold-400/15 hover:text-gold-100"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-none items-center gap-2">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-gold hidden !min-h-11 !px-4 !py-2 !text-sm xl:inline-flex"
          >
            <Share2 size={17} aria-hidden="true" />
            <span>{EVENT.ui.shareTopbar}</span>
          </a>
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="आमंत्रण की सूची खोलें"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-gold-400/55 bg-maroon-900/70 px-4 py-2 font-sans text-sm font-semibold text-gold-100 transition hover:border-gold-200 hover:bg-maroon-800/80 sm:text-[0.95rem]"
          >
            <Menu size={19} aria-hidden="true" />
            <span>{EVENT.ui.menuLabel}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
