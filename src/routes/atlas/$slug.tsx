import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { faNum } from "@/lib/content";
import {
  atlasMeta,
  eraLabel,
  figures,
  isAtlasSlug,
  surahs,
  yazdEvents,
  yazdPhaseLabel,
  type Era,
  type YazdPhase,
} from "@/lib/atlases";

export const Route = createFileRoute("/atlas/$slug")({
  loader: ({ params }) => {
    if (!isAtlasSlug(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData ? `${atlasMeta[loaderData.slug].title} — استودیو حرکت` : "استودیو حرکت",
      },
    ],
  }),
  component: AtlasPage,
  notFoundComponent: () => (
    <main className="mx-auto max-w-6xl px-5 py-20">
      <h1 className="text-3xl font-semibold">این اطلس را نداریم.</h1>
    </main>
  ),
});

function useRead(slug: string) {
  const key = `harcat-read-${slug}`;
  const [read, setRead] = useState<string[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem(key);
    if (!raw) return;
    try {
      const data: unknown = JSON.parse(raw);
      if (!Array.isArray(data)) return;
      setRead(data.filter((item): item is string => typeof item === "string"));
    } catch {
      /* نگه داشتن فهرست خالی */
    }
  }, [key]);

  const mark = useCallback(
    (id: string) => {
      setRead((prev) => {
        if (prev.includes(id)) return prev;
        const next = [...prev, id];
        localStorage.setItem(key, JSON.stringify(next));
        return next;
      });
    },
    [key],
  );

  return { read, mark };
}

function AtlasPage() {
  const { slug } = Route.useLoaderData();
  const meta = atlasMeta[slug];
  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <Link to="/ai" className="inline-flex min-h-11 items-center text-sm text-muted">
        هوش مصنوعی
      </Link>
      <p className="mt-6 text-sm text-muted">{meta.kicker}</p>
      <h1 className="mt-3 text-4xl font-semibold md:text-6xl">{meta.title}</h1>
      <p className="mt-5 max-w-2xl leading-8 text-muted">{meta.lede}</p>
      <div className="mt-10">
        {slug === "shahnameh" ? <Shahnameh /> : null}
        {slug === "quran" ? <Quran /> : null}
        {slug === "yazd" ? <Yazd /> : null}
      </div>
    </main>
  );
}

function Shahnameh() {
  const { read, mark } = useRead("shahnameh");
  const [era, setEra] = useState<Era | "all">("all");
  const [query, setQuery] = useState("");
  const [current, setCurrent] = useState(figures[8]?.id ?? "rostam");
  const list = useMemo(() => {
    return figures.filter((figure) => {
      const eraOk = era === "all" || figure.era === era;
      const q = query.trim();
      const textOk = q.length === 0 || figure.name.includes(q) || figure.role.includes(q);
      return eraOk && textOk;
    });
  }, [era, query]);
  const active = figures.find((figure) => figure.id === current) ?? list[0];

  useEffect(() => {
    if (active) mark(active.id);
  }, [active, mark]);

  return (
    <Explorer
      readCount={read.length}
      total={figures.length}
      filters={
        <>
          <Chip active={era === "all"} onClick={() => setEra("all")}>
            همه
          </Chip>
          {(Object.keys(eraLabel) as Era[]).map((key) => (
            <Chip key={key} active={era === key} onClick={() => setEra(key)}>
              {eraLabel[key]}
            </Chip>
          ))}
          <Search value={query} onChange={setQuery} placeholder="نام یا نقش" />
        </>
      }
      list={
        list.length === 0 ? (
          <p className="text-sm text-muted">کسی با این نام در این نسخه نیست.</p>
        ) : (
          <ul className="max-h-[28rem] space-y-1 overflow-auto">
            {list.map((figure) => (
              <li key={figure.id}>
                <button
                  type="button"
                  onClick={() => setCurrent(figure.id)}
                  className={
                    "flex min-h-11 w-full items-center justify-between rounded-2xl px-3 text-start " +
                    (figure.id === active?.id ? "bg-fg text-bg" : "hover:bg-bg")
                  }
                >
                  <span>{figure.name}</span>
                  <span className={figure.id === active?.id ? "text-bg/80" : "text-muted"}>
                    {read.includes(figure.id) ? "خوانده" : eraLabel[figure.era]}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )
      }
      detail={
        active ? (
          <div>
            <p className="text-sm text-muted">{eraLabel[active.era]}</p>
            <h2 className="mt-2 text-3xl font-semibold">{active.name}</h2>
            <p className="mt-2 text-sm text-accent">{active.role}</p>
            <p className="mt-5 leading-8">{active.summary}</p>
            {active.links.length > 0 ? (
              <div className="mt-6">
                <p className="text-sm text-muted">نسبت</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {active.links.map((id) => {
                    const linked = figures.find((figure) => figure.id === id);
                    if (!linked) return null;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => {
                          setCurrent(id);
                          setEra("all");
                          setQuery("");
                        }}
                        className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm"
                      >
                        {linked.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>
        ) : null
      }
    />
  );
}

function Quran() {
  const { read, mark } = useRead("quran");
  const [place, setPlace] = useState<"all" | "makki" | "madani">("all");
  const [query, setQuery] = useState("");
  const [current, setCurrent] = useState(surahs[0]?.id ?? "fatiha");
  const list = useMemo(() => {
    return surahs.filter((surah) => {
      const placeOk = place === "all" || surah.place === place;
      const q = query.trim();
      const textOk = q.length === 0 || surah.name.includes(q) || faNum(surah.n).includes(q) || String(surah.n).includes(q);
      return placeOk && textOk;
    });
  }, [place, query]);
  const active = surahs.find((surah) => surah.id === current) ?? list[0];

  useEffect(() => {
    if (active) mark(active.id);
  }, [active, mark]);

  return (
    <Explorer
      readCount={read.length}
      total={surahs.length}
      filters={
        <>
          <Chip active={place === "all"} onClick={() => setPlace("all")}>
            همه
          </Chip>
          <Chip active={place === "makki"} onClick={() => setPlace("makki")}>
            مکی
          </Chip>
          <Chip active={place === "madani"} onClick={() => setPlace("madani")}>
            مدنی
          </Chip>
          <Search value={query} onChange={setQuery} placeholder="نام یا شماره" />
        </>
      }
      list={
        <ul className="grid max-h-[28rem] grid-cols-2 gap-2 overflow-auto sm:grid-cols-3">
          {list.map((surah) => (
            <li key={surah.id}>
              <button
                type="button"
                onClick={() => setCurrent(surah.id)}
                className={
                  "flex min-h-16 w-full flex-col justify-center rounded-2xl border px-3 text-start " +
                  (surah.id === active?.id ? "border-fg bg-fg text-bg" : "border-line")
                }
              >
                <span className="text-xs tabular-nums">{faNum(surah.n)}</span>
                <span className="font-medium">{surah.name}</span>
              </button>
            </li>
          ))}
        </ul>
      }
      detail={
        active ? (
          <div>
            <p className="text-sm text-muted">سورهٔ {faNum(active.n)} از مصحف</p>
            <h2 className="mt-2 text-3xl font-semibold">{active.name}</h2>
            <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-muted">آیات</dt>
                <dd className="mt-1 tabular-nums">{faNum(active.ayah)}</dd>
              </div>
              <div>
                <dt className="text-muted">مکان نزول</dt>
                <dd className="mt-1">
                  {active.place === "makki" ? "مکی" : "مدنی"}
                  {active.placeNote ? ` · ${active.placeNote}` : ""}
                </dd>
              </div>
            </dl>
            <p className="mt-5 leading-8">{active.about}</p>
            <p className="mt-4 text-sm text-muted">
              {read.includes(active.id) ? "این مدخل را در همین مرورگر باز کرده‌اید." : "هنوز این مدخل را باز نکرده بودید."}
            </p>
          </div>
        ) : (
          <p className="text-muted">سوره‌ای با این جستجو در برگزیده‌ها نیست.</p>
        )
      }
    />
  );
}

function Yazd() {
  const { read, mark } = useRead("yazd");
  const [phase, setPhase] = useState<YazdPhase | "all">("all");
  const [current, setCurrent] = useState(yazdEvents[0]?.id ?? "governors");
  const list = yazdEvents.filter((event) => phase === "all" || event.phase === phase);
  const active = yazdEvents.find((event) => event.id === current) ?? list[0];

  useEffect(() => {
    if (active) mark(active.id);
  }, [active, mark]);

  return (
    <Explorer
      readCount={read.length}
      total={yazdEvents.length}
      filters={
        <>
          <Chip active={phase === "all"} onClick={() => setPhase("all")}>
            همه
          </Chip>
          {(Object.keys(yazdPhaseLabel) as YazdPhase[]).map((key) => (
            <Chip key={key} active={phase === key} onClick={() => setPhase(key)}>
              {yazdPhaseLabel[key]}
            </Chip>
          ))}
        </>
      }
      list={
        <ol className="max-h-[28rem] space-y-3 overflow-auto">
          {list.map((event, index) => (
            <li key={event.id}>
              <button
                type="button"
                onClick={() => setCurrent(event.id)}
                className={
                  "w-full rounded-2xl border px-4 py-3 text-start " +
                  (event.id === active?.id ? "border-fg bg-fg text-bg" : "border-line")
                }
              >
                <span className="text-xs tabular-nums">{faNum(index + 1)}</span>
                <span className="mt-1 block font-medium">{event.title}</span>
                <span className={"mt-1 block text-xs " + (event.id === active?.id ? "text-bg/80" : "text-muted")}>
                  {yazdPhaseLabel[event.phase]}
                  {read.includes(event.id) ? " · خوانده" : ""}
                </span>
              </button>
            </li>
          ))}
        </ol>
      }
      detail={
        active ? (
          <div>
            <p className="text-sm text-muted">{yazdPhaseLabel[active.phase]}</p>
            <h2 className="mt-2 text-3xl font-semibold">{active.title}</h2>
            <p className="mt-5 leading-8">{active.body}</p>
          </div>
        ) : null
      }
    />
  );
}

function Explorer({
  filters,
  list,
  detail,
  readCount,
  total,
}: {
  filters: React.ReactNode;
  list: React.ReactNode;
  detail: React.ReactNode;
  readCount: number;
  total: number;
}) {
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">{filters}</div>
      <p className="mt-4 text-sm text-muted tabular-nums">
        {faNum(readCount)} از {faNum(total)} مدخل در این مرورگر باز شده است.
      </p>
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="glass rounded-3xl p-3">{list}</div>
        <article className="glass rounded-3xl p-6 lg:sticky lg:top-24">{detail}</article>
      </div>
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={
        "inline-flex min-h-11 items-center rounded-full px-4 text-sm " +
        (active ? "bg-fg text-bg" : "border border-line text-muted")
      }
    >
      {children}
    </button>
  );
}

function Search({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <input
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      aria-label={placeholder}
      className="min-h-11 w-full rounded-full border border-line bg-bg px-4 text-base outline-none focus-visible:border-accent sm:w-52"
    />
  );
}
