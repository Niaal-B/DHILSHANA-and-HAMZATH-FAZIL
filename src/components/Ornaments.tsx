export function Divider() {
  return (
    <svg
      viewBox="0 0 240 16"
      role="presentation"
      aria-hidden="true"
      className="mx-auto h-4 w-[180px] text-gold/70"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.8"
      strokeLinecap="round"
    >
      <path d="M6 8h78" />
      <path d="M156 8h78" />
      <path d="M104 8c5-5 11-5 16 0-5 5-11 5-16 0z" />
      <path d="M136 8c-5-5-11-5-16 0 5 5 11 5 16 0z" />
      <circle cx="120" cy="8" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="92" cy="8" r="1" fill="currentColor" stroke="none" />
      <circle cx="148" cy="8" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function Sprig() {
  return (
    <svg
      viewBox="0 0 60 44"
      role="presentation"
      aria-hidden="true"
      className="mx-auto h-10 w-14 text-sage"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeLinecap="round"
    >
      <path d="M30 44V8" />
      <path d="M30 34c-7 0-11-4-12-10 6 0 11 3 12 10z" />
      <path d="M30 34c7 0 11-4 12-10-6 0-11 3-12 10z" />
      <path d="M30 24c-6 0-9-4-10-9 5 0 9 3 10 9z" />
      <path d="M30 24c6 0 9-4 10-9-5 0-9 3-10 9z" />
      <path d="M30 14c-4 0-6-3-7-7 4 0 7 2 7 7z" />
      <path d="M30 14c4 0 6-3 7-7-4 0-7 2-7 7z" />
    </svg>
  )
}
