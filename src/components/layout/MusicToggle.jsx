import { Music2, VolumeX } from 'lucide-react';
import { EVENT } from '../../data/event';
import { useAudio } from '../../audio/AudioProvider';

/** तैरता संगीत-बटन — कभी भी संगीत बंद/चालू करें (पहले स्वतः कभी नहीं बजता) */
export default function MusicToggle() {
  const { enabled, playing, toggle } = useAudio();
  const on = enabled && playing;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? EVENT.ui.musicOnAria : EVENT.ui.musicOffAria}
      title={on ? EVENT.ui.musicOnAria : EVENT.ui.musicOffAria}
      className={`fixed right-4 z-[82] inline-flex h-[3.15rem] w-[3.15rem] items-center justify-center gap-2 rounded-full border-2 p-0 font-sans text-sm font-bold shadow-[0_14px_30px_-10px_rgba(0,0,0,0.65)] transition-all duration-300 sm:right-6 sm:h-auto sm:w-auto sm:min-h-[3.1rem] sm:px-5 sm:py-2 sm:text-base ${
        on
          ? 'border-gold-200 bg-gradient-to-b from-gold-200 via-gold-400 to-gold-600 text-maroon-950'
          : 'border-gold-400/70 bg-maroon-900/95 text-gold-100 hover:border-gold-200'
      }`}
      style={{ bottom: 'max(0.65rem, env(safe-area-inset-bottom))' }}
    >
      {on ? (
        <>
          <Music2 size={21} strokeWidth={2.2} aria-hidden="true" />
          <span className="hidden sm:inline">संगीत</span>
          <span className="eq" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
        </>
      ) : (
        <>
          <VolumeX size={21} strokeWidth={2.2} aria-hidden="true" />
          <span className="hidden sm:inline">संगीत</span>
        </>
      )}
      <span className="sr-only">
        {on ? `${EVENT.ui.musicLabelOn} — ${EVENT.ui.musicOnAria}` : `${EVENT.ui.musicLabelOff} — ${EVENT.ui.musicOffAria}`}
      </span>
    </button>
  );
}
