import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { GamesShowcase } from "@/components/site/games-showcase";
import { PortfolioGallery } from "@/components/site/portfolio-gallery";
import {
  heroImage,
  portfolioWorks,
  profile,
  services,
  stats,
} from "@/lib/portfolio";

export const Route = createFileRoute("/")({
  component: Home,
});

const featuredSlugs = [
  "heyat-iran-identity",
  "abuzar-festival-poster",
  "asal-khoneh-packaging",
  "vitamin-g",
  "jang-newspaper",
  "charity-mowkeb",
];

const featuredWorks = featuredSlugs
  .map((slug) => portfolioWorks.find((work) => work.slug === slug))
  .filter((work) => work !== undefined);

function Home() {
  return (
    <main>
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.2fr_0.8fr] md:items-center md:py-20">
        <div>
          <p className="text-sm text-muted">
            استودیو حرکت <span className="px-2 text-line">/</span> {profile.location}
          </p>
          <h1 className="mt-4 text-5xl font-semibold leading-tight md:text-7xl">
            ایده‌ها را به تصویر، هویت و روایت تبدیل می‌کنیم.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
            {profile.shortBio} به سرپرستی {profile.name}؛ از اولین طرح روی کاغذ تا آخرین فریم
            تدوین‌شده.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/work"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-5 text-sm text-on-accent"
            >
              دیدن نمونه‌کارها
              <ArrowLeft className="size-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-12 items-center rounded-full border border-line px-5 text-sm"
            >
              شروع گفتگو
            </Link>
          </div>
        </div>
        <figure className="mx-auto w-full max-w-xs overflow-hidden rounded-3xl border border-line bg-media">
          <img
            src={heroImage.src}
            alt={heroImage.alt}
            className="aspect-square w-full object-cover"
            fetchPriority="high"
          />
          <figcaption className="flex items-center justify-between gap-4 px-4 py-3 text-sm text-muted">
            <span>استودیو حرکت</span>
            <span dir="ltr" className="text-xs">
              harcat
            </span>
          </figcaption>
        </figure>
      </section>

      <section className="mx-auto max-w-6xl px-5" aria-label="آمار حرفه‌ای">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-bg px-5 py-5">
              <p className="text-3xl font-semibold text-accent">{stat.value}</p>
              <p className="mt-1 text-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-5">
        <div className="mb-6 max-w-2xl">
          <p className="text-sm text-muted">تخصص‌ها</p>
          <h2 className="mt-2 text-3xl font-semibold">چهار مهارت، یک روایت یکپارچه</h2>
          <p className="mt-3 text-sm leading-7 text-muted">
            لازم نیست برای هر بخش از پروژه سراغ آدم‌های مختلف بروید. ایده، طراحی، تصویر و تدوین در
            یک مسیر واحد پیش می‌روند تا خروجی، یک صدا و یک حس داشته باشد.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article key={service.index} className="glass rounded-3xl p-5">
              <p className="text-xs text-muted tabular-nums">{service.index}</p>
              <h3 className="mt-5 text-xl font-semibold">{service.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{service.text}</p>
              <ul className="mt-4 space-y-1 text-sm text-muted">
                {service.items.slice(0, 4).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-5">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm text-muted">نمونه‌کارها</p>
            <h2 className="mt-2 text-3xl font-semibold">کارهایی که به آن‌ها افتخار می‌کنم</h2>
          </div>
          <Link to="/work" className="inline-flex min-h-11 items-center text-sm text-muted">
            همه
          </Link>
        </div>
        <PortfolioGallery works={featuredWorks} showFilters={false} />
      </section>

      <div className="mx-auto max-w-6xl px-5">
        <GamesShowcase />
      </div>

      <section className="mx-auto mt-20 max-w-6xl px-5">
        <div className="glass rounded-3xl p-6 md:flex md:items-center md:justify-between md:gap-8 md:p-10">
          <div>
            <p className="text-sm text-muted">آماده همکاری</p>
            <h2 className="mt-2 text-3xl font-semibold">بیایید یک روایت خوب بسازیم.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
              اگر برای برند، رویداد یا مجموعه‌تان به هویت بصری، تیزر یا محتوای رسانه‌ای نیاز دارید —
              یا دنبال همکاری بلندمدت هستید — یک پیام کافی است.
            </p>
          </div>
          <Link
            to="/contact"
            className="mt-5 inline-flex min-h-12 shrink-0 items-center rounded-full bg-accent px-5 text-sm text-on-accent md:mt-0"
          >
            شروع گفتگو
          </Link>
        </div>
      </section>
    </main>
  );
}
