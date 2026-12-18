import { createFileRoute, Link } from "@tanstack/react-router";
import { CatGrid } from "@/components/site/cat-grid";
import { Film } from "@/components/site/film";
import { ProjectList } from "@/components/site/project-list";
import { projects } from "@/lib/content";

export const Route = createFileRoute("/")({
  component: Home,
});

const featured = ["kaghaz", "noh", "karkhane", "hashiye", "shahnameh", "miz"]
  .map((slug) => projects.find((item) => item.slug === slug))
  .filter((item) => item !== undefined);

function Home() {
  return (
    <main>
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1.1fr_0.9fr] md:items-end md:py-24">
        <div>
          <p className="text-sm text-muted">استودیو حرکت</p>
          <h1 className="mt-4 text-5xl font-semibold leading-none md:text-7xl">کار را کوتاه و درست حرکت می‌دهیم.</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
            ویدیو، گرافیک، و محصولِ هوش مصنوعی. رسمی هستیم. گاهی یک جمله اضافه می‌گوییم؛ آن هم به‌خاطر گربه.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/work"
              className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm text-on-accent"
            >
              دیدن کارها
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm"
            >
              شروع گفتگو
            </Link>
          </div>
        </div>
        <Film src="/cats/desk.mp4" poster="/cats/desk.jpg" label="خاکستری، میز جلو. اگر ثابت می‌خواهید، دکمه همین‌جاست." />
      </section>

      <section className="mx-auto max-w-6xl px-5">
        <p className="max-w-2xl text-sm leading-7 text-muted">
          دامنه را harcat گذاشتیم. حرکت هست، گربه هم هست. توضیح بیشتری لازم نیست. زیر هر رشته، شکل کار مشخص است تا کسی مجبور نباشد حدس بزند.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <Service
            href="/video"
            index="۰۱"
            title="ویدیو"
            items={["موشن‌گرافی", "تیزر و کلیپ", "مستند"]}
            text="اگر سی ثانیه کافی است، سی‌ویک ثانیه نمی‌سازیم."
          />
          <Service
            href="/graphics"
            index="۰۲"
            title="گرافیک"
            items={["هویت", "کمپین", "نشر و بسته"]}
            text="کاغذ هنوز جدی است. صفحه هم باید همان‌قدر صریح باشد."
          />
          <Service
            href="/ai"
            index="۰۳"
            title="هوش مصنوعی"
            items={["بازی", "اطلس", "نرم‌افزار"]}
            text="اطلس این‌جا یک کتاب گسترده است که به صفحهٔ تعاملی تبدیل می‌شود."
          />
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-5">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="text-3xl font-semibold">کارِ انتخاب‌شده</h2>
          <Link to="/work" className="inline-flex min-h-11 items-center text-sm text-muted">
            همه
          </Link>
        </div>
        <ProjectList items={featured} />
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-5">
        <div className="mb-6 max-w-xl">
          <h2 className="text-3xl font-semibold">سه اطلس</h2>
          <p className="mt-3 text-sm leading-7 text-muted">
            شاهنامه، قرآن، مشروطهٔ یزد. هر کدام یک صفحه است که موضوع را قابل‌گشتن می‌کند، نه یک مقالهٔ بلند.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <AtlasCard slug="shahnameh" title="شاهنامه" text="سه دوران، شخصیت‌ها، نسبت‌ها." />
          <AtlasCard slug="quran" title="قرآن" text="نمایهٔ ساختاری. بدون نقل آیه." />
          <AtlasCard slug="yazd" title="مشروطهٔ یزد" text="خط زمان دههٔ نخست." />
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-5">
        <div className="mb-6 flex items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl font-semibold">ساکن‌های دفتر</h2>
            <p className="mt-3 max-w-lg text-sm leading-7 text-muted">
              چند گربه، بعضی ثابت و بعضی در حرکت. فانتزی نیستند. در دفتر هستند، یا لااقل در قاب.
            </p>
          </div>
        </div>
        <CatGrid />
      </section>
    </main>
  );
}

function Service({
  href,
  index,
  title,
  items,
  text,
}: {
  href: "/video" | "/graphics" | "/ai";
  index: string;
  title: string;
  items: string[];
  text: string;
}) {
  return (
    <Link to={href} className="glass block rounded-3xl p-5 transition-colors hover:border-fg">
      <span className="text-xs text-muted tabular-nums">{index}</span>
      <h2 className="mt-6 text-2xl font-semibold">{title}</h2>
      <ul className="mt-4 space-y-1 text-sm text-muted">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="mt-6 text-sm leading-6">{text}</p>
    </Link>
  );
}

function AtlasCard({
  slug,
  title,
  text,
}: {
  slug: "shahnameh" | "quran" | "yazd";
  title: string;
  text: string;
}) {
  return (
    <Link to="/atlas/$slug" params={{ slug }} className="glass block rounded-3xl p-5">
      <h3 className="text-xl font-medium">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-muted">{text}</p>
    </Link>
  );
}
