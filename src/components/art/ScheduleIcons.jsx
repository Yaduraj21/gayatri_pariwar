/**
 * कार्यक्रम-सूची के पारंपरिक चिह्न — सभी हस्तनिर्मित SVG (एकरूप रेखाएँ, currentColor)
 */
const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

const icons = {
  /* हवन कुण्ड */
  havan: (
    <>
      <path d="M4.5 15 H19.5 L16.8 21 H7.2 Z" {...base} />
      <path d="M3.5 18 H20.5" {...base} opacity=".55" />
      <path d="M12 3.2 C 14.4 6.2 15.3 8.3 13.7 10.7 C 13 11.7 12.5 12.3 12 13 C 11.5 12.3 11 11.7 10.3 10.7 C 8.7 8.3 9.6 6.2 12 3.2 Z" {...base} />
      <path d="M12 8.4 C 12.9 9.4 13 10.4 12.3 11.2" {...base} strokeWidth="1.2" />
      <path d="M8.6 15 C 8.6 16.3 10 17 12 17 C 14 17 15.4 16.3 15.4 15" {...base} strokeWidth="1.2" opacity=".7" />
    </>
  ),
  /* भोग-प्रसाद की थाली */
  prasad: (
    <>
      <path d="M2.8 15.2 H21.2 C 21.2 18.7 17.2 20.6 12 20.6 C 6.8 20.6 2.8 18.7 2.8 15.2 Z" {...base} />
      <path d="M7.2 15.2 C 7.2 11.8 8.4 9.4 10 8.6 C 10.8 8.2 12 8.2 12.8 8.7 C 14.3 9.6 15 11.8 15 15.2" {...base} />
      <circle cx="10.2" cy="10.5" r="1.5" {...base} strokeWidth="1.2" />
      <circle cx="13.4" cy="11.4" r="1.3" {...base} strokeWidth="1.2" />
      <path d="M8.8 6.2 C 8 5.2 9.6 4.4 8.8 3.2" {...base} strokeWidth="1.2" />
      <path d="M13.2 6.4 C 12.4 5.4 14 4.6 13.2 3.4" {...base} strokeWidth="1.2" />
    </>
  ),
  /* कमल */
  lotus: (
    <>
      <path d="M12 4 C 9.6 7 9.6 10.6 12 13.4 C 14.4 10.6 14.4 7 12 4 Z" {...base} />
      <path d="M10.7 13 C 8.2 10.4 6.4 8.2 6.2 5.4 C 9.2 6.6 11 9 10.7 13 Z" {...base} />
      <path d="M13.3 13 C 15.8 10.4 17.6 8.2 17.8 5.4 C 14.8 6.6 13 9 13.3 13 Z" {...base} />
      <path d="M9.6 14.6 C 6.6 14.2 4.2 12.8 2.8 10.4 C 6.2 10.4 8.6 12 9.6 14.6 Z" {...base} />
      <path d="M14.4 14.6 C 17.4 14.2 19.8 12.8 21.2 10.4 C 17.8 10.4 15.4 12 14.4 14.6 Z" {...base} />
      <path d="M4 17.6 C 8.4 19.6 15.6 19.6 20 17.6" {...base} />
      <path d="M12 13.6 V 16.4" {...base} strokeWidth="1.2" opacity=".7" />
    </>
  ),
  /* नमस्ते — जोड़े हुए हाथ */
  namaste: (
    <>
      <path d="M12 3 C 10.8 6 9.7 8.8 9.3 11.6 C 9 13.9 10.6 17 12 20.2 C 13.4 17 15 13.9 14.7 11.6 C 14.3 8.8 13.2 6 12 3 Z" {...base} />
      <path d="M9.3 11.8 C 7.5 10.4 6.1 9.2 5 7.8 C 4.3 9.9 4.8 12.5 6 14.6 C 7.2 16.7 9 18.8 12 20.2" {...base} />
      <path d="M14.7 11.8 C 16.5 10.4 17.9 9.2 19 7.8 C 19.7 9.9 19.2 12.5 18 14.6 C 16.8 16.7 15 18.8 12 20.2" {...base} />
      <path d="M12 8.2 V 16.2" {...base} strokeWidth="1.1" opacity=".65" />
    </>
  ),
  /* भजन — बाँसुरी */
  music: (
    <>
      <path d="M3.4 15.4 L20.2 6.6" {...base} strokeWidth="1.9" />
      <path d="M4.4 18.8 L21.6 9.8" {...base} strokeWidth="1.9" />
      <path d="M3.4 15.4 C 2.4 16.2 2.2 18.4 4.4 18.8" {...base} strokeWidth="1.4" />
      <path d="M20.2 6.6 C 20.9 5.8 21.8 5.4 22.6 5.2" {...base} strokeWidth="1.4" />
      <circle cx="8.6" cy="14.6" r="1" fill="currentColor" stroke="none" />
      <circle cx="12.4" cy="12.6" r="1" fill="currentColor" stroke="none" />
      <circle cx="16.2" cy="10.6" r="1" fill="currentColor" stroke="none" />
      <path d="M19.4 16.2 C 20.6 14.6 20.8 13.2 19.8 12.2 C 18.8 13.2 18.4 14.8 19.4 16.2 Z" {...base} strokeWidth="1.3" />
      <path d="M13.4 20.8 C 14.4 19.4 14.6 18.2 13.8 17.4 C 12.9 18.2 12.6 19.6 13.4 20.8 Z" {...base} strokeWidth="1.3" />
      <path d="M19.8 12.2 V 3.8 L 13.8 6.8 V 17.4" {...base} strokeWidth="1.3" />
    </>
  ),
  /* दीपयज्ञ — जलता दीपक */
  diya: (
    <>
      <path d="M2.8 14.6 C 4.8 18.8 8.2 20.6 12 20.6 C 15.8 20.6 19.2 18.8 21.2 14.6 C 17.6 16.4 6.4 16.4 2.8 14.6 Z" {...base} />
      <path d="M6 17.2 C 9 18.4 15 18.4 18 17.2" {...base} strokeWidth="1.1" opacity=".65" />
      <path d="M12 4.2 C 15 8 15.6 10.8 13.5 13 C 12.9 13.6 12.4 13.9 12 14.2 C 11.6 13.9 11.1 13.6 10.5 13 C 8.4 10.8 9 8 12 4.2 Z" {...base} />
      <path d="M12 10.6 C 12.9 11.7 13 12.7 12.3 13.5" {...base} strokeWidth="1.1" />
      <path d="M12 14.6 V 16.4" {...base} strokeWidth="1.6" />
    </>
  ),
  /* संध्या आरती — थाली में दीप */
  aarti: (
    <>
      <path d="M3.6 14.2 H20.4 C 20.4 18.4 16.8 21 12 21 C 7.2 21 3.6 18.4 3.6 14.2 Z" {...base} />
      <path d="M1.6 14.2 H22.4" {...base} />
      <path d="M8 14 C 8.8 12.4 15.2 12.4 16 14" {...base} strokeWidth="1.4" />
      <path d="M12 3 C 14.6 6.2 15.2 8.6 13.4 10.8 C 12.9 11.4 12.4 11.6 12 11.9 C 11.6 11.6 11.1 11.4 10.6 10.8 C 8.8 8.6 9.4 6.2 12 3 Z" {...base} />
      <path d="M12 8.4 C 12.8 9.3 12.9 10.2 12.3 10.9" {...base} strokeWidth="1.1" />
      <path d="M6.8 6.2 C 7.6 5 7.4 4 6.6 3.2" {...base} strokeWidth="1.1" opacity=".7" />
      <path d="M17.6 6.4 C 18.4 5.2 18.2 4.2 17.4 3.4" {...base} strokeWidth="1.1" opacity=".7" />
    </>
  ),
  /* प्रसाद वितरण — लड्डुओं से भरी थाली */
  'prasad-hand': (
    <>
      <path d="M2.6 16 H21.4 C 21.4 19 17.4 21 12 21 C 6.6 21 2.6 19 2.6 16 Z" {...base} />
      <circle cx="8.4" cy="13.2" r="2.7" {...base} />
      <circle cx="13" cy="12" r="2.9" {...base} />
      <circle cx="16.6" cy="13.8" r="2.2" {...base} />
      <circle cx="10.6" cy="9.4" r="2.4" {...base} />
      <path d="M8.6 12.8 l1.4 1.1 M13 11.4 l1.6 1.2 M10.6 9 l1.3 1" {...base} strokeWidth="1" opacity=".6" />
      <path d="M5 6.2 C 6.4 5.4 7.6 5.4 8.8 6.2" {...base} strokeWidth="1.1" opacity=".65" />
    </>
  ),
  /* समापन — शंख */
  conch: (
    <>
      <path d="M4.6 16.6 C 2.8 12.6 5 8.2 9.8 7.2 C 13.8 6.4 15.8 9 17.8 11 C 19.8 13 20.4 15.8 18.4 17.8 C 16.4 19.8 12 19.4 9 18.8 C 7.4 18.5 5.8 18 4.6 16.6 Z" {...base} />
      <path d="M9.6 11.2 C 11.8 10.6 13.4 12.2 12.8 14.2 C 12.3 15.8 10.6 15.8 10.2 14.6 C 9.9 13.6 10.8 13 11.6 13.4" {...base} strokeWidth="1.4" />
      <path d="M18 11 C 19.4 9.4 20.8 8 22 6.4" {...base} strokeWidth="1.8" />
      <path d="M17.4 12.4 C 19 11.4 20.4 10.4 21.6 9.6" {...base} strokeWidth="1.2" opacity=".65" />
      <path d="M6.4 11.2 C 7.6 9.4 9.4 8.4 11.2 8.2" {...base} strokeWidth="1.1" opacity=".6" />
    </>
  ),
};

export default function ScheduleIcon({ name, className = '', size = 28 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {icons[name] || icons.lotus}
    </svg>
  );
}
