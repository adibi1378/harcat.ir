import { useState } from "react";
import { cats, type Cat } from "@/lib/content";

function hasVideo(cat: Cat): cat is Cat & { video: string } {
  return "video" in cat && typeof cat.video === "string";
}

export function CatGrid() {
  const [moving, setMoving] = useState<string | null>(null);

  return (
    <div className="-mx-5 flex gap-4 overflow-x-auto px-5 pb-2 snap-x snap-mandatory">
      {cats.map((cat) => {
        const video = hasVideo(cat) ? cat.video : undefined;
        const showVideo = moving === cat.id && video;
        return (
          <article
            key={cat.id}
            className="glass w-72 shrink-0 snap-start overflow-hidden rounded-3xl"
          >
            <div className="relative portrait bg-bg">
              {showVideo ? (
                <video
                  className="absolute inset-0 h-full w-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster={cat.src}
                >
                  <source src={video} type="video/mp4" />
                </video>
              ) : (
                <img
                  src={cat.src}
                  alt={`${cat.name}، ${cat.place}`}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}
            </div>
            <div className="space-y-2 p-4">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-medium">{cat.name}</h3>
                <span className="text-xs text-muted">{video ? "متحرک و ثابت" : "ثابت"}</span>
              </div>
              <p className="text-sm leading-6 text-muted">{cat.caption}</p>
              {video ? (
                <button
                  type="button"
                  className="inline-flex min-h-11 items-center text-sm font-medium"
                  onClick={() => setMoving((current) => (current === cat.id ? null : cat.id))}
                >
                  {showVideo ? "برگرد به عکس" : "ببین حرکت را"}
                </button>
              ) : null}
            </div>
          </article>
        );
      })}
    </div>
  );
}
