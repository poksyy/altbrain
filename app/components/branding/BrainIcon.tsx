export function BrainIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth={1.5}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M12 4C10 3 8 3 6 4.5C4 6 3.5 8.5 4 11C4.5 14 6 16.5 8 18L12 19" />
      <path d="M12 4C14 3 16 3 18 4.5C20 6 20.5 8.5 20 11C19.5 14 18 16.5 16 18L12 19" />
      <line x1="12" y1="4" x2="12" y2="19" />
      <path d="M7 7.5C8 7 9 7.5 10 7" />
      <path d="M17 7.5C16 7 15 7.5 14 7" />
      <path d="M5 11C6.5 10 8 10.5 9.5 10" />
      <path d="M19 11C17.5 10 16 10.5 14.5 10" />
    </svg>
  );
}
