import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { Mark } from "@/components/site/mark";
import { footerLogo } from "@/lib/portfolio";

const links = [
  { to: "/work", label: "کار" },
  { to: "/video", label: "ویدیو" },
  { to: "/graphics", label: "گرافیک" },
  { to: "/games", label: "بازی" },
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
      <header className="sticky top-0 z-30 border-b border-media/10 bg-media-shade text-media">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2">
          <Mark onClick={() => setOpen(false)} />
          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="اصلی">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="inline-flex min-h-11 items-center px-3 text-sm transition-colors"
                activeOptions={{ exact: link.to === "/work" ? false : true }}
                activeProps={{ className: "text-media font-medium" }}
                inactiveProps={{ className: "text-media/70 hover:text-media" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-media transition-colors hover:bg-media/10 xl:hidden"
            aria-expanded={open}
            aria-label={open ? "بستن فهرست" : "گشودن فهرست"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {open ? (
          <nav
            className="border-t border-media/15 bg-media-shade px-5 py-3 text-media xl:hidden"
            aria-label="موبایل"
          >
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="flex min-h-11 items-center text-base transition-colors"
                activeProps={{ className: "text-media font-medium" }}
                inactiveProps={{ className: "text-media/70 hover:text-media" }}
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
            <img
              src={footerLogo.src}
              alt={footerLogo.alt}
              width={footerLogo.width}
              height={footerLogo.height}
              loading="lazy"
              className="h-20 w-auto sm:h-24"
            />
            <p className="mt-4 text-sm leading-6 text-muted">
              روایت بصری برندها؛ گرافیک، ویدیو و محتوای هوشمند. به سرپرستی محمدحسین ادیبی در یزد.
            </p>
          </div>
          <div className="text-sm leading-6 text-muted">
            <p>تماس، تلگرام، ایتا، بله و واتساپ</p>
            <a href="tel:+989130920208" dir="ltr" className="mt-1 block text-fg">
              ۰۹۱۳ ۰۹۲ ۰۲۰۸
            </a>
          </div>
          <div className="flex flex-wrap items-start gap-3 text-sm text-muted">
            <a href="https://instagram.com/adibi.design" target="_blank" rel="noopener noreferrer">
              اینستاگرام
            </a>
            <a href="https://www.aparat.com/moh_adibi" target="_blank" rel="noopener noreferrer">
              آپارات
            </a>
            <a href="https://wa.me/989130920208" target="_blank" rel="noopener noreferrer">
              واتساپ
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
