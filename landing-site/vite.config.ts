import path from "node:path";
import { fileURLToPath } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// The landing (culva.dev) is a standalone static build, isolated from the
// console (web/ -> app.culva.dev) and docs (docs-site/ -> docs.culva.dev).
// It reuses the console's React components and public assets read-only via
// explicit paths. Cloudflare builds from a clean checkout, so public assets
// must not depend on the local-only landing-site/public symlink.
const here = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(here, "../web/public");

// Dev/preview-only parity with Cloudflare Pages extensionless URLs:
// /ai-memory must serve public/ai-memory.html instead of falling through to
// the SPA fallback (which made the "LLM memory guide" link look broken in
// local preview). Production behavior is unchanged.
function extensionlessHtml(middlewares: any, ) {
  middlewares.use((req: any, _res: any, next: any) => {
    const url = (req.url || "").split(/[?#]/)[0];
    if (
      url.length > 1 &&
      !url.endsWith("/") &&
      !path.extname(url) &&
      !url.startsWith("/@") &&
      !url.startsWith("/src")
    ) {
      req.url = `${url}.html`;
    }
    next();
  });
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "extensionless-html-parity",
      apply: "serve",
      configureServer(server) {
        extensionlessHtml(server.middlewares);
      },
      configurePreviewServer(server) {
        extensionlessHtml(server.middlewares);
      },
    },
  ],
  publicDir,
  resolve: {
    alias: {
      "@": path.resolve(here, "../web/src"),
    },
  },
  server: {
    fs: { allow: [here, path.resolve(here, "../web")] },
  },
  build: {
    outDir: "dist",
    rollupOptions: {
      // English at the root, Chinese under /zh/. Both are real pages, not a
      // client-side language switch, so each has its own canonical and hreflang.
      input: {
        main: path.resolve(here, "index.html"),
        zh: path.resolve(here, "zh/index.html"),
      },
    },
  },
});
