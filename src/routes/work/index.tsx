import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ProjectList } from "@/components/site/project-list";
import { disciplineLabel, projects, type Discipline } from "@/lib/content";

export const Route = createFileRoute("/work/")({
  head: () => ({ meta: [{ title: "کار — استودیو حرکت" }] }),
  component: WorkPage,
});

const filters = ["all", "video", "graphics", "ai"] as const;
type Filter = (typeof filters)[number];

function WorkPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const items = useMemo(
    () => (filter === "all" ? projects : projects.filter((item) => item.discipline === filter)),
    [filter],
  );

  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <p className="text-sm text-muted">نمونه‌کار</p>
      <h1 className="mt-3 text-4xl font-semibold md:text-6xl">کار، بدون پوشهٔ اضافه.</h1>
      <p className="mt-5 max-w-2xl leading-8 text-muted">
        هر ردیف یک کار واقعی از پورتفولیوی استودیو حرکت است؛ از هویت بصری و پوستر تا کمپین،
        تصویرسازی با هوش مصنوعی، تیزر و بازی.
      </p>
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="فیلتر رشته">
        {filters.map((key) => {
          const active = filter === key;
          const label = key === "all" ? "همه" : disciplineLabel[key as Discipline];
          return (
            <button
              key={key}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(key)}
              className={
                "inline-flex min-h-11 items-center rounded-full px-4 text-sm " +
                (active ? "bg-fg text-bg" : "border border-line text-muted")
              }
            >
              {label}
            </button>
          );
        })}
      </div>
      <div className="mt-8">
        <ProjectList items={items} />
      </div>
    </main>
  );
}
