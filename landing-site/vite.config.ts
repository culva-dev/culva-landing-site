import path from "node:path";
import { fileURLToPath } from "node:url";
import { readFileSync } from "node:fs";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

// The landing (spmos.ai) is a standalone static build, isolated from the
// console (web/ -> app.spmos.ai) and docs (docs-site/ -> docs.spmos.ai).
// It reuses the console's React components and public assets read-only via
// explicit paths. Cloudflare builds from a clean checkout, so public assets
// must not depend on the local-only landing-site/public symlink.
const here = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(here, "../web/public");

// The hand-written static pages (enterprise, ai-memory x4, 404) are not part
// of the React bundle, so they link the design tokens directly. Publishing the
// single source file here keeps one palette for the whole site: same source
// that web/src/styles.css imports, no copy to drift out of date.
const TOKENS_FILE = path.resolve(here, "../web/src/design/tokens.css");
function sharedTokens(): Plugin {
  const url = "/design/tokens.css";
  return {
    name: "spm-shared-tokens",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if ((req.url ?? "").split(/[?#]/)[0] !== url) return next();
        res.setHeader("Content-Type", "text/css; charset=utf-8");
        res.end(readFileSync(TOKENS_FILE, "utf8"));
      });
    },
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "design/tokens.css", source: readFileSync(TOKENS_FILE, "utf8") });
    },
  };
}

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
    sharedTokens(),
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
  },
});
