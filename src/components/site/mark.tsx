import { Link } from "@tanstack/react-router";
import { headerLogo } from "@/lib/portfolio";

export function Mark({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" onClick={onClick} className="flex min-h-11 shrink-0 items-center">
      <img
        src={headerLogo.src}
        alt={headerLogo.alt}
        width={headerLogo.width}
        height={headerLogo.height}
        fetchPriority="high"
        decoding="async"
        className="h-12 w-auto sm:h-14"
      />
    </Link>
  );
}
