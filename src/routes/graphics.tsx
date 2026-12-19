import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PortfolioGallery } from "@/components/site/portfolio-gallery";
import { portfolioWorks } from "@/lib/portfolio";

export const Route = createFileRoute("/graphics")({
  head: () => ({ meta: [{ title: "گرافیک — استودیو حرکت" }] }),
  component: GraphicsPage,
});

function GraphicsPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <p className="text-sm text-muted">گرافیک</p>
      <h1 className="mt-3 text-4xl font-semibold md:text-6xl">هویت، پوستر و روایت بصری.</h1>
      <p className="mt-5 max-w-2xl leading-8 text-muted">
        گزیده‌ای از پروژه‌های هویت بصری، پوستر، کمپین رسانه‌ای، تحریریه و تصویرسازی با هوش مصنوعی.
        برای دیدن جزئیات، روی هر کار کلیک کنید.
      </p>

      <div className="mt-10">
        <PortfolioGallery works={portfolioWorks} />
      </div>

      <a
        href="https://instagram.com/adibi.design"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-12 inline-flex min-h-12 items-center gap-2 rounded-full border border-line px-5 text-sm"
      >
        نمونه‌کارهای بیشتر در اینستاگرام
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </a>
    </main>
  );
}
