const { chromium } = require("playwright");
const fs = require("fs");

const base = process.env.QA_BASE || "http://127.0.0.1:8080";
const routes = [
  ["/", "استودیو حرکت"],
  ["/about", "محمدحسین ادیبی"],
  ["/graphics", "هویت، پوستر و روایت بصری"],
  ["/video", "تصویر، وقتی حرکت می‌کند"],
  ["/ai", "تصویر، محتوا و بازی با هوش مصنوعی"],
  ["/games", "شهر بادگیرها"],
  ["/work", "کار، بدون پوشهٔ اضافه"],
  ["/work/shahr-badgirha", "شهر بادگیرها"],
  ["/contact", "بیایید یک روایت خوب بسازیم"],
];

(async () => {
  const browser = await chromium.launch({
    channel: "chrome",
    headless: true,
    args: ["--no-sandbox", "--enable-webgl", "--use-angle=swiftshader"],
  });
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  context.setDefaultTimeout(15000);
  const report = [];
  let failed = false;

  for (const [route, expected] of routes) {
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push("pageerror: " + error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push("console: " + message.text());
    });
    const response = await page.goto(base + route, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.locator("main").first().waitFor();
    await page.waitForTimeout(500);
    const info = await page.evaluate(() => ({
      text: document.body.innerText,
      brokenImages: [...document.images]
        .filter((img) => img.complete && img.naturalWidth === 0)
        .map((img) => img.currentSrc || img.src),
      imageSources: [
        ...new Set(
          [...document.images]
            .map((img) => img.getAttribute("src"))
            .filter((source) => Boolean(source)),
        ),
      ],
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      title: document.title,
      imgCount: document.images.length,
    }));
    for (const source of info.imageSources) {
      const imageResponse = await page.request.get(new URL(source, base + route).href);
      if (imageResponse.status() !== 200) info.brokenImages.push(`${source} (HTTP ${imageResponse.status()})`);
    }
    const ok =
      response.status() === 200 &&
      info.text.includes(expected) &&
      info.brokenImages.length === 0 &&
      errors.length === 0 &&
      info.overflow <= 1;
    if (!ok) failed = true;
    report.push({
      route,
      status: response.status(),
      expectedFound: info.text.includes(expected),
      brokenImages: info.brokenImages,
      horizontalOverflow: info.overflow,
      errors,
      title: info.title,
      imgCount: info.imgCount,
      ok,
    });

    if (route === "/") {
      await page.screenshot({ path: "screenshots/updated-home.png", fullPage: true });
      const forbidden = ["ساکن‌های دفتر", "سه اطلس", "هویت استودیو حرکت"].filter((text) =>
        info.text.includes(text),
      );
      report.push({ homeForbiddenTexts: forbidden });
      if (forbidden.length) failed = true;
      const heroWidth = await page.locator("main figure img").first().evaluate((element) => element.getBoundingClientRect().width);
      report.push({ homeHeroImageWidth: heroWidth });
      if (heroWidth > 340) failed = true;
    }
    if (route === "/about") {
      await page.screenshot({ path: "screenshots/updated-about.png", fullPage: true });
      const portrait = await page.locator('img[src*="portrait.webp"]').count();
      const brandSection = info.text.includes("لوگوتایپ‌های استودیو حرکت");
      const headerLogo = await page.locator('header img[src*="harcat-logo-english-fur.webp"]').count();
      const footerLogo = await page.locator('footer img[src*="harcat-logo-persian-black.webp"]').count();
      report.push({ aboutPortrait: portrait, aboutBrandSection: brandSection, headerLogo, footerLogo });
      if (portrait !== 1 || brandSection || headerLogo !== 1 || footerLogo !== 1) failed = true;
    }
    if (route === "/graphics") {
      await page.screenshot({ path: "screenshots/updated-graphics.png", fullPage: false });
      const cards = await page.locator("main ul > li > button").count();
      report.push({ graphicsCards: cards });
      if (cards !== 18) failed = true;
      await page.locator("main ul > li > button").first().click();
      await page.getByRole("dialog").waitFor();
      const dialogText = await page.getByRole("dialog").innerText();
      await page.keyboard.press("Escape");
      await page.getByRole("dialog").waitFor({ state: "detached" });
      report.push({ lightboxTitle: dialogText.split("\n").slice(0, 4).join(" | ") });
    }
    if (route === "/video") {
      await page.screenshot({ path: "screenshots/updated-video.png", fullPage: false });
      const cards = await page.locator("main ul > li > button").count();
      report.push({ videoCards: cards });
      if (cards !== 4) failed = true;
      await page.locator("main ul > li > button").first().click();
      await page.getByRole("dialog").waitFor();
      const iframe = await page.locator("iframe").getAttribute("src");
      await page.keyboard.press("Escape");
      report.push({ videoIframe: iframe });
    }
    console.log("checked", route, errors.length ? errors : "ok");
    await page.close();
  }

  {
    const page = await context.newPage();
    await page.goto(base + "/games", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(300);
    const button = page.getByRole("link", { name: "برای شروع بازی کلیک کنید" });
    const buttonCount = await button.count();
    const href = await button.first().getAttribute("href");
    const target = await button.first().getAttribute("target");
    const [gamePage] = await Promise.all([context.waitForEvent("page"), button.first().click()]);
    const gameErrors = [];
    gamePage.on("pageerror", (error) => gameErrors.push("pageerror: " + error.message));
    gamePage.on("console", (message) => {
      if (message.type() === "error") gameErrors.push("console: " + message.text());
    });
    await gamePage.waitForLoadState("domcontentloaded");
    await gamePage.waitForTimeout(800);
    const gameTitle = await gamePage.title();
    const overlayTitle = await gamePage.locator("#ov h1").innerText().catch(() => "");
    await gamePage.locator("#go").click().catch(() => {});
    await gamePage.waitForTimeout(1200);
    const canvasCount = await gamePage.locator("canvas").count();
    await gamePage.screenshot({ path: "screenshots/updated-game.png" });
    report.push({
      gameButtonCount: buttonCount,
      gameHref: href,
      gameTarget: target,
      gameOpenedUrl: gamePage.url(),
      gameTitle,
      overlayTitle,
      gameCanvasCount: canvasCount,
      gameErrors,
    });
    if (
      buttonCount !== 1 ||
      !href.includes("/games/shahr-badgirha-v2.html") ||
      target !== "_blank" ||
      canvasCount < 1 ||
      gameTitle !== "شهر بادگیرها" ||
      gameErrors.length > 0
    ) {
      failed = true;
    }
    console.log("checked game", JSON.stringify({ buttonCount, href, target, gameTitle, canvasCount, gameErrors }));
    await gamePage.close();
    await page.close();
  }

  const mobile = await browser.newContext({ viewport: { width: 390, height: 844 } });
  for (const [route] of routes) {
    const page = await mobile.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(base + route, { waitUntil: "domcontentloaded" });
    await page.locator("main").first().waitFor();
    await page.waitForTimeout(250);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    if (overflow > 1 || errors.length) failed = true;
    report.push({ mobileRoute: route, horizontalOverflow: overflow, errors });
    console.log("checked mobile", route, overflow, errors.length ? errors : "ok");
    if (route === "/") {
      await page.screenshot({ path: "screenshots/updated-home-mobile.png", fullPage: false });
    }
    await page.close();
  }
  await mobile.close();
  await context.close();
  await browser.close();
  fs.writeFileSync("screenshots/qa-report.json", JSON.stringify({ ok: !failed, report }, null, 2));
  console.log(JSON.stringify({ ok: !failed, report }, null, 2));
  process.exit(failed ? 1 : 0);
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
