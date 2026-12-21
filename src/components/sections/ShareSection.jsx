import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, Link2, MessageCircleHeart, Send, Share2, TriangleAlert } from 'lucide-react';
import { EVENT } from '../../data/event';
import { buildShareMessage, buildWhatsAppUrl, copyText, getLiveUrl } from '../../lib/share';
import { mandalaChakra, mandalaStar } from '../../lib/mandala';
import { OrnamentDivider, ScallopDivider } from '../art/Ornaments';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';

const M_BG = mandalaChakra({ color: '#e9bd6a' });
const M_SIDE = mandalaStar({ color: '#e9bd6a' });

/** WhatsApp आइकन (ल्यूसिड के अतिरिक्त, ब्रांड-पहचान हेतु) */
function WhatsAppGlyph({ size = 22, className = '' }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M16.04 3.2c-7.06 0-12.8 5.72-12.8 12.77 0 2.25.59 4.45 1.7 6.39L3.2 28.8l6.63-1.73a12.8 12.8 0 0 0 6.2 1.58h.01c7.05 0 12.79-5.72 12.79-12.77 0-3.41-1.33-6.62-3.75-9.03a12.7 12.7 0 0 0-9.04-3.65Zm0 23.36h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-3.94 1.03 1.05-3.83-.25-.4a10.6 10.6 0 0 1-1.63-5.66c0-5.88 4.79-10.66 10.68-10.66 2.85 0 5.52 1.11 7.53 3.12a10.57 10.57 0 0 1 3.12 7.54c0 5.88-4.79 10.57-10.76 10.57Zm5.86-7.99c-.32-.16-1.9-.94-2.19-1.04-.3-.11-.51-.16-.73.16-.21.32-.84 1.04-1.03 1.25-.19.22-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.6-1.9-1.79-2.23-.19-.32-.02-.5.14-.66.14-.14.32-.38.48-.56.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.86.4-.29.32-1.12 1.1-1.12 2.68 0 1.58 1.15 3.11 1.31 3.32.16.21 2.27 3.46 5.5 4.86.77.33 1.37.53 1.84.68.77.24 1.48.21 2.03.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.39.19-1.53-.08-.13-.29-.21-.61-.37Z" />
    </svg>
  );
}

export default function ShareSection() {
  const [status, setStatus] = useState('idle'); // idle | copied | failed
  const timerRef = useRef(null);
  const url = useMemo(() => getLiveUrl(), []);
  const [waUrl, setWaUrl] = useState(() => buildWhatsAppUrl());

  useEffect(() => {
    // live URL (यदि पृष्ठ किसी अन्य origin/path पर खुला हो तो भी सही लिंक)
    setWaUrl(buildWhatsAppUrl(url));
  }, [url]);

  const message = useMemo(() => buildShareMessage(url), [url]);

  const onCopy = useCallback(async () => {
    const ok = await copyText(url);
    setStatus(ok ? 'copied' : 'failed');
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setStatus('idle'), 3400);
  }, [url]);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  return (
    <section
      id="share"
      className="bg-night paper-grain relative overflow-hidden py-16 text-ivory-50 sm:py-24"
      aria-labelledby="share-heading"
    >
      {/* पृष्ठभूमि */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="mandala-bg mandala-rot aspect-square w-[min(900px,160vw)] opacity-[0.13]"
            style={{ backgroundImage: M_BG, position: 'relative' }}
          />
        </div>
        <div className="absolute -right-[22%] top-[8%] w-[min(460px,74vw)]">
          <div
            className="mandala-bg mandala-rot-rev aspect-square w-full opacity-[0.12]"
            style={{ backgroundImage: M_SIDE, position: 'relative' }}
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(720px 460px at 50% 8%, rgba(255,168,66,0.26), transparent 70%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-3xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            kicker="॥ साझा करें ॥"
            title={EVENT.share.heading}
            tone="dark"
          >
            <span id="share-heading" className="sr-only">
              {EVENT.share.heading}
            </span>
          </SectionHeading>
          <p className="mx-auto mt-3 max-w-xl text-center font-tiro text-[1.08rem] leading-relaxed text-ivory-100/90 sm:text-xl">
            {EVENT.share.subheading}
          </p>
        </Reveal>

        <Reveal className="mt-8 sm:mt-10" y={30} duration={0.95}>
          <div className="time-frame">
            <div className="time-frame-inner px-4 py-6 sm:px-8 sm:py-8">
              {/* मुख्य साझा-बटन */}
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg w-full !text-[1.08rem] sm:!text-[1.18rem]"
                aria-label={`${EVENT.share.buttonLabel} — WhatsApp में खोलें`}
              >
                <WhatsAppGlyph size={25} />
                <span>{EVENT.share.buttonLabel}</span>
                <Send size={19} className="opacity-80" aria-hidden="true" />
              </a>

              {/* लिंक कॉपी */}
              <div className="mt-4">
                <label
                  htmlFor="invite-live-link"
                  className="flex items-center justify-center gap-1.5 font-sans text-[0.85rem] font-semibold tracking-wide text-gold-200"
                >
                  <Link2 size={15} aria-hidden="true" />
                  <span>आमंत्रण लिंक</span>
                </label>
                <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                  <input
                    id="invite-live-link"
                    type="text"
                    readOnly
                    value={url}
                    onFocus={(e) => e.currentTarget.select()}
                    className="min-h-[3.1rem] w-full flex-1 select-all rounded-full border border-gold-400/50 bg-maroon-950/70 px-5 py-2 text-center font-sans text-[0.92rem] text-ivory-50 outline-none placeholder:text-ivory-100/50 focus:border-gold-200 sm:text-left"
                    aria-label="आमंत्रण का लिंक"
                  />
                  <button
                    type="button"
                    onClick={onCopy}
                    className="btn btn-gold min-h-[3.1rem] w-full flex-none !px-6 !text-[1rem] sm:w-auto"
                  >
                    {status === 'copied' ? (
                      <Check size={20} strokeWidth={2.4} aria-hidden="true" />
                    ) : (
                      <Copy size={19} strokeWidth={2.2} aria-hidden="true" />
                    )}
                    <span>{status === 'copied' ? EVENT.share.copiedLabel : EVENT.share.copyLabel}</span>
                  </button>
                </div>
                <p className="sr-only" role="status" aria-live="polite">
                  {status === 'copied'
                    ? EVENT.share.copiedLabel
                    : status === 'failed'
                      ? EVENT.share.copyFailedLabel
                      : ''}
                </p>
                {status === 'failed' && (
                  <p className="mt-2 flex items-start justify-center gap-1.5 text-center font-sans text-sm leading-relaxed text-saffron-200">
                    <TriangleAlert size={16} className="mt-0.5 flex-none" aria-hidden="true" />
                    <span>{EVENT.share.copyFailedLabel}</span>
                  </p>
                )}
              </div>

              {/* संदेश की झलक */}
              <div className="mt-6">
                <p className="flex items-center justify-center gap-2 font-sans text-[0.85rem] font-semibold tracking-wide text-gold-200">
                  <MessageCircleHeart size={16} aria-hidden="true" />
                  <span>{EVENT.share.previewLabel}</span>
                </p>
                <div className="mt-2.5 rounded-2xl border border-gold-400/35 bg-[#1c0508]/80 px-4 py-4 text-left shadow-[inset_0_0_0_1px_rgba(34,5,9,0.8)] sm:px-5">
                  <pre className="whitespace-pre-wrap break-words font-sans text-[0.92rem] leading-[1.85] text-ivory-100/95 sm:text-[0.98rem]">
                    {message}
                  </pre>
                </div>
              </div>

              <OrnamentDivider className="mt-5 text-gold-400" width={300} />
              <p className="mt-1 flex items-center justify-center gap-2 text-center font-sans text-[0.86rem] text-ivory-100/85 sm:text-[0.92rem]">
                <Share2 size={15} className="flex-none text-gold-300" aria-hidden="true" />
                <span>एक स्पर्श में WhatsApp, SMS अथवा किसी भी ऐप से साझा करें।</span>
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      {/* स्थानीय सूचना-पट्ट (toast) */}
      <AnimatePresence>
        {status === 'copied' && (
          <motion.div
            key="toast"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-[max(5.2rem,calc(env(safe-area-inset-bottom)+5rem))] z-[110] flex justify-center px-4"
          >
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-gold-200 bg-gradient-to-b from-gold-200 via-gold-300 to-gold-500 px-5 py-2.5 font-sans text-[0.98rem] font-bold text-maroon-950 shadow-[0_18px_36px_-12px_rgba(0,0,0,0.8)]">
              <Check size={19} strokeWidth={2.6} aria-hidden="true" />
              <span>{EVENT.share.copiedLabel}</span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute inset-x-0 bottom-0 z-10">
        <ScallopDivider fill="#260609" />
      </div>
    </section>
  );
}
