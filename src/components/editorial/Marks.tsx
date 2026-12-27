interface MarkProps {
  className?: string;
}

/** Four-point printer's star. */
export function Star({ className }: MarkProps) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
      <path
        fill="currentColor"
        d="M20 0c.5 13.6 1.6 17.6 4 18.6 1.7.7 6 1 16 1.4-10 .4-14.3.7-16 1.4-2.4 1-3.5 5-4 18.6-.5-13.6-1.6-17.6-4-18.6-1.7-.7-6-1-16-1.4 10-.4 14.3-.7 16-1.4 2.4-1 3.5-5 4-18.6Z"
      />
    </svg>
  );
}

/** Long rule with a small open arrowhead. */
export function Arrow({ className }: MarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 10"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <path d="M0 5h118M112 1.5c1.5 2 3.5 3 6 3.5-2.5.5-4.5 1.5-6 3.5" />
    </svg>
  );
}
