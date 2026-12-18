import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "درباره — استودیو حرکت" }] }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <p className="text-sm text-muted">درباره</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold md:text-6xl">یک استودیو، یک لحن.</h1>
      <div className="mt-10 grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-5 text-lg leading-9">
          <p>حرکت ویدیو می‌سازد، گرافیک را ثابت نگه می‌دارد، و برای هوش مصنوعی محصول تعریف می‌کند: بازی، اطلس، نرم‌افزار.</p>
          <p>
            نوشته‌های سایت از یک نفر می‌آید. سی‌ساله است، مینیمال، و گربه را بیشتر از جلسهٔ بی‌دستور دوست دارد. کاریزما دارد، به اندازهٔ لازم. چهره‌اش این‌جا نیست. اگر باید کسی را بشناسید، کار را ببینید.
          </p>
          <p className="text-base text-muted">
            شوخی‌ها کوتاه‌اند و وسط کار مقدس یا تاریخی نمی‌نشینند. اطلس قرآن آیه نقل نمی‌کند. اطلس یزد جای سند را نمی‌گیرد. این مرز است، نه سلیقه.
          </p>
        </div>
        <aside className="glass h-fit rounded-3xl p-6">
          <p className="text-sm text-muted">دفتر</p>
          <p className="mt-4 text-2xl font-semibold">harcat</p>
          <p className="mt-4 text-sm leading-7 text-muted">
            دامنه را این‌طور خوانده‌ایم: حرکت، به‌علاوهٔ یک گربه. اگر برای مشتری مناسب نباشد، در کار او ظاهر نمی‌شود. در سایت خودمان چرا.
          </p>
          <Link to="/contact" className="mt-6 inline-flex min-h-11 items-center text-sm font-medium">
            نامه به استودیو
          </Link>
        </aside>
      </div>
      <img
        src="/cats/point.jpg"
        alt="گربه‌ای کنار پنجرهٔ روشن، بی‌حرکت"
        className="mt-12 max-h-[32rem] w-full rounded-3xl border border-line object-cover"
      />
    </main>
  );
}
