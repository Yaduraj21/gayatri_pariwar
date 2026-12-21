import { EVENT, EVENT_START, EVENT_END } from '../data/event';

/** Date → Google Calendar / ICS प्रारूप (UTC): 20261227T033000Z */
function toUtcCompact(date) {
  return date
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z');
}

/** Google Calendar में आयोजन जोड़ने का लिंक */
export function buildGoogleCalendarUrl() {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: EVENT.title,
    dates: `${toUtcCompact(EVENT_START)}/${toUtcCompact(EVENT_END)}`,
    details: `${EVENT.occasion}\n\n${EVENT.ui.calendarEventDetails}`,
    location: EVENT.venue.full,
    ctz: EVENT.timezone,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/** .ics फ़ाइल की सामग्री (Apple Calendar / Outlook / अन्य ऐप के लिए) */
export function buildIcsContent() {
  const stamp = toUtcCompact(new Date());
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Gayatri Mahayajna 2026//Digital Invitation//HI',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${EVENT.id}@sarkanda-bilaspur`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${toUtcCompact(EVENT_START)}`,
    `DTEND:${toUtcCompact(EVENT_END)}`,
    `SUMMARY:${EVENT.title}`,
    `LOCATION:${EVENT.venue.full}`,
    `DESCRIPTION:${EVENT.ui.calendarEventDetails}`,
    'BEGIN:VALARM',
    'TRIGGER:-PT60M',
    'ACTION:DISPLAY',
    `DESCRIPTION:${EVENT.title} — एक घंटे में प्रारंभ`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return lines.join('\r\n');
}

/** .ics फ़ाइल डाउनलोड कराएँ */
export function downloadIcs() {
  const blob = new Blob([buildIcsContent()], {
    type: 'text/calendar;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'gayatri-mahayajna-2026.ics';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
