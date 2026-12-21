import { useEffect, useMemo, useState } from 'react';
import { EVENT, EVENT_START, EVENT_END } from '../data/event';
import { getISTParts, istEpoch } from '../lib/time';

const START_MS = EVENT_START.getTime();
const END_MS = EVENT_END.getTime();

/** आयोजन दिवस (IST) के अनुसार प्रत्येक कार्यक्रम का epoch-प्रारंभ व अंत */
const SCHEDULE_BOUNDS = EVENT.schedule.items.map((item) => {
  const p = getISTParts(EVENT_START);
  const start = istEpoch(p.year, p.month, p.day, item.startMin);
  const endMin = item.endMin ?? item.startMin;
  const end = istEpoch(p.year, p.month, p.day, endMin);
  return { item, start, end };
});

/**
 * किसी क्षण (epoch ms) के लिए काउंटडाउन/आयोजन-स्थिति की गणना
 * phase: 'before' | 'live' | 'ended'
 */
export function computeCountdown(nowMs) {
  if (nowMs < START_MS) {
    const diff = START_MS - nowMs;
    const totalSec = Math.floor(diff / 1000);
    return {
      phase: 'before',
      totalMs: diff,
      days: Math.floor(totalSec / 86400),
      hours: Math.floor((totalSec % 86400) / 3600),
      minutes: Math.floor((totalSec % 3600) / 60),
      seconds: totalSec % 60,
      current: null,
      next: null,
    };
  }
  if (nowMs < END_MS) {
    const current =
      SCHEDULE_BOUNDS.find((b) => nowMs >= b.start && nowMs < b.end)?.item ?? null;
    const next = SCHEDULE_BOUNDS.find((b) => b.start > nowMs)?.item ?? null;
    return { phase: 'live', current, next };
  }
  return { phase: 'ended', current: null, next: null };
}

/** हर 250ms पर अद्यतन होने वाला लाइव काउंटडाउन */
export function useCountdown() {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const tick = () => setNow(Date.now());
    const id = window.setInterval(tick, 250);
    const onVisible = () => tick();
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('focus', onVisible);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('focus', onVisible);
    };
  }, []);

  return useMemo(() => computeCountdown(now), [now]);
}
