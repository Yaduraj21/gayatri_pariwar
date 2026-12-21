import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { EVENT } from '../../data/event';

/** ऊपर जाएँ — स्क्रॉल करने पर प्रकट */
export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={EVENT.ui.backToTop}
      title={EVENT.ui.backToTop}
      className={`fixed right-5 z-[81] flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/70 bg-maroon-950/90 text-gold-100 shadow-lg backdrop-blur-sm transition-all duration-300 hover:border-gold-200 hover:text-white sm:right-7 ${
        show ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
      style={{ bottom: 'calc(max(0.65rem, env(safe-area-inset-bottom)) + 4rem)' }}
      tabIndex={show ? 0 : -1}
    >
      <ArrowUp size={20} aria-hidden="true" />
    </button>
  );
}
