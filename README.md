# Culva Ledger Landing Site (culva.dev)

Standalone static build for the Culva Ledger product site under the StellarPath Memory Operating System brand. It reuses the console's
React components read-only through the `@` alias (`web/src`), mirrored here
for source provenance; no backend or console code is included.

## Layout

- `landing-site/` — Vite entry: `index.html`, `main.tsx`, `vite.config.ts`
  (alias `@` → `../web/src`), `logo/` source art
- `web/src/components/landing/` — the landing page + its sections
- `web/src/styles.css` — cold monochrome design system (Tailwind v4)
- `web/src/components/Logo.tsx`, `web/src/lib/` — shared brand + plan catalog
- `web/public/` — brand image assets, `_headers`, `robots.txt`, `llms.txt`

The four legacy Culva wordmark exports still need a Culva redraw; no source SVG is included. See [the asset note](web/public/brand-assets.txt).

## Build

The Vite entry mirrors the monorepo layout: `node_modules` and `public` are
symlinks into `web/`.

```bash
cd web && npm install
cd ../landing-site
ln -s ../web/node_modules node_modules
ln -s ../web/public public
npx vite build      # outputs landing-site/dist/
```

Deploy target: Cloudflare Pages project `culva-landing` (custom domain
`culva.dev`), production branch `main`.
