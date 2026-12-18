import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { disciplineLabel, getProject } from "@/lib/content";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => ({
    meta: [{ title: loaderData ? `${loaderData.title} — استودیو حرکت` : "استودیو حرکت" }],
  }),
  component: CasePage,
  notFoundComponent: () => (
    <main className="mx-auto max-w-6xl px-5 py-20">
      <h1 className="text-3xl font-semibold">این کار را نداریم.</h1>
      <Link to="/work" className="mt-6 inline-flex min-h-11 items-center text-sm">
        بازگشت به کارها
      </Link>
    </main>
  ),
});

function CasePage() {
  const project = Route.useLoaderData();
  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <Link to="/work" className="inline-flex min-h-11 items-center text-sm text-muted">
        کارها
      </Link>
      <p className="mt-6 text-sm text-muted">
        {disciplineLabel[project.discipline]}
        <span className="px-2">/</span>
        {project.kindLabel}
      </p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold md:text-6xl">{project.title}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-8">{project.summary}</p>
      <dl className="mt-10 grid gap-4 border-y border-line py-6 sm:grid-cols-4">
        <Meta label="مشتری" value={project.client} />
        <Meta label="سال" value={project.year} />
        <Meta label="نقش" value={project.role} />
        <Meta label="شکل" value={project.kindLabel} />
      </dl>
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <section>
          <h2 className="text-sm text-muted">مسأله</h2>
          <p className="mt-3 leading-8">{project.problem}</p>
        </section>
        <section>
          <h2 className="text-sm text-muted">آنچه ساختیم</h2>
          <p className="mt-3 leading-8">{project.made}</p>
        </section>
      </div>
      {project.demo?.to === "/atlas/$slug" ? (
        <Link
          to="/atlas/$slug"
          params={{ slug: project.demo.slug }}
          className="mt-10 inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm text-on-accent"
        >
          {project.demo.label}
        </Link>
      ) : null}
      {project.demo?.to === "/ai" ? (
        <Link
          to="/ai"
          hash={project.demo.hash}
          className="mt-10 inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm text-on-accent"
        >
          {project.demo.label}
        </Link>
      ) : null}
      <p className="mt-10 text-sm text-muted">نمونهٔ نمایشی. عدد و نقل‌قول مشتری واقعی این‌جا نداریم، چون نداریم.</p>
    </main>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="mt-1">{value}</dd>
    </div>
  );
}
