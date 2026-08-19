import path from "node:path";
import { fileURLToPath } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// The landing (spmos.ai) is a standalone static build, isolated from the
// console (web/ -> app.spmos.ai) and docs (docs-site/ -> docs.spmos.ai).
// It reuses the console's React components read-only via the @ alias;
// node_modules and public/ are symlinks into ../web.
const here = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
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
