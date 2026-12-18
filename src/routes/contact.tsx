import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "تماس — استودیو حرکت" }] }),
  component: ContactPage,
});

type Brief = {
  name: string;
  org: string;
  line: string;
  message: string;
};

const empty: Brief = { name: "", org: "", line: "ویدیو", message: "" };
const storageKey = "harcat-brief";

function ContactPage() {
  const [brief, setBrief] = useState<Brief>(empty);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return;
    try {
      const data: unknown = JSON.parse(raw);
      if (!data || typeof data !== "object") return;
      const record = data as Partial<Brief>;
      setBrief({
        name: typeof record.name === "string" ? record.name : "",
        org: typeof record.org === "string" ? record.org : "",
        line: typeof record.line === "string" ? record.line : "ویدیو",
        message: typeof record.message === "string" ? record.message : "",
      });
    } catch {
      /* فرم خالی می‌ماند */
    }
  }, []);

  function update(partial: Partial<Brief>) {
    setBrief((prev) => {
      const next = { ...prev, ...partial };
      localStorage.setItem(storageKey, JSON.stringify(next));
      return next;
    });
    setSent(false);
  }

  return (
    <main className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[0.8fr_1.2fr]">
      <div>
        <p className="text-sm text-muted">تماس</p>
        <h1 className="mt-3 text-4xl font-semibold md:text-5xl">یک صفحه کافی است.</h1>
        <p className="mt-5 leading-8 text-muted">
          نام، موضوع، و اینکه کار از کدام رشته است. پیش‌نویس همین‌جا در مرورگر می‌ماند تا اگر تب را ببندید، جمله گم نشود.
        </p>
        <p className="mt-6 text-sm leading-7 text-muted">این فرم به صندوقی وصل نیست. رسیدش واقعی است، ارسالِ پشت‌صحنه‌اش نه. برای نسخهٔ بعدی، آدرس را می‌گذارید.</p>
      </div>
      <form
        className="glass rounded-3xl p-5 md:p-8"
        onSubmit={(event) => {
          event.preventDefault();
          if (brief.name.trim().length < 2 || brief.message.trim().length < 8) {
            setError("نام و یک توضیح کوتاه لازم است. گربه به‌جای شما نمی‌نویسد.");
            setSent(false);
            return;
          }
          setError("");
          setSent(true);
        }}
      >
        <label className="block text-sm">
          نام
          <input
            required
            value={brief.name}
            onChange={(event) => update({ name: event.target.value })}
            className="mt-2 w-full rounded-2xl border border-line bg-bg px-4 py-3 text-base outline-none focus-visible:border-accent"
            autoComplete="name"
          />
        </label>
        <label className="mt-4 block text-sm">
          سازمان، اگر هست
          <input
            value={brief.org}
            onChange={(event) => update({ org: event.target.value })}
            className="mt-2 w-full rounded-2xl border border-line bg-bg px-4 py-3 text-base outline-none focus-visible:border-accent"
            autoComplete="organization"
          />
        </label>
        <label className="mt-4 block text-sm">
          رشته
          <select
            value={brief.line}
            onChange={(event) => update({ line: event.target.value })}
            className="mt-2 w-full rounded-2xl border border-line bg-bg px-4 py-3 text-base outline-none focus-visible:border-accent"
          >
            <option>ویدیو</option>
            <option>گرافیک</option>
            <option>هوش مصنوعی</option>
            <option>هنوز نمی‌دانم</option>
          </select>
        </label>
        <label className="mt-4 block text-sm">
          کار
          <textarea
            required
            value={brief.message}
            onChange={(event) => update({ message: event.target.value })}
            rows={5}
            className="mt-2 w-full rounded-2xl border border-line bg-bg px-4 py-3 text-base outline-none focus-visible:border-accent"
          />
        </label>
        {error ? <p className="mt-4 text-sm text-accent">{error}</p> : null}
        {sent ? (
          <p className="mt-4 text-sm leading-7">
            رسید، {brief.name}. اگر کار واقعی باشد، جواب را یک انسان می‌نویسد. گربه نه. رشته: {brief.line}.
          </p>
        ) : null}
        <button
          type="submit"
          className="mt-6 inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm text-on-accent"
        >
          ثبت روی میز
        </button>
      </form>
    </main>
  );
}
