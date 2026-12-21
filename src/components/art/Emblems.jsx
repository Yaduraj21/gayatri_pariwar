/** आयोजक-पटल के लघु पारंपरिक चिह्न — कमल एवं कलश */
export function LotusEmblem({ className = '' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true" focusable="false">
      <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 8 C 20.5 13 20.5 18.5 24 23 C 27.5 18.5 27.5 13 24 8 Z" />
        <path d="M22 22 C 17.5 18 14.5 14 14 9.5 C 19 11.5 22 15.5 22 22 Z" />
        <path d="M26 22 C 30.5 18 33.5 14 34 9.5 C 29 11.5 26 15.5 26 22 Z" />
        <path d="M19 25 C 13.5 24 8.5 20.5 6 15.5 C 12 16.5 17 20 19 25 Z" />
        <path d="M29 25 C 34.5 24 39.5 20.5 42 15.5 C 36 16.5 31 20 29 25 Z" />
        <path d="M9 31 C 17 35.5 31 35.5 39 31" />
        <path d="M24 23.5 V 29" strokeWidth="1.3" opacity=".75" />
      </g>
    </svg>
  );
}

export function KalashEmblem({ className = '' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true" focusable="false">
      <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {/* नारियल */}
        <circle cx="24" cy="10.5" r="4" />
        {/* आम्र-पत्र */}
        <path d="M19.5 15.5 C 17 12 13.5 10.5 10 11 C 12 14.5 15 16.5 19.5 17" />
        <path d="M28.5 15.5 C 31 12 34.5 10.5 38 11 C 36 14.5 33 16.5 28.5 17" />
        {/* कलश-ग्रीवा व उदर */}
        <path d="M17 17 H 31 L 29 20.5 C 36 23 38.5 28.5 35.5 33.5 C 33.5 37 29 38.5 24 38.5 C 19 38.5 14.5 37 12.5 33.5 C 9.5 28.5 12 23 19 20.5 Z" />
        <path d="M17 17 C 20 19.5 28 19.5 31 17" />
        <path d="M14 29.5 C 19 31.5 29 31.5 34 29.5" strokeWidth="1.2" opacity=".7" />
        <path d="M16 41 H 32" strokeWidth="2.2" />
      </g>
    </svg>
  );
}
