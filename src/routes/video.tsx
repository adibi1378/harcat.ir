import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { VideoGallery } from "@/components/site/video-gallery";
import { profile } from "@/lib/portfolio";

export const Route = createFileRoute("/video")({
  head: () => ({ meta: [{ title: "ویدیو — استودیو حرکت" }] }),
  component: VideoPage,
});

function VideoPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <p className="text-sm text-muted">ویدیو</p>
      <h1 className="mt-3 text-4xl font-semibold md:text-6xl">تصویر، وقتی حرکت می‌کند.</h1>
      <p className="mt-5 max-w-2xl leading-8 text-muted">
        چند نمونه از تیزرها، مستندها و موشن‌گرافیک‌هایی که تصویربرداری یا تدوینشان را انجام داده‌ام.
        ویدیوها از آپارات پخش می‌شوند و برای پخش به اینترنت نیاز دارند.
      </p>

      <div className="mt-10">
        <VideoGallery />
      </div>

      <div className="mt-12 flex flex-wrap items-center gap-4">
        <a
          href={profile.aparat}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-5 text-sm text-on-accent"
        >
          مشاهده کانال آپارات
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
        <p className="max-w-xl text-sm leading-7 text-muted">
          آرشیو کامل ویدیوها، پشت‌صحنه‌ها و پروژه‌های تازه در کانال آپارات.
        </p>
      </div>
    </main>
  );
}
