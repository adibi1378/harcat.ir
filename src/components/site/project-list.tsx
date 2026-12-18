import { Link } from "@tanstack/react-router";
import { faNum, type Project } from "@/lib/content";

export function ProjectList({ items }: { items: Project[] }) {
  if (items.length === 0) {
    return <p className="py-10 text-muted">در این دسته هنوز نمونه‌ای نگذاشته‌ایم.</p>;
  }

  return (
    <ul className="border-t border-line">
      {items.map((project, index) => (
        <li key={project.slug} className="border-b border-line">
          <Link
            to="/work/$slug"
            params={{ slug: project.slug }}
            className="grid min-h-16 grid-cols-[2.5rem_1fr] items-baseline gap-x-4 py-5 sm:grid-cols-[2.5rem_1fr_auto] sm:items-center"
          >
            <span className="text-sm text-muted tabular-nums">{faNum(String(index + 1).padStart(2, "0"))}</span>
            <span className="min-w-0">
              <span className="block font-medium">{project.title}</span>
              <span className="mt-1 block text-sm text-muted">{project.summary}</span>
            </span>
            <span className="col-start-2 mt-2 text-sm text-muted sm:col-start-auto sm:mt-0 sm:text-end">
              {project.kindLabel}
              <span className="px-2 text-line">/</span>
              {project.year}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
