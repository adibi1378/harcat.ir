import { ArrowUpRight, Play } from "lucide-react";
import { game } from "@/lib/portfolio";
import { siteUrl } from "@/lib/site-url";

export function GameCard() {
  return (
    <article className="group overflow-hidden rounded-3xl border border-line bg-media-shade">
      <div className="relative aspect-video overflow-hidden">
        <img
          src={game.cover}
          alt={game.coverAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-media-shade/25" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 bg-media-shade/80 px-5 py-5 text-center backdrop-blur-sm">
          <p className="text-xs tracking-wide text-media/75">بازی</p>
          <h3 className="text-2xl font-semibold text-media md:text-3xl">{game.title}</h3>
          <a
            href={siteUrl(game.href)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-on-accent transition hover:brightness-110"
          >
            <Play className="size-4 fill-current" aria-hidden="true" />
            {game.buttonLabel}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
