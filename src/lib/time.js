/**
 * भारतीय मानक समय (Asia/Kolkata, UTC+05:30) से जुड़ी सहायक गणनाएँ।
 * IST में कोई DST नहीं होता, अतः निश्चित +05:30 offset पर्याप्त है।
 */
const IST_OFFSET_MS = 330 * 60 * 1000;

/** किसी भी Date का IST घंटा/मिनट/दिनांक निकालें */
export function getISTParts(date) {
  const shifted = new Date(date.getTime() + IST_OFFSET_MS);
  return {
    year: shifted.getUTCFullYear(),
    month: shifted.getUTCMonth() + 1,
    day: shifted.getUTCDate(),
    weekday: shifted.getUTCDay(),
    hours: shifted.getUTCHours(),
    minutes: shifted.getUTCMinutes(),
    seconds: shifted.getUTCSeconds(),
  };
}

/** IST दिनांक + मध्यरात्रि से मिनट → epoch ms */
export function istEpoch(year, month, day, minutesFromMidnight) {
  return (
    Date.UTC(year, month - 1, day, 0, 0, 0, 0) +
    minutesFromMidnight * 60 * 1000 -
    IST_OFFSET_MS
  );
}

/** पैडिंग सहित दो अंक */
export function pad2(n) {
  return String(Math.max(0, n)).padStart(2, '0');
}
