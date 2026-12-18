import { Link } from "@tanstack/react-router";

export function Mark({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" onClick={onClick} className="flex min-h-11 items-center gap-3">
      <svg viewBox="0 0 32 32" className="size-8 text-fg" aria-hidden="true">
        <path
          d="M7 18 L11.2 8 L15.4 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M16.6 18 L20.8 8 L25 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M6 22.5 H26" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-base font-semibold">حرکت</span>
        <span className="mt-1 text-xs text-muted" dir="ltr">
          harcat
        </span>
      </span>
    </Link>
  );
}
