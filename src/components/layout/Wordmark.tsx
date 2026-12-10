export function Wordmark({ size = 30, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="0.9" y="0.9" width="30.2" height="30.2" rx="5" fill="#2457d6" />
      <path d="M9.4 22.6V9.4l13.2 13.2V9.4" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6.6 26.4h18.8" stroke="#b9ceff" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
