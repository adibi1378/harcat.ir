import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

const project = fileURLToPath(new URL(".", import.meta.url));
const base = process.env.PAGES_BASE || "/harcat.ir/";
const publicRoot = resolve(project, "pages/root.tsx");

export default defineConfig({
  root: resolve(project, "pages"),
  publicDir: resolve(project, "public"),
  base,
  resolve: { alias: { "@": resolve(project, "src") } },
  plugins: [
    {
      name: "pages-public-root",
      enforce: "pre",
      load(id) {
        if (id.replaceAll("\\", "/").endsWith("/src/routes/__root.tsx")) {
          return readFileSync(publicRoot, "utf8");
        }
      },
      transform(code, id) {
        if (!id.replaceAll("\\", "/").includes("/src/") || !/\.[jt]sx?$/.test(id)) return;
        // Public media in the original app uses root-relative URLs.
        const prefix = base.replace(/\/$/, "");
        if (!prefix) return;
        const updated = code.replace(/(["'])(\/(?:cats|images|media|videos)\/[^"'\n]+)\1/g,
          (_, quote, path) => quote + prefix + path + quote);
        return updated === code ? undefined : { code: updated, map: null };
      },
    },
    react(),
    tailwindcss(),
  ],
  build: { outDir: resolve(project, "dist-pages"), emptyOutDir: true },
});
