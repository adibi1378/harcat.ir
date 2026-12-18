import { useState } from "react";

const labels: Record<string, string> = {
  brief: "خلاصه",
  cut: "نسخه",
  deliver: "تحویل",
  cat: "گربه",
};

const initial = ["cut", "cat", "deliver", "brief"];

function solved(slots: string[]): boolean {
  return slots[0] === "brief" && slots[1] === "cut" && slots[2] === "deliver" && slots[3] === "cat";
}

function scramble(): string[] {
  const items = ["brief", "cut", "deliver", "cat"];
  for (let index = items.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    const current = items[index] ?? "cat";
    items[index] = items[swap] ?? "cat";
    items[swap] = current;
  }
  if (solved(items)) return scramble();
  return items;
}

export function Desk() {
  const [slots, setSlots] = useState(initial);
  const [picked, setPicked] = useState<number | null>(null);
  const [note, setNote] = useState("سه برگ باید به ترتیب بنشینند. گربه آخر می‌ایستد، نه وسط جمله.");
  const won = solved(slots);

  function onSlot(index: number) {
    if (won) return;
    if (picked === null) {
      setPicked(index);
      return;
    }
    if (picked === index) {
      setPicked(null);
      return;
    }
    setSlots((prev) => {
      const next = [...prev];
      const from = next[picked] ?? "cat";
      next[picked] = next[index] ?? "cat";
      next[index] = from;
      return next;
    });
    setPicked(null);
    setNote("جابه‌جا شد.");
  }

  function askCat() {
    if (won) return;
    setSlots((prev) => {
      const from = prev.indexOf("cat");
      let to = from;
      while (to === from) to = Math.floor(Math.random() * prev.length);
      const next = [...prev];
      next[from] = next[to] ?? "brief";
      next[to] = "cat";
      return next;
    });
    setPicked(null);
    setNote("جابه‌جا شد. مؤدب بود، ولی هنوز گربه است.");
  }

  return (
    <div className="glass rounded-3xl p-5 md:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted">نمونهٔ بازی</p>
          <h3 className="mt-1 text-2xl font-semibold">میز</h3>
        </div>
        <p className="max-w-sm text-sm leading-6 text-muted">{won ? "مرتب شد. گربه هم جا دارد." : note}</p>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {slots.map((id, index) => {
          const active = picked === index;
          return (
            <button
              key={`${id}-${index}`}
              type="button"
              onClick={() => onSlot(index)}
              aria-pressed={active}
              className={
                "portrait flex flex-col justify-between rounded-2xl border p-3 text-start " +
                (active ? "border-accent bg-bg" : "border-line bg-bg")
              }
            >
              <span className="text-xs text-muted tabular-nums">{index + 1}</span>
              {id === "cat" ? (
                <img src="/cats/ginger.jpg" alt="گربهٔ زنجبیلی روی کاغذ" className="h-24 w-full rounded-xl object-cover" />
              ) : (
                <span className="text-xl font-medium">{labels[id]}</span>
              )}
              <span className="text-xs text-muted">{id === "cat" ? "ساکن موقت" : "سند"}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={askCat}
          disabled={won}
          className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm text-on-accent disabled:opacity-40"
        >
          گربه، لطفاً
        </button>
        <button
          type="button"
          onClick={() => {
            setSlots(scramble());
            setPicked(null);
            setNote("دوباره به‌هم ریخت. این بار هم قاعده همان است.");
          }}
          className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm"
        >
          به‌هم ریختن
        </button>
      </div>
    </div>
  );
}
