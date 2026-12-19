import { Link } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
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
            className="group grid grid-cols-[4.5rem_1fr_auto] items-center gap-4 py-4 sm:grid-cols-[2.5rem_5.5rem_1fr_auto]"
          >
            <span className="hidden text-sm text-muted tabular-nums sm:block">
              {faNum(String(index + 1).padStart(2, "0"))}
            </span>
            <img
              src={project.image}
              alt={project.alt}
              loading="lazy"
              className="h-20 w-18 rounded-xl border border-line object-cover sm:h-20 sm:w-22"
            />
            <span className="min-w-0">
              <span className="block font-medium transition-colors group-hover:text-accent">
                {project.title}
              </span>
              <span className="mt-1 block text-sm text-muted">
                {project.kindLabel}
                <span className="px-2 text-line">/</span>
                {project.year}
              </span>
              <span className="mt-1 hidden text-sm text-muted sm:block">{project.summary}</span>
            </span>
            <ChevronLeft className="size-5 text-muted" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
