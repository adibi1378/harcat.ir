/**
 * آدرس فایل‌های داخل public را با پایهٔ فعلی سایت می‌سازد.
 * در نسخهٔ اصلی پایه `/` است و در GitHub Pages مثلاً `/harcat.ir/`.
 */
export function siteUrl(path: string): string {
  const base = (import.meta.env.BASE_URL || "/").replace(/\/+$/, "");
  return `${base}/${path.replace(/^\/+/, "")}`;
}
