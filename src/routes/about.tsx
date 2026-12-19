import { createFileRoute, Link } from "@tanstack/react-router";
import {
  collaborations,
  processSteps,
  profile,
  services,
  stats,
  timeline,
} from "@/lib/portfolio";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "درباره — استودیو حرکت" }] }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <p className="text-sm text-muted">درباره</p>
      <h1 className="mt-3 text-4xl font-semibold md:text-6xl">{profile.name}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-muted">{profile.role}</p>

      <div className="mt-10 grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-start">
        <figure className="overflow-hidden rounded-3xl border border-line bg-media">
          <img
            src={profile.portrait.src}
            alt={profile.portrait.alt}
            className="aspect-square w-full object-cover"
          />
          <figcaption className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
            <span className="font-medium">{profile.name}</span>
            <span className="text-muted" dir="ltr">
              {profile.latinName} · {profile.tagline}
            </span>
          </figcaption>
        </figure>

        <div className="space-y-5 text-lg leading-9">
          {profile.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-5">
            <span className="text-sm text-muted">در یک نگاه</span>
            <span className="text-sm">{profile.location}</span>
            <span className="text-sm">{profile.education}</span>
            <span className="text-sm">فعال از {profile.startYear}</span>
            <span className="text-sm">تمرکز: {profile.focus}</span>
            <span className="text-sm text-accent">{profile.availability}</span>
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            {profile.tools.map((tool) => (
              <span
                key={tool}
                dir="ltr"
                className="rounded-full border border-line px-3 py-1 text-xs text-muted"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>

      <section className="mt-16" aria-label="آمار حرفه‌ای">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-bg px-5 py-5">
              <p className="text-3xl font-semibold text-accent">{stat.value}</p>
              <p className="mt-1 text-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <p className="text-sm text-muted">تخصص‌ها</p>
        <h2 className="mt-2 text-3xl font-semibold">چهار مهارت، یک روایت یکپارچه</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <article key={service.index} className="glass rounded-3xl p-5 md:p-6">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-xl font-semibold">{service.title}</h3>
                <span className="text-xs text-muted tabular-nums">{service.index}</span>
              </div>
              <p className="mt-3 text-sm leading-7 text-muted">{service.text}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.items.map((item) => (
                  <span key={item} className="rounded-full border border-line px-3 py-1 text-xs">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <p className="text-sm text-muted">مسیر حرفه‌ای</p>
        <h2 className="mt-2 text-3xl font-semibold">از یک ایده ساده تا یک روایت کامل</h2>
        <ol className="mt-6 grid gap-4 border-s border-line ps-5">
          {timeline.map((item) => (
            <li key={item.year} className="relative">
              <span
                aria-hidden="true"
                className="absolute -start-[1.65rem] top-2 size-2.5 rounded-full bg-accent"
              />
              <p className="text-sm text-accent">{item.year}</p>
              <h3 className="mt-1 text-lg font-medium">{item.title}</h3>
              <p className="mt-1 max-w-2xl text-sm leading-7 text-muted">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16">
        <p className="text-sm text-muted">همکاری‌ها</p>
        <h2 className="mt-2 text-3xl font-semibold">با این مجموعه‌ها هم‌مسیر بوده‌ام</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
          همکاری‌هایی در قالب پروژه، قرارداد و کار مستمر؛ از استودیوهای طراحی و تولید تا
          مجموعه‌های فرهنگی و رسانه‌ای.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {collaborations.map((item) => (
            <article key={item.title} className="glass rounded-2xl p-4">
              <h3 className="font-medium">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <p className="text-sm text-muted">روش کار</p>
        <h2 className="mt-2 text-3xl font-semibold">از ایده تا تحویل نهایی</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <article key={step.index} className="glass rounded-2xl p-5">
              <p className="text-xs text-muted tabular-nums">{step.index}</p>
              <h3 className="mt-4 font-medium">{step.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted">{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-3xl border border-line p-6 md:flex md:items-center md:justify-between md:gap-8 md:p-8">
        <div>
          <h2 className="text-2xl font-semibold">بیایید یک روایت خوب بسازیم.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
            برای شروع، کافی است درباره پروژه، مخاطب و زمان‌بندی‌تان بنویسید. معمولاً در همان روز
            پاسخ می‌دهم.
          </p>
        </div>
        <Link
          to="/contact"
          className="mt-5 inline-flex min-h-12 shrink-0 items-center rounded-full bg-accent px-5 text-sm text-on-accent md:mt-0"
        >
          گفتگو درباره پروژه
        </Link>
      </section>
    </main>
  );
}
