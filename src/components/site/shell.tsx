import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { Mark } from "@/components/site/mark";

const links = [
  { to: "/work", label: "کار" },
  { to: "/video", label: "ویدیو" },
  { to: "/graphics", label: "گرافیک" },
  { to: "/ai", label: "هوش مصنوعی" },
  { to: "/about", label: "درباره" },
  { to: "/contact", label: "تماس" },
] as const;

export function Shell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen">
      <header className="glass sticky top-0 z-30">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2">
          <Mark onClick={() => setOpen(false)} />
          <nav className="hidden items-center gap-1 lg:flex" aria-label="اصلی">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="inline-flex min-h-11 items-center px-3 text-sm"
                activeOptions={{ exact: link.to === "/work" ? false : true }}
                activeProps={{ className: "text-fg font-medium" }}
                inactiveProps={{ className: "text-muted hover:text-fg" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-label={open ? "بستن فهرست" : "گشودن فهرست"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {open ? (
          <nav className="border-t border-line px-5 py-3 lg:hidden" aria-label="موبایل">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="flex min-h-11 items-center text-base"
                activeProps={{ className: "text-fg font-medium" }}
                inactiveProps={{ className: "text-muted" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        ) : null}
      </header>
      {children}
      <footer className="mt-24 border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3">
          <div>
            <p className="font-medium">استودیو حرکت</p>
            <p className="mt-3 text-sm leading-6 text-muted">
              ویدیو، گرافیک، هوش مصنوعی. دامنه harcat است؛ گربه از عمد آن‌جاست.
            </p>
          </div>
          <p className="text-sm leading-6 text-muted">
            گربهٔ دفتر روی کیبورد است. جواب کمی دیر می‌رسد. کار نه.
          </p>
          <p className="text-sm leading-6 text-muted">
            نمونه‌کارهای این نسخه برای نمایش ساختار سایت ساخته شده‌اند، نه گزارش مشتری واقعی.
          </p>
        </div>
      </footer>
    </div>
  );
}
