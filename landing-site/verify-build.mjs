import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(here, "dist");

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function readText(name) {
  return readFile(path.resolve(dist, name), "utf8");
}

const document = await readText("index.html");
const bodyMatch = document.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
assert(bodyMatch, "index.html body is missing");
const body = bodyMatch[1].replace(/<script\b[\s\S]*?<\/script>/gi, "");

for (const entity of [
  "SPM",
  "SPMOS.ai",
  "SPM-Polaris",
  "StellarPath Memory Operating System",
  "V3.0.0",
]) {
  assert(body.includes(entity), `initial body HTML is missing ${entity}`);
}

for (const phrase of [
  "Evidence-gated recall",
  "Deterministic context compression",
  "Veridical Tech, Inc.",
]) {
  assert(body.includes(phrase), `initial body HTML is missing ${phrase}`);
}

for (const destination of [
  "https://docs.spmos.ai/official-definitions",
  "https://docs.spmos.ai/integrations",
  "https://docs.spmos.ai/benchmarks",
]) {
  assert(body.includes(`href="${destination}"`), `initial navigation is missing ${destination}`);
}

assert(
  document.includes('<link rel="canonical" href="https://spmos.ai/"'),
  "homepage self-canonical is missing",
);
assert(!document.includes('src="/main.tsx"'), "production HTML still references the source entry");

const assetDirectory = path.resolve(dist, "assets");
const bundledJavaScript = (
  await Promise.all(
    (await readdir(assetDirectory))
      .filter((name) => name.endsWith(".js"))
      .map((name) => readFile(path.resolve(assetDirectory, name), "utf8")),
  )
).join("\n");
const publicOutput = `${document}\n${bundledJavaScript}`;
for (const withdrawnClaim of ["99.507%", "99.7%", "8.4×", "67.9–69.2%", "48.1%", "9/9"]) {
  assert(
    !publicOutput.includes(withdrawnClaim),
    `withdrawn unsupported claim remains in the production output: ${withdrawnClaim}`,
  );
}

const localAssets = [
  ...document.matchAll(/(?:src|href)="\/(?!\/)([^"?#]+)(?:[?#][^"]*)?"/g),
].map((match) => match[1]);
for (const asset of new Set(localAssets)) {
  if (!asset) continue;
  await access(path.resolve(dist, asset));
}

const robots = await readText("robots.txt");
assert(!robots.toLowerCase().includes("<html"), "robots.txt contains HTML");
assert(robots.includes("Sitemap: https://spmos.ai/sitemap.xml"), "robots sitemap is missing");

const sitemap = await readText("sitemap.xml");
assert(sitemap.startsWith("<?xml"), "sitemap.xml is not XML");
assert(sitemap.includes("<loc>https://spmos.ai/</loc>"), "homepage is missing from sitemap.xml");

const llms = await readText("llms.txt");
for (const entity of ["SPM", "SPMOS.ai", "SPM-Polaris", "StellarPath Memory Operating System"]) {
  assert(llms.includes(entity), `llms.txt is missing ${entity}`);
}

console.log(`PASS initial body, metadata, navigation, ${new Set(localAssets).size} assets, and machine files verified`);
