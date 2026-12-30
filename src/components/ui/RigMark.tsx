type RigMarkProps = {
  className?: string;
};

// Inline mark: three nested contour arcs around a point, no asset request.
export function RigMark({ className }: RigMarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 3a9 9 0 0 1 0 18" opacity=".35" />
      <path d="M12 7a5 5 0 0 1 0 10" opacity=".65" />
      <path d="M12 10a2 2 0 0 1 0 4" />
      <circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none" />
      <path d="M12 1.5v1.5" />
      <path d="M12 21v1.5" />
    </svg>
  );
}
