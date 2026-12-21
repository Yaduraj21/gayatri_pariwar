import { DoorOpen, Heart } from 'lucide-react';
import { EVENT } from '../../data/event';
import { mandalaChakra } from '../../lib/mandala';
import Diya from '../art/Diya';
import { LotusMark, OmEmblem, OrnamentDivider } from '../art/Ornaments';
import Reveal from '../ui/Reveal';

const M_BG = mandalaChakra({ color: '#e9bd6a' });

/** समापन — अनेक जलते दीप, कमल-पंक्ति, पुष्प-वर्षा एवं हृदय से धन्यवाद */
export default function ClosingSection({ onReplay }) {
  return (
    <footer
      className="bg-night-warm paper-grain relative isolate overflow-hidden text-ivory-50"
      aria-labelledby="closing-heading"
    >
      {/* पृष्ठभूमि */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 flex items-end justify-center">
          <div
            className="mandala-bg mandala-rot aspect-square w-[min(980px,170vw)] opacity-[0.13]"
            style={{ backgroundImage: M_BG, position: 'relative', marginBottom: '-24%' }}
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(700px 480px at 50% 96%, rgba(255,160,52,0.42), transparent 72%), radial-gradient(520px 360px at 50% 0%, rgba(207,154,60,0.16), transparent 72%)',
          }}
        />
      </div>

      {/* ऊपरी स्वर्णिम रेखा */}
      <div className="relative z-10 mx-auto h-px w-full max-w-5xl bg-gradient-to-r from-transparent via-gold-400/70 to-transparent" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-4 pb-10 pt-12 text-center sm:px-6 sm:pb-12 sm:pt-16">
        <Reveal className="flex flex-col items-center" y={24}>
          <div className="float-soft">
            <OmEmblem size={66} />
          </div>
          <p className="mt-4 font-tiro text-[1.08rem] leading-relaxed text-gold-200 sm:text-2xl">
            {EVENT.invocation}
          </p>
        </Reveal>

        <Reveal className="mt-7 flex w-full flex-col items-center sm:mt-9" stagger={0.12} y={26}>
          <h2
            id="closing-heading"
            className="text-gold-gradient heading-shadow-dark font-serif font-extrabold leading-[1.35]"
            style={{ fontSize: 'clamp(1.62rem, 6.6vw, 3.05rem)', textWrap: 'balance' }}
          >
            {EVENT.closing.line1}
          </h2>
          <p className="mt-2.5 max-w-2xl font-tiro text-[1.2rem] leading-relaxed text-ivory-100/95 sm:text-[1.55rem]">
            {EVENT.closing.line2}
          </p>
        </Reveal>

        {/* दीप-पंक्ति */}
        <Reveal
          className="mt-6 flex w-full max-w-2xl items-end justify-center gap-0 sm:mt-8 sm:gap-2"
          stagger={0.1}
          y={22}
          duration={1}
        >
          <div className="w-[21%] max-w-[110px] opacity-90 sm:max-w-[128px]" aria-hidden="true">
            <Diya lit className="h-auto w-full" />
          </div>
          <div className="w-[24%] max-w-[128px] opacity-95 sm:max-w-[152px]" aria-hidden="true">
            <Diya lit className="h-auto w-full" />
          </div>
          <div className="w-[31%] max-w-[168px] sm:max-w-[196px]" aria-hidden="true">
            <Diya lit className="h-auto w-full" />
          </div>
          <div className="w-[24%] max-w-[128px] opacity-95 sm:max-w-[152px]" aria-hidden="true">
            <Diya lit className="h-auto w-full" />
          </div>
          <div className="w-[21%] max-w-[110px] opacity-90 sm:max-w-[128px]" aria-hidden="true">
            <Diya lit className="h-auto w-full" />
          </div>
        </Reveal>

        <Reveal className="mt-7 flex flex-col items-center sm:mt-9" y={22}>
          <OrnamentDivider className="text-gold-400" width={360} />
          <p className="gold-shimmer heading-shadow-dark mt-[calc(0.5rem_-_0.3em)] font-serif font-extrabold leading-snug" style={{ fontSize: 'clamp(1.6rem, 6.4vw, 2.9rem)' }}>
            {EVENT.closing.jai}
          </p>
          <p className="mt-2 font-serif text-lg font-semibold text-saffron-200 sm:text-2xl">
            {EVENT.closing.thanks}
          </p>
        </Reveal>

        {/* कमल-पंक्ति */}
        <div
          className="relative z-10 mt-8 flex w-full items-end justify-center gap-1 text-gold-300/80 sm:mt-10 sm:gap-3"
          aria-hidden="true"
        >
          <LotusMark className="h-7 w-12 opacity-60 sm:h-9 sm:w-16" />
          <LotusMark className="h-9 w-16 opacity-75 sm:h-11 sm:w-20" />
          <LotusMark className="h-11 w-20 text-gold-200 sm:h-14 sm:w-24" />
          <LotusMark className="h-9 w-16 opacity-75 sm:h-11 sm:w-20" />
          <LotusMark className="h-7 w-12 opacity-60 sm:h-9 sm:w-16" />
        </div>
      </div>

      {/* पाद-टिप्पणी */}
      <div className="relative z-10 border-t border-gold-500/25 bg-maroon-950/50">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-3 px-4 py-6 text-center sm:px-6">
          <p className="font-sans text-[0.88rem] font-medium leading-relaxed text-gold-100/85 sm:text-[0.95rem]">
            {EVENT.ui.footerLine}
          </p>
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-gold-400/55 bg-maroon-900/60 px-5 py-2 font-sans text-sm font-semibold text-gold-100 transition hover:border-gold-200 hover:bg-maroon-800/70 hover:text-white sm:text-[0.95rem]"
          >
            <DoorOpen size={18} aria-hidden="true" />
            <span>{EVENT.ui.replayGate}</span>
          </button>
          <p className="inline-flex flex-wrap items-center justify-center gap-1.5 font-sans text-[0.8rem] text-ivory-100/70">
            <span>श्रद्धा एवं स्नेह के साथ</span>
            <Heart size={13} className="text-vermilion-400" aria-hidden="true" />
            <span>{EVENT.invocation}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
