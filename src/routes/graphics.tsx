import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ProjectList } from "@/components/site/project-list";
import { byDiscipline } from "@/lib/content";

export const Route = createFileRoute("/graphics")({
  head: () => ({ meta: [{ title: "گرافیک — استودیو حرکت" }] }),
  component: GraphicsPage,
});

const lines = [
  { id: "all", label: "همه", text: "گرافیک را به سه کار تقسیم کرده‌ایم: هویت، کمپین، نشر و بسته." },
  { id: "identity", label: "هویت", text: "علامت باید در رسید، تابلو و هدر یکی بماند." },
  { id: "campaign", label: "کمپین", text: "یک سیستم، چند سطح. بیننده نباید هر بار از نو یاد بگیرد کجا را بخواند." },
  { id: "print", label: "نشر و بسته", text: "کاغذ دروغ تصویر متحرک را نمی‌پذیرد. اگر شلوغ است، در چاپ بدتر می‌شود." },
] as const;

type Line = (typeof lines)[number]["id"];

function GraphicsPage() {
  const [line, setLine] = useState<Line>("all");
  const copy = lines.find((item) => item.id === line) ?? lines[0];
  const items = useMemo(() => {
    const all = byDiscipline("graphics");
    return line === "all" ? all : all.filter((item) => item.kind === line);
  }, [line]);

  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <p className="text-sm text-muted">گرافیک</p>
      <h1 className="mt-3 text-4xl font-semibold md:text-6xl">ثابت، به قصد.</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
        <div className="glass rounded-3xl p-6 md:p-10">
          <p className="text-sm text-muted">یک سطح، نه سه فونت</p>
          <p className="mt-6 text-4xl font-semibold leading-snug md:text-5xl">حاشیه را خلوت نگه دارید تا کلمه دیده شود.</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {lines.map((item) => {
              const active = line === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setLine(item.id)}
                  className={
                    "inline-flex min-h-11 items-center rounded-full px-4 text-sm " +
                    (active ? "bg-fg text-bg" : "border border-line")
                  }
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <p className="mt-6 max-w-lg leading-8 text-muted">{copy.text}</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <figure className="overflow-hidden rounded-3xl border border-line">
            <img src="/cats/black.jpg" alt="گربهٔ سیاه، نیمرخ، ثابت" className="portrait w-full object-cover" />
          </figure>
          <figure className="overflow-hidden rounded-3xl border border-line">
            <img src="/cats/cream.jpg" alt="گربهٔ کرم، نشسته، ثابت" className="portrait w-full object-cover" />
          </figure>
        </div>
      </div>
      <p className="mt-4 text-sm text-muted">این دو قاب حرکت نمی‌کنند. عمداً. گرافیک همین‌جا از ویدیو جدا می‌شود.</p>
      <div className="mt-10">
        <ProjectList items={items} />
      </div>
    </main>
  );
}
