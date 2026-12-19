import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, resolve, join } from "node:path";
import { chromium } from "playwright";

const root = resolve("dist-pages");
const prefix = (process.env.PAGES_BASE || "/harcat.ir/").replace(/\/$/, "");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css",
  ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".mp4": "video/mp4",
  ".svg": "image/svg+xml", ".ttf": "font/ttf", ".woff2": "font/woff2" };
const server = createServer(async (req, res) => {
  try {
    const path = new URL(req.url, "http://localhost").pathname;
    if (path !== prefix && !path.startsWith(prefix + "/")) throw new Error("Wrong base");
    let file = resolve(root, "." + decodeURIComponent(path.slice(prefix.length) || "/"));
    if (file !== root && !file.startsWith(root + "\\") && !file.startsWith(root + "/")) throw new Error("Invalid path");
    if ((await stat(file)).isDirectory()) file = join(file, "index.html");
    const data = await readFile(file);
    res.writeHead(200, { "content-type": types[extname(file).toLowerCase()] || "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end();
  }
});
await new Promise((done) => server.listen(0, "127.0.0.1", done));
let browser;
try {
  browser = await chromium.launch({
    channel: "chrome",
    headless: true,
    args: ["--no-sandbox", "--enable-webgl", "--use-angle=swiftshader"],
  });
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  const origin = "http://127.0.0.1:" + server.address().port;
  for (const route of ["/", "/about/", "/games/", "/work/", "/work/shahr-badgirha/", "/graphics/", "/video/", "/ai/", "/contact/"]) {
    const response = await page.goto(origin + prefix + route);
    if (response.status() !== 200) throw new Error(route + ": HTTP " + response.status());
    await page.locator("main").first().waitFor();
    console.log("OK", route);
  }
  await page.goto(origin + prefix + "/games/");
  await page.locator("main").first().waitFor();
  const gameHref = await page
    .getByRole("link", { name: "برای شروع بازی کلیک کنید" })
    .getAttribute("href");
  if (gameHref !== `${prefix}/games/shahr-badgirha-v2.html`) {
    throw new Error(`Game link is wrong: ${gameHref}`);
  }
  console.log("OK game link", gameHref);

  const mediaPaths = [
    "/cats/desk.jpg",
    "/images/home/hero-man-cat.webp",
    "/images/portfolio/portrait.webp",
    "/images/portfolio/work-01.webp",
    "/images/games/shahr-badgirha-cover.webp",
    "/images/brand/harcat-logo-english-fur.webp",
    "/images/brand/harcat-logo-persian-black.webp",
    "/games/shahr-badgirha-v2.html",
    "/games/vendor/three.min.js",
  ];
  for (const mediaPath of mediaPaths) {
    const media = await page.request.get(origin + prefix + mediaPath);
    if (media.status() !== 200) throw new Error("Media missing: " + mediaPath);
  }
  console.log("OK media", mediaPaths.length);

  const gamePage = await browser.newPage();
  const gameErrors = [];
  gamePage.on("pageerror", (error) => gameErrors.push(error.message));
  gamePage.on("console", (message) => {
    if (message.type() === "error") gameErrors.push(message.text());
  });
  await gamePage.goto(origin + prefix + "/games/shahr-badgirha-v2.html");
  if ((await gamePage.title()) !== "شهر بادگیرها") throw new Error("Game title mismatch");
  await gamePage.locator("#go").click();
  await gamePage.waitForTimeout(500);
  if ((await gamePage.locator("canvas").count()) < 1) throw new Error("Game canvas missing");
  if (gameErrors.length) throw new Error("Game errors: " + gameErrors.join("\n"));
  await gamePage.close();
  console.log("OK game runs");

  if (errors.length) throw new Error(errors.join("\n"));
} finally {
  await browser?.close();
  server.close();
}
