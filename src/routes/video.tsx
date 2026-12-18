import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Film } from "@/components/site/film";
import { ProjectList } from "@/components/site/project-list";
import { byDiscipline } from "@/lib/content";

export const Route = createFileRoute("/video")({
  head: () => ({ meta: [{ title: "ویدیو — استودیو حرکت" }] }),
  component: VideoPage,
});

const lines = [
  { id: "all", label: "همه", text: "سه شکل. هر کدام قاعدهٔ خودش را دارد و با بقیه قاطی نمی‌شود." },
  { id: "motion", label: "موشن‌گرافی", text: "حرکت برای فهمیدن علامت یا عنوان. نه برای پر کردن سکوت." },
  { id: "teaser", label: "تیزر و کلیپ", text: "کوتاه، قابل‌برش، و بدون شعاری که محصول را بپوشاند." },
  { id: "documentary", label: "مستند", text: "زمان بیشتر، جمله کمتر. اگر فضا حرف می‌زند، گوینده کنار می‌رود." },
] as const;

type Line = (typeof lines)[number]["id"];

function VideoPage() {
  const [line, setLine] = useState<Line>("all");
  const copy = lines.find((item) => item.id === line) ?? lines[0];
  const items = useMemo(() => {
    const all = byDiscipline("video");
    return line === "all" ? all : all.filter((item) => item.kind === line);
  }, [line]);

  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <p className="text-sm text-muted">ویدیو</p>
      <h1 className="mt-3 text-4xl font-semibold md:text-6xl">تصویر، فقط به اندازهٔ لازم.</h1>
      <div className="mt-8 grid gap-8 md:grid-cols-[1fr_1fr] md:items-center">
        <div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="شکل ویدیو">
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
                    (active ? "bg-fg text-bg" : "border border-line text-muted")
                  }
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <p className="mt-6 max-w-md leading-8 text-muted">{copy.text}</p>
        </div>
        <Film
          src="/cats/tabby.mp4"
          poster="/cats/tabby.jpg"
          label="راه‌راه، دو قدم. نمونهٔ حرکتِ کوتاه، نه نمایش."
        />
      </div>
      <div className="mt-12">
        <ProjectList items={items} />
      </div>
    </main>
  );
}
