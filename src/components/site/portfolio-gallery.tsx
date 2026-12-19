import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  workCategoryLabel,
  type PortfolioWork,
  type WorkCategory,
} from "@/lib/portfolio";

type Filter = "all" | WorkCategory;

const filters: Filter[] = ["all", "branding", "poster", "campaign", "editorial", "ai"];

export function PortfolioGallery({
  works,
  showFilters = true,
}: {
  works: PortfolioWork[];
  showFilters?: boolean;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState<PortfolioWork | null>(null);

  const visible = useMemo(
    () => (filter === "all" ? works : works.filter((work) => work.cats.includes(filter))),
    [works, filter],
  );

  const activeIndex = active ? visible.findIndex((work) => work.id === active.id) : -1;

  useEffect(() => {
    if (!active) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        const direction = event.key === "ArrowRight" ? 1 : -1;
        const current = visible.findIndex((work) => work.id === active?.id);
        if (current < 0 || visible.length === 0) return;
        const next = visible[(current + direction + visible.length) % visible.length];
        if (next) setActive(next);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active, visible]);

  return (
    <div>
      {showFilters ? (
        <div className="flex flex-wrap gap-2" role="group" aria-label="فیلتر نمونه‌کارها">
          {filters.map((key) => {
            const count = key === "all" ? works.length : works.filter((work) => work.cats.includes(key)).length;
            if (count === 0) return null;
            const current = filter === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={current}
                onClick={() => {
                  setFilter(key);
                  setActive(null);
                }}
                className={
                  "inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm transition " +
                  (current ? "bg-fg text-bg" : "border border-line text-muted hover:text-fg")
                }
              >
                {key === "all" ? "همه" : workCategoryLabel[key]}
                <span className="text-xs opacity-70">{count}</span>
              </button>
            );
          })}
        </div>
      ) : null}

      {visible.length === 0 ? (
        <p className="py-10 text-muted">در این دسته هنوز نمونه‌کاری ثبت نشده است.</p>
      ) : (
        <ul className={"grid gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 " + (showFilters ? "mt-8" : "")}>
          {visible.map((work) => (
            <li key={work.id}>
              <button
                type="button"
                onClick={() => setActive(work)}
                className="group block w-full text-start"
                aria-label={`بزرگ‌نمایی ${work.title}`}
              >
                <figure className="overflow-hidden rounded-2xl border border-line bg-cream">
                  <div className="portrait overflow-hidden">
                    <img
                      src={work.image}
                      alt={work.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </figure>
                <div className="mt-3">
                  <p className="text-xs text-muted">
                    {work.cats.map((cat) => workCategoryLabel[cat]).join(" · ")}
                  </p>
                  <h3 className="mt-1 font-medium">{work.title}</h3>
                  <p className="mt-1 text-sm text-muted">
                    {work.client} · {work.year}
                  </p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}

      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-media-shade/90 p-3 md:p-8"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActive(null);
          }}
        >
          <div className="flex max-h-full w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-media/15 bg-media-shade text-media">
            <div className="flex items-start justify-between gap-4 p-4 md:p-5">
              <div>
                <p className="text-xs text-media/65">
                  {active.cats.map((cat) => workCategoryLabel[cat]).join(" · ")}
                </p>
                <h3 className="mt-1 text-xl font-semibold md:text-2xl">{active.title}</h3>
                <p className="mt-1 text-sm text-media/65">
                  {active.client} · {active.year}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-media/25 text-media"
                aria-label="بستن"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center bg-media-shade px-4 pb-4 md:px-16">
              <img
                src={active.image}
                alt={active.alt}
                className="max-h-[62vh] w-auto max-w-full rounded-xl object-contain"
              />
              {visible.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      const previous = visible[(Math.max(activeIndex, 0) - 1 + visible.length) % visible.length];
                      if (previous) setActive(previous);
                    }}
                    className="absolute start-3 inline-flex size-11 items-center justify-center rounded-full border border-media/25 bg-media-shade/60 text-media"
                    aria-label="نمونه‌کار قبلی"
                  >
                    <ChevronRight className="size-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const next = visible[(Math.max(activeIndex, 0) + 1) % visible.length];
                      if (next) setActive(next);
                    }}
                    className="absolute end-3 inline-flex size-11 items-center justify-center rounded-full border border-media/25 bg-media-shade/60 text-media"
                    aria-label="نمونه‌کار بعدی"
                  >
                    <ChevronLeft className="size-5" aria-hidden="true" />
                  </button>
                </>
              ) : null}
            </div>
            <div className="border-t border-media/15 p-4 md:p-5">
              <p className="text-sm leading-7 text-media/80">{active.description}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {active.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-media/20 px-3 py-1 text-xs text-media/75">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
