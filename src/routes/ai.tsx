import { createFileRoute } from "@tanstack/react-router";
import { GamesShowcase } from "@/components/site/games-showcase";
import { PortfolioGallery } from "@/components/site/portfolio-gallery";
import { portfolioWorks, services } from "@/lib/portfolio";

export const Route = createFileRoute("/ai")({
  head: () => ({ meta: [{ title: "هوش مصنوعی — استودیو حرکت" }] }),
  component: AiPage,
});

const aiWorks = portfolioWorks.filter((work) => work.cats.includes("ai"));
const aiService = services[3];

function AiPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <p className="text-sm text-muted">هوش مصنوعی</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold md:text-6xl">
        تصویر، محتوا و بازی با هوش مصنوعی.
      </h1>
      <p className="mt-5 max-w-2xl leading-8 text-muted">
        {aiService?.text} هدف ما استفاده از سرعت ابزارهای هوش مصنوعی کنار خلاقیت انسانی است، نه
        جایگزینی آن؛ از تصویرسازی و پرامپت‌نویسی تا طراحی کمپین و ساخت بازی.
      </p>

      <section className="mt-14">
        <p className="text-sm text-muted">نمونه‌کارها</p>
        <h2 className="mt-2 text-3xl font-semibold">تصویرسازی و محتوای هوشمند</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          نمونه‌هایی از تصویرسازی سینمایی، پوستر و تصویر سه‌بعدی که با ترکیب ابزارهای هوش مصنوعی و
          اصلاح دستی ساخته شده‌اند.
        </p>
        <div className="mt-8">
          <PortfolioGallery works={aiWorks} showFilters={false} />
        </div>
      </section>

      <GamesShowcase />
    </main>
  );
}
