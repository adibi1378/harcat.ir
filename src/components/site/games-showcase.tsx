import { ArrowUpRight } from "lucide-react";
import { game } from "@/lib/portfolio";
import { siteUrl } from "@/lib/site-url";
import { GameCard } from "@/components/site/game-card";

export function GamesShowcase() {
  return (
    <section aria-labelledby="games-title" className="mt-20">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted">بازی</p>
          <h2 id="games-title" className="mt-2 text-3xl font-semibold">
            بازی‌ها
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{game.description}</p>
        </div>
        <a
          href={siteUrl(game.href)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent"
        >
          شروع بازی
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>
      <GameCard />
    </section>
  );
}
