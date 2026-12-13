// Thin line icons (24px grid), coloured with currentColor.
const Icon = ({ children }) => (
  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export const CalendarIcon = () => (
  <Icon>
    <rect x="3.5" y="5" width="17" height="15" rx="2" />
    <path d="M3.5 9.5h17M8 3v4M16 3v4" />
  </Icon>
);

export const ClockIcon = () => (
  <Icon>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </Icon>
);

export const PinIcon = () => (
  <Icon>
    <path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z" />
    <circle cx="12" cy="10" r="2.3" />
  </Icon>
);

export const MoonIcon = () => (
  <svg className="moon-mark" viewBox="0 0 64 40" aria-hidden="true">
    <path className="moon-mark__moon" d="M36 6a14 14 0 1 0 10 24A12 12 0 0 1 36 6z" />
    <path className="moon-mark__star" d="M12 10l1 3l3 1l-3 1l-1 3l-1-3l-3-1l3-1z" />
    <path className="moon-mark__star" d="M54 6l.8 2.2L57 9l-2.2.8L54 12l-.8-2.2L51 9l2.2-.8z" />
    <path className="moon-mark__star" d="M56 28l.6 1.6l1.6.6l-1.6.6L56 32.4l-.6-1.6l-1.6-.6l1.6-.6z" />
  </svg>
);

export const SunIcon = () => (
  <svg className="moon-mark sun-mark" viewBox="0 0 64 40" aria-hidden="true">
    <circle className="moon-mark__moon" cx="32" cy="20" r="8.5" />
    <path
      className="sun-mark__rays"
      d="M32 4v5M32 31v5M16 20h5M43 20h5M20.7 8.7l3.5 3.5M39.8 27.8l3.5 3.5M20.7 31.3l3.5-3.5M39.8 12.2l3.5-3.5"
    />
  </svg>
);
