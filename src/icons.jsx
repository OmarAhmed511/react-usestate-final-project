// Professional inline SVG icons (stroke style, no emoji).
const PATHS = {
  dumbbell: (
    <>
      <path d="M6.5 6.5v11M3.5 9v6M17.5 6.5v11M20.5 9v6M6.5 12h11" />
    </>
  ),
  book: (
    <>
      <path d="M12 6c-1.5-1.6-4-2.5-7-2.5v14c3 0 5.5.9 7 2.5 1.5-1.6 4-2.5 7-2.5v-14c-3 0-5.5.9-7 2.5Z" />
      <path d="M12 6v14" />
    </>
  ),
  moon: (
    <>
      <path d="M20 13.5A8.5 8.5 0 1 1 10.5 4a7 7 0 0 0 9.5 9.5Z" />
      <path d="M17.5 3.5l.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6.6-1.7Z" />
    </>
  ),
  star: <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9L12 3.5Z" />,
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  droplet: <path d="M12 3.5s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11Z" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  code: <path d="m8 8-4.5 4L8 16M16 8l4.5 4L16 16M13.5 5l-3 14" />,
  pen: (
    <>
      <path d="M16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4 1 1-4L16.5 4.5Z" />
      <path d="m14.5 6.5 3 3" />
    </>
  ),
  heart: <path d="M12 20s-7.5-4.6-9.3-9A5.2 5.2 0 0 1 12 6.4 5.2 5.2 0 0 1 21.3 11C19.5 15.4 12 20 12 20Z" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5 5l1.8 1.8M17.2 17.2 19 19M19 5l-1.8 1.8M6.8 17.2 5 19" />
    </>
  ),
  sparkles: (
    <>
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
      <path d="M19 15.5l.8 2.2 2.2.8-2.2.8L19 21.5l-.8-2.2-2.2-.8 2.2-.8L19 15.5Z" />
    </>
  ),
  trash: (
    <>
      <path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13" />
      <path d="M10 11v5M14 11v5" />
    </>
  ),
  pencil: (
    <>
      <path d="M16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4 1 1-4L16.5 4.5Z" />
      <path d="m14.5 6.5 3 3" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  reset: (
    <>
      <path d="M20 12a8 8 0 1 1-2.3-5.6" />
      <path d="M20 3.5v4h-4" />
    </>
  ),
  phone: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M10.5 18.5h3" />
    </>
  ),
  flame: <path d="M12 3s5.5 4.8 5.5 10a5.5 5.5 0 0 1-11 0c0-2 1-3.8 2.3-5.3.4 1.2 1.1 2 2.2 2.5C10.7 7.6 11.2 5.2 12 3Z" />,
  alert: (
    <>
      <path d="M12 4 2.8 20h18.4L12 4Z" />
      <path d="M12 10v4.5" />
      <circle cx="12" cy="17.2" r="0.6" fill="currentColor" stroke="none" />
    </>
  ),
  download: <path d="M12 4v11m0 0 4.5-4.5M12 15 7.5 10.5M4.5 20h15" />,
  upload: <path d="M12 15V4m0 0L7.5 8.5M12 4l4.5 4.5M4.5 20h15" />,
  check: <path d="m4.5 12.5 5 5 10-11" />,
  snow: <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M12 3l-2.5 2.5M12 3l2.5 2.5M12 21l-2.5-2.5M12 21l2.5-2.5" />,
};

export const HABIT_ICONS = [
  { key: 'dumbbell', label: 'رياضة' },
  { key: 'book', label: 'قراءة' },
  { key: 'moon', label: 'أذكار' },
  { key: 'star', label: 'نجمة' },
  { key: 'target', label: 'هدف' },
  { key: 'droplet', label: 'ماء' },
  { key: 'clock', label: 'وقت' },
  { key: 'code', label: 'برمجة' },
  { key: 'pen', label: 'كتابة' },
  { key: 'heart', label: 'صحة' },
  { key: 'sun', label: 'صباح' },
  { key: 'sparkles', label: 'تميّز' },
];

export default function Icon({ name, size = 20, className = '' }) {
  return (
    <svg
      className={`ui-icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name] || PATHS.star}
    </svg>
  );
}
