import { createFileRoute, Link } from "@tanstack/react-router";
import { Barg } from "@/components/site/barg";
import { Desk } from "@/components/site/desk";
import { ProjectList } from "@/components/site/project-list";
import { byDiscipline } from "@/lib/content";

export const Route = createFileRoute("/ai")({
  head: () => ({ meta: [{ title: "هوش مصنوعی — استودیو حرکت" }] }),
  component: AiPage,
});

function AiPage() {
  const items = byDiscipline("ai");
  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <p className="text-sm text-muted">هوش مصنوعی</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold md:text-6xl">محصول، نه شعارِ مدل.</h1>
      <p className="mt-5 max-w-2xl leading-8 text-muted">
        سه زیرمجموعه: بازی، اطلس، نرم‌افزار. اطلس برای ما کتابی است با دامنهٔ وسیع که باید بشود یک صفحهٔ قابل‌گشتن. شاهنامه، قرآن، مشروطهٔ یزد نمونه‌های همین ایده‌اند.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <Link to="/atlas/$slug" params={{ slug: "shahnameh" }} className="glass rounded-3xl p-5">
          <p className="text-xs text-muted">اطلس</p>
          <h2 className="mt-4 text-2xl font-semibold">شاهنامه</h2>
          <p className="mt-3 text-sm leading-6 text-muted">شخصیت و نسبت، بدون تصویر خیالی.</p>
        </Link>
        <Link to="/atlas/$slug" params={{ slug: "quran" }} className="glass rounded-3xl p-5">
          <p className="text-xs text-muted">اطلس</p>
          <h2 className="mt-4 text-2xl font-semibold">قرآن</h2>
          <p className="mt-3 text-sm leading-6 text-muted">نمایهٔ ساختاری. آیه نقل نمی‌شود.</p>
        </Link>
        <Link to="/atlas/$slug" params={{ slug: "yazd" }} className="glass rounded-3xl p-5">
          <p className="text-xs text-muted">اطلس</p>
          <h2 className="mt-4 text-2xl font-semibold">مشروطهٔ یزد</h2>
          <p className="mt-3 text-sm leading-6 text-muted">خط زمان، با فصل‌های جدا.</p>
        </Link>
      </div>

      <section id="miz" className="mt-16">
        <Desk />
      </section>

      <section id="barg" className="mt-16">
        <p className="text-sm text-muted">نرم‌افزار</p>
        <h2 className="mt-2 text-3xl font-semibold">برگ</h2>
        <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
          سه جمله وارد می‌کنید، یک صفحه بیرون می‌آید. اگر موضوع را پاک کنید، صفحه هم صادقانه خالی می‌شود.
        </p>
        <div className="mt-6">
          <Barg />
        </div>
      </section>

      <div className="mt-16">
        <h2 className="mb-6 text-2xl font-semibold">نمونه‌ها</h2>
        <ProjectList items={items} />
      </div>
    </main>
  );
}
