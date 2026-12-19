import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { Shell } from "@/components/site/shell";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "استودیو حرکت" },
      {
        name: "description",
        content:
          "استودیو حرکت؛ روایت بصری برندها. پورتفولیوی محمدحسین ادیبی: طراحی گرافیک، هویت بصری، تدوین ویدیو، تصویربرداری و هوش مصنوعی. یزد، ایران.",
      },
      { name: "theme-color", content: "#f4f2ee" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: () => (
    <html lang="fa" dir="rtl" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Shell>
            <Outlet />
          </Shell>
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
  notFoundComponent: () => (
    <main className="mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-center px-5 py-16">
      <p className="text-sm text-muted">۴۰۴</p>
      <h1 className="mt-3 text-4xl font-semibold">این صفحه حرکت نکرده است.</h1>
      <p className="mt-4 max-w-md text-muted">آدرس غلط است، یا هنوز نساخته‌ایم. از کارها شروع کنید.</p>
    </main>
  ),
});
