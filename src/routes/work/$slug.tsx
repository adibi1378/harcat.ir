import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { disciplineLabel, getProject } from "@/lib/content";
import { siteUrl } from "@/lib/site-url";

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
  const linkHref = project.link
    ? project.link.href.startsWith("http")
      ? project.link.href
      : siteUrl(project.link.href)
    : undefined;

  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <Link to="/work" className="inline-flex min-h-11 items-center text-sm text-muted">
        کارها
      </Link>
      <p className="mt-6 text-sm text-muted">
        {disciplineLabel[project.discipline]}
        {project.kindLabel !== disciplineLabel[project.discipline] ? (
          <>
            <span className="px-2">/</span>
            {project.kindLabel}
          </>
        ) : null}
      </p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold md:text-6xl">{project.title}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-8">{project.description}</p>

      <dl className="mt-10 grid gap-4 border-y border-line py-6 sm:grid-cols-3">
        <Meta label="مشتری" value={project.client} />
        <Meta label="سال" value={project.year} />
        <Meta label="شکل" value={project.kindLabel} />
      </dl>

      <figure className="mt-10 overflow-hidden rounded-3xl border border-line bg-cream">
        <img
          src={project.image}
          alt={project.alt}
          className="mx-auto max-h-[70vh] w-full max-w-4xl object-contain"
        />
      </figure>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span key={tag} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
            {tag}
          </span>
        ))}
      </div>

      {project.link ? (
        <a
          href={linkHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-5 text-sm text-on-accent"
        >
          {project.link.label}
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      ) : null}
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
