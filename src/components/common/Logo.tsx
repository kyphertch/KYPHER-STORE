export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <rect width="64" height="64" rx="12" fill="#0b2244" />
      <path d="M19 15v34" stroke="#ffffff" strokeWidth="8" />
      <path d="M46 15 28 32l18 17" fill="none" stroke="#0a66ff" strokeWidth="8" />
    </svg>
  );
}
