import {
  game,
  portfolioVideos,
  portfolioWorks,
  workCategoryLabel,
  type WorkCategory,
} from "./portfolio";

export type Discipline = "video" | "graphics" | "ai";

export type Project = {
  slug: string;
  title: string;
  client: string;
  year: string;
  discipline: Discipline;
  kind: string;
  kindLabel: string;
  summary: string;
  description: string;
  tags: string[];
  image: string;
  alt: string;
  link?: { label: string; href: string; external: boolean };
};

export const disciplineLabel: Record<Discipline, string> = {
  video: "ویدیو",
  graphics: "گرافیک",
  ai: "هوش مصنوعی",
};

const faDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

export function faNum(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => faDigits[Number(digit)] ?? digit);
}

function workKind(cat: WorkCategory): string {
  return cat;
}

const workProjects: Project[] = portfolioWorks.map((work) => {
  const primaryCategory = work.cats[0] ?? "poster";
  return {
    slug: work.slug,
    title: work.title,
    client: work.client,
    year: work.year,
    discipline: work.cats.includes("ai") ? "ai" : "graphics",
    kind: workKind(primaryCategory),
    kindLabel: workCategoryLabel[primaryCategory],
    summary: work.description,
    description: work.description,
    tags: work.tags,
    image: work.image,
    alt: work.alt,
  };
});

const videoProjects: Project[] = portfolioVideos.map((video) => {
  const kindLabel = video.meta.includes("موشن")
    ? "موشن گرافیک"
    : video.meta.includes("تلویزیونی")
      ? "آیتم تلویزیونی"
      : "تیزر و کلیپ";
  return {
    slug: `video-${video.id}`,
    title: video.title,
    client: "پروژه ویدیویی",
    year: video.meta.match(/۱[۴۳]۰[۰-۹]/)?.[0] ?? "—",
    discipline: "video",
    kind: "video",
    kindLabel,
    summary: video.meta,
    description: video.meta,
    tags: ["ویدیو", kindLabel],
    image: video.image,
    alt: video.alt,
    link: {
      label: "تماشا در آپارات",
      href: `https://www.aparat.com/v/${video.id}`,
      external: true,
    },
  };
});

const gameProject: Project = {
  slug: game.slug,
  title: game.title,
  client: "استودیو حرکت",
  year: "۱۴۰۴",
  discipline: "ai",
  kind: "game",
  kindLabel: "بازی",
  summary: game.description,
  description: game.description,
  tags: ["بازی", "اول‌شخص", "سه‌بعدی", "یزد"],
  image: game.cover,
  alt: game.coverAlt,
  link: {
    label: game.buttonLabel,
    href: game.href,
    external: true,
  },
};

export const projects: Project[] = [...workProjects, ...videoProjects, gameProject];

export function getProject(slug: string): Project | undefined {
  return projects.find((item) => item.slug === slug);
}

export function byDiscipline(discipline: Discipline): Project[] {
  return projects.filter((item) => item.discipline === discipline);
}
