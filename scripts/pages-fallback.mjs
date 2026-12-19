import { copyFile, mkdir, readFile } from "node:fs/promises";
import { resolve } from "node:path";

const output = resolve("dist-pages");
const [content, portfolio] = await Promise.all([
  readFile("src/lib/content.ts", "utf8"),
  readFile("src/lib/portfolio.ts", "utf8"),
]);
const slugs = new Set([
  ...[...content.matchAll(/slug:\s*"([a-z0-9-]+)"/g)].map((match) => match[1]),
  ...[...portfolio.matchAll(/slug:\s*"([a-z0-9-]+)"/g)].map((match) => match[1]),
]);
// صفحه‌های جزئیات ویدیوها در content.ts به‌صورت video-<id> ساخته می‌شوند.
const videosSection = portfolio
  .split("export const portfolioVideos")[1]
  ?.split("export const headerLogo")[0] ?? "";
for (const match of videosSection.matchAll(/id:\s*"([a-z0-9]+)"/g)) {
  slugs.add(`video-${match[1]}`);
}
const routes = new Set([
  "about", "ai", "contact", "games", "graphics", "video", "work",
  ...[...slugs].map((slug) => "work/" + slug),
]);
for (const route of routes) {
  const directory = resolve(output, route);
  await mkdir(directory, { recursive: true });
  await copyFile(resolve(output, "index.html"), resolve(directory, "index.html"));
}
await copyFile(resolve(output, "index.html"), resolve(output, "404.html"));
