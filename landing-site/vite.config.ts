import path from "node:path";
import { fileURLToPath } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// The landing (spmos.ai) is a standalone static build, isolated from the
// console (web/ -> app.spmos.ai) and docs (docs-site/ -> docs.spmos.ai).
// It reuses the console's React components and public assets read-only via
// explicit paths. Cloudflare builds from a clean checkout, so public assets
// must not depend on the local-only landing-site/public symlink.
const here = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  publicDir: path.resolve(here, "../web/public"),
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
