import { useEffect, useState } from "react";
import { ExternalLink, Play, X } from "lucide-react";
import { portfolioVideos, type PortfolioVideo } from "@/lib/portfolio";

export function VideoGallery() {
  const [active, setActive] = useState<PortfolioVideo | null>(null);

  useEffect(() => {
    if (!active) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setActive(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active]);

  return (
    <div>
      <ul className="grid gap-6 md:grid-cols-2">
        {portfolioVideos.map((video) => (
          <li key={video.id} className="overflow-hidden rounded-3xl border border-line bg-media">
            <button
              type="button"
              onClick={() => setActive(video)}
              className="group block w-full text-start"
              aria-label={`پخش ${video.title}`}
            >
              <div className="relative aspect-video overflow-hidden bg-cream">
                <img
                  src={video.image}
                  alt={video.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-3 start-3 rounded-md bg-media-shade/80 px-2 py-1 text-xs text-media">
                  {video.duration}
                </span>
                <span className="absolute inset-0 m-auto inline-flex size-14 items-center justify-center rounded-full bg-media/90 text-media-shade shadow-lg transition group-hover:scale-105">
                  <Play className="size-6 fill-current" aria-hidden="true" />
                </span>
              </div>
              <div className="p-4 md:p-5">
                <h3 className="font-medium">{video.title}</h3>
                <p className="mt-2 text-sm text-muted">{video.meta}</p>
              </div>
            </button>
          </li>
        ))}
      </ul>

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
          <div className="w-full max-w-4xl overflow-hidden rounded-3xl bg-media-shade text-media">
            <div className="flex items-center justify-between gap-4 p-4 md:p-5">
              <h3 className="font-medium">{active.title}</h3>
              <button
                type="button"
                onClick={() => setActive(null)}
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-media/25 text-media"
                aria-label="بستن ویدیو"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                key={active.id}
                src={`https://www.aparat.com/video/video/embed/videohash/${active.id}/vt/frame`}
                title={active.title}
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 text-sm md:p-5">
              <p className="text-media/70">{active.meta}</p>
              <a
                href={`https://www.aparat.com/v/${active.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 text-media"
              >
                مشاهده در آپارات
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
