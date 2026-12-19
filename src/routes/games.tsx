import { createFileRoute } from "@tanstack/react-router";
import { GameCard } from "@/components/site/game-card";
import { game } from "@/lib/portfolio";

export const Route = createFileRoute("/games")({
  head: () => ({ meta: [{ title: "بازی‌ها — استودیو حرکت" }] }),
  component: GamesPage,
});

function GamesPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <p className="text-sm text-muted">بازی</p>
      <h1 className="mt-3 text-4xl font-semibold md:text-6xl">شهر بادگیرها</h1>
      <p className="mt-5 max-w-2xl leading-8 text-muted">{game.description}</p>

      <div className="mt-8">
        <GameCard />
      </div>

      <section className="mt-12 grid gap-4 md:grid-cols-3">
        <div className="glass rounded-2xl p-5">
          <h2 className="font-medium">حرکت</h2>
          <p className="mt-2 text-sm leading-7 text-muted">WASD برای حرکت و Shift برای دویدن.</p>
        </div>
        <div className="glass rounded-2xl p-5">
          <h2 className="font-medium">نگاه و شلیک</h2>
          <p className="mt-2 text-sm leading-7 text-muted">
            ماوس برای نگاه و چرخش، کلیک برای شلیک و R برای پر کردن خشاب.
          </p>
        </div>
        <div className="glass rounded-2xl p-5">
          <h2 className="font-medium">تعامل</h2>
          <p className="mt-2 text-sm leading-7 text-muted">
            کلیدهای ۱ و ۲ برای تعویض سلاح و E برای صحبت با آدم‌ها.
          </p>
        </div>
      </section>

      <p className="mt-8 text-sm leading-7 text-muted">
        با کلیک روی دکمهٔ شروع، بازی در یک صفحهٔ جدید باز می‌شود. برای تجربهٔ بهتر از رایانه و
        مرورگر دارای WebGL استفاده کنید؛ بازی به صفحه‌کلید و ماوس نیاز دارد.
      </p>
    </main>
  );
}
