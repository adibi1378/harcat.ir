import { useState } from "react";

export function Barg() {
  const [topic, setTopic] = useState("اطلس شاهنامه برای مخاطب عمومی");
  const [who, setWho] = useState("خواننده‌ای که دانشگاهی نیست");
  const [limit, setLimit] = useState("بدون نقل شعر بلند؛ هر مدخل حداکثر شش خط");
  const empty = topic.trim().length === 0;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <form className="space-y-4" onSubmit={(event) => event.preventDefault()}>
        <Field label="موضوع" value={topic} onChange={setTopic} />
        <Field label="مخاطب" value={who} onChange={setWho} />
        <Field label="محدودیت" value={limit} onChange={setLimit} />
        <p className="text-sm leading-6 text-muted">
          برگ مدل زبانی ندارد. همان جمله‌ای که می‌نویسید روی صفحه می‌نشیند. اگر بعداً هوش به آن اضافه شود، این قاب همان قاب است.
        </p>
      </form>
      <article className="glass min-h-72 rounded-3xl p-6">
        <p className="text-xs text-muted" dir="ltr">
          harcat / barg
        </p>
        {empty ? (
          <h3 className="mt-8 text-2xl font-semibold">موضوع خالی است. گربه هم روی کاغذ خوابیده.</h3>
        ) : (
          <>
            <h3 className="mt-8 text-3xl font-semibold">{topic}</h3>
            <dl className="mt-8 space-y-4 text-sm leading-6">
              <div>
                <dt className="text-muted">مخاطب</dt>
                <dd>{who || "—"}</dd>
              </div>
              <div>
                <dt className="text-muted">محدودیت</dt>
                <dd>{limit || "—"}</dd>
              </div>
              <div>
                <dt className="text-muted">حرکت پیشنهادی</dt>
                <dd>یک صفحه، یک مسیر، بدون مقدمهٔ اضافه.</dd>
              </div>
            </dl>
          </>
        )}
      </article>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="text-sm text-muted">{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full rounded-2xl border border-line bg-bg px-4 py-3 text-base outline-none focus-visible:border-accent"
      />
    </label>
  );
}
