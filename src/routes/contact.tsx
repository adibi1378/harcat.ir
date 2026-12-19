import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, Instagram, MessageCircle, Phone, Play } from "lucide-react";
import { useState } from "react";
import { profile } from "@/lib/portfolio";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "تماس — استودیو حرکت" }] }),
  component: ContactPage,
});

function ContactPage() {
  const [name, setName] = useState("");
  const [type, setType] = useState("پروژه جدید");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (name.trim().length < 2 || message.trim().length < 8) {
      setError("نام و توضیح کوتاه پروژه لازم است تا پیام کامل ساخته شود.");
      return;
    }
    setError("");
    const text = [
      "سلام،",
      `من ${name.trim()} هستم.`,
      `نوع همکاری: ${type}`,
      "",
      message.trim(),
    ].join("\n");
    window.open(`${profile.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <main className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p className="text-sm text-muted">تماس</p>
        <h1 className="mt-3 text-4xl font-semibold md:text-5xl">بیایید یک روایت خوب بسازیم.</h1>
        <p className="mt-5 leading-8 text-muted">
          اگر برای برند، رویداد یا مجموعه‌تان به هویت بصری، تیزر یا محتوای رسانه‌ای نیاز دارید — یا
          دنبال همکاری بلندمدت هستید — یک پیام کافی است. معمولاً در همان روز پاسخ می‌دهم.
        </p>

        <ul className="mt-8 space-y-3 text-sm">
          <li>
            <a
              href={profile.phoneHref}
              className="glass flex min-h-14 items-center gap-3 rounded-2xl px-4"
            >
              <Phone className="size-5 text-accent" aria-hidden="true" />
              <span>
                <span className="block text-xs text-muted">تماس، تلگرام، ایتا و بله</span>
                <span className="mt-1 block" dir="ltr">
                  {profile.phoneDisplay}
                </span>
              </span>
            </a>
          </li>
          <li>
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="glass flex min-h-14 items-center gap-3 rounded-2xl px-4"
            >
              <MessageCircle className="size-5 text-accent" aria-hidden="true" />
              <span>
                <span className="block text-xs text-muted">واتساپ</span>
                <span className="mt-1 block">ارسال پیام سریع</span>
              </span>
            </a>
          </li>
          <li>
            <a
              href={profile.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="glass flex min-h-14 items-center gap-3 rounded-2xl px-4"
            >
              <Instagram className="size-5 text-accent" aria-hidden="true" />
              <span>
                <span className="block text-xs text-muted">اینستاگرام</span>
                <span className="mt-1 block" dir="ltr">
                  instagram.com/adibi.design
                </span>
              </span>
            </a>
          </li>
          <li>
            <a
              href={profile.aparat}
              target="_blank"
              rel="noopener noreferrer"
              className="glass flex min-h-14 items-center gap-3 rounded-2xl px-4"
            >
              <Play className="size-5 text-accent" aria-hidden="true" />
              <span>
                <span className="block text-xs text-muted">آپارات</span>
                <span className="mt-1 block" dir="ltr">
                  aparat.com/moh_adibi
                </span>
              </span>
            </a>
          </li>
        </ul>
      </div>

      <form className="glass rounded-3xl p-5 md:p-8" onSubmit={submit}>
        <h2 className="text-xl font-semibold">پیام سریع برای شروع</h2>
        <p className="mt-3 text-sm leading-7 text-muted">
          فرم را پر کنید؛ متن پیام آماده می‌شود و مستقیم در واتساپ باز می‌شود. نیازی به ایمیل یا
          ثبت‌نام نیست.
        </p>

        <label className="mt-6 block text-sm">
          نام شما
          <input
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="مثلاً سارا محمدی"
            autoComplete="name"
            className="mt-2 w-full rounded-2xl border border-line bg-bg px-4 py-3 text-base outline-none focus-visible:border-accent"
          />
        </label>

        <label className="mt-4 block text-sm">
          نوع همکاری
          <select
            value={type}
            onChange={(event) => setType(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-line bg-bg px-4 py-3 text-base outline-none focus-visible:border-accent"
          >
            <option>پروژه جدید</option>
            <option>استخدام / همکاری بلندمدت</option>
            <option>مشاوره و طراحی</option>
            <option>سایر</option>
          </select>
        </label>

        <label className="mt-4 block text-sm">
          درباره پروژه بنویسید
          <textarea
            required
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            rows={5}
            placeholder="چه چیزی می‌سازیم؟ مخاطب کیست و چه زمانی نیاز دارید؟"
            className="mt-2 w-full rounded-2xl border border-line bg-bg px-4 py-3 text-base outline-none focus-visible:border-accent"
          />
        </label>

        {error ? <p className="mt-4 text-sm text-accent">{error}</p> : null}

        <button
          type="submit"
          className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-5 text-sm text-on-accent"
        >
          ارسال در واتساپ
          <ExternalLink className="size-4" aria-hidden="true" />
        </button>
        <p className="mt-4 text-xs leading-6 text-muted">
          شماره تماس: {profile.phoneDisplay} — فعال در تلگرام، ایتا، بله و واتساپ
        </p>
      </form>
    </main>
  );
}
