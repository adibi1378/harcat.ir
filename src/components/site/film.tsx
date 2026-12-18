import { useEffect, useState } from "react";

type Props = {
  src: string;
  poster: string;
  label: string;
};

export function Film({ src, poster, label }: Props) {
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPlay(!media.matches);
  }, []);

  return (
    <figure className="overflow-hidden rounded-3xl border border-line bg-bg">
      <div className="relative aspect-video">
        {play ? (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster={poster}
          >
            <source src={src} type="video/mp4" />
          </video>
        ) : (
          <img src={poster} alt={label} className="absolute inset-0 h-full w-full object-cover" />
        )}
      </div>
      <figcaption className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
        <span className="text-muted">{label}</span>
        <button
          type="button"
          className="inline-flex min-h-11 items-center px-2 font-medium"
          onClick={() => setPlay((value) => !value)}
        >
          {play ? "ثابت" : "حرکت"}
        </button>
      </figcaption>
    </figure>
  );
}
