import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CalendarClock,
  ChevronLeft,
  Flame,
  Flower2,
  Home,
  Hourglass,
  MapPin,
  ScrollText,
  Share2,
  Users,
  X,
} from 'lucide-react';
import { EVENT } from '../../data/event';

const ICONS = {
  home: Home,
  mantra: Flower2,
  invitation: ScrollText,
  countdown: Hourglass,
  schedule: CalendarClock,
  diya: Flame,
  venue: MapPin,
  organizers: Users,
  share: Share2,
};

/** सुविधाजनक सूची — बड़े स्पर्श-क्षेत्र, वरिष्ठजनों के लिए सरल नेविगेशन */
export default function MenuSheet({ open, onClose }) {
  const closeRef = useRef(null);
  const restoreRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    restoreRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = window.setTimeout(() => closeRef.current?.focus(), 60);
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      const el = restoreRef.current;
      if (el && typeof el.focus === 'function') el.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          <button
            type="button"
            aria-label={EVENT.ui.closeMenu}
            tabIndex={-1}
            onClick={onClose}
            className="absolute inset-0 h-full w-full cursor-default bg-maroon-950/75 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={EVENT.ui.menuTitle}
            initial={{ y: 48, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 36, opacity: 0 }}
            transition={{ type: 'spring', damping: 30, stiffness: 320 }}
            className="absolute inset-x-0 bottom-0 max-h-[88dvh] overflow-y-auto overscroll-contain rounded-t-[28px] border-t-2 border-gold-400 bg-ivory-50 px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.7)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[25rem] sm:rounded-[26px] sm:border-2 sm:px-5 sm:pb-5"
          >
            <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-gold-600/40 sm:hidden" aria-hidden="true" />
            <div className="mb-2 flex items-center justify-between gap-3">
              <h2 className="font-serif text-xl font-bold text-maroon-900">{EVENT.ui.menuTitle}</h2>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label={EVENT.ui.closeMenu}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-maroon-700/25 bg-white px-4 py-2 font-sans text-sm font-semibold text-maroon-900 transition hover:border-maroon-700/60 hover:bg-ivory-100"
              >
                <X size={18} aria-hidden="true" />
                <span>बंद करें</span>
              </button>
            </div>

            <nav aria-label={EVENT.ui.menuTitle}>
              <ul className="grid grid-cols-1 gap-1.5">
                {EVENT.navigation.map((item) => {
                  const Icon = ICONS[item.id] || Flower2;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={onClose}
                        className="flex min-h-[3.2rem] items-center gap-3 rounded-2xl border border-gold-500/30 bg-gradient-to-b from-white to-ivory-100 px-4 py-2.5 font-serif text-[1.06rem] font-semibold text-maroon-900 transition hover:border-gold-500/70 hover:bg-ivory-100"
                      >
                        <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full border border-gold-500/60 bg-maroon-900 text-gold-200">
                          <Icon size={18} strokeWidth={1.9} aria-hidden="true" />
                        </span>
                        <span className="flex-1">{item.label}</span>
                        <ChevronLeft size={18} className="rotate-180 text-gold-600" aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <p className="mt-3 text-center font-tiro text-base leading-relaxed text-maroon-800/80">
              ॥ ॐ श्री गायत्र्यै नमः ॥
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
