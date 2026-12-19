import { createRootRoute, Outlet } from "@tanstack/react-router";
import { Shell } from "@/components/site/shell";

export const Route = createRootRoute({
  component: () => <Shell><Outlet /></Shell>,
  notFoundComponent: () => (
    <main className="mx-auto max-w-6xl px-5 py-20">
      <h1 className="text-4xl font-semibold">این صفحه پیدا نشد.</h1>
    </main>
  ),
});
