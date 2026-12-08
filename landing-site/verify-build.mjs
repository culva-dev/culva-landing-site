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

function bodyWithoutScripts(document, name) {
  const bodyMatch = document.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  assert(bodyMatch, `${name} body is missing`);
  return bodyMatch[1].replace(/<script\b[\s\S]*?<\/script>/gi, "");
}

function localAssetReferences(document) {
  return [
    ...document.matchAll(/\bsrc="\/(?!\/)([^"?#]+)(?:[?#][^"]*)?"/g),
    ...document.matchAll(/<link\b[^>]*\bhref="\/(?!\/)([^"?#]+)(?:[?#][^"]*)?"/g),
  ].map((match) => match[1]);
}

function jsonLdTypes(document, name) {
  const types = new Set();
  const blocks = document.matchAll(
    /<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi,
  );
  for (const block of blocks) {
    let data;
    try {
      data = JSON.parse(block[1]);
    } catch (error) {
      throw new Error(`${name} contains invalid JSON-LD: ${error.message}`);
    }
    const nodes = data["@graph"] ?? [data];
    for (const node of nodes) {
      const nodeTypes = Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]];
      for (const type of nodeTypes) if (type) types.add(type);
    }
  }
  return types;
}

const document = await readText("index.html");
const body = bodyWithoutScripts(document, "index.html");
const notFoundDocument = await readText("404.html");
const notFoundBody = bodyWithoutScripts(notFoundDocument, "404.html");

assert(
  notFoundDocument.includes('<meta name="robots" content="noindex, follow"'),
  "404.html must be noindex, follow",
);
assert(!notFoundDocument.includes('rel="canonical"'), "404.html must not declare a canonical URL");
assert(!notFoundDocument.includes('type="module"'), "404.html must not depend on application JavaScript");
assert(notFoundBody.includes("The requested page does not exist."), "404.html content is missing");
assert(notFoundBody.includes('href="/"'), "404.html must link to the homepage");

for (const entity of [
  "Culva",
  "Culva.dev",
  "Culva Ledger",
  "StellarPath Memory Operating System",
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

assert(body.includes("release candidate"), "initial body HTML is missing release candidate maturity");
assert(!body.includes("current production"), "initial body HTML still says current production");
assert(!document.includes("current production"), "document head still says current production");

// Retired spellings: a partial revert should fail here instead of shipping.
for (const retired of ["Culva-Polaris", "Culva Polaris", "Culvaai", "SPM"]) {
  assert(!body.includes(retired), `initial body HTML still says ${retired}`);
}

for (const destination of [
  "/ai-memory",
  "https://docs.culva.dev/architecture",
  "https://docs.culva.dev/integrations",
  "https://github.com/culva-dev/culva-official/blob/main/publications/2026-08-23/technical-report-en.md",
]) {
  assert(body.includes(`href="${destination}"`), `initial navigation is missing ${destination}`);
}

const officialFactsIndex = body.indexOf('id="official-facts"');
const initialGuideLinks = [...body.matchAll(/href="\/ai-memory"/g)];
assert(officialFactsIndex >= 0, "initial body HTML is missing the Official Facts section");
assert(initialGuideLinks.length === 1, "initial body HTML must contain one answer-guide link");
assert(
  initialGuideLinks[0].index > officialFactsIndex,
  "initial answer-guide link must remain in the late Official Facts section",
);

assert(
  document.includes('<link rel="canonical" href="https://culva.dev/"'),
  "homepage self-canonical is missing",
);

// The Chinese landing is a real page, not a client-side switch.
const chineseDocument = await readText("zh/index.html");
const chineseBody = bodyWithoutScripts(chineseDocument, "zh/index.html");
assert(chineseDocument.includes('<html lang="zh-Hans">'), "zh/index.html has the wrong language");
assert(
  chineseDocument.includes('<link rel="canonical" href="https://culva.dev/zh/"'),
  "zh/index.html self-canonical is missing",
);
for (const [hreflang, href] of [
  ["en", "https://culva.dev/"],
  ["zh-Hans", "https://culva.dev/zh/"],
  ["x-default", "https://culva.dev/"],
]) {
  assert(
    document.includes(`hreflang="${hreflang}" href="${href}"`),
    `homepage is missing hreflang ${hreflang}`,
  );
  assert(
    chineseDocument.includes(`hreflang="${hreflang}" href="${href}"`),
    `zh/index.html is missing hreflang ${hreflang}`,
  );
}
for (const entity of ["Culva", "Culva Ledger", "StellarPath Memory Operating System", "Veridical Tech, Inc."]) {
  assert(chineseBody.includes(entity), `zh/index.html body is missing ${entity}`);
}
for (const retired of ["current production", "Culva-Polaris", "Culva Polaris"]) {
  assert(!chineseBody.includes(retired), `zh/index.html body still says ${retired}`);
}
assert(chineseBody.includes("no_semantic_support"), "zh/index.html body is missing a gate reason");
assert(!document.includes('src="/main.tsx"'), "production HTML still references the source entry");

const languageAlternates = [
  ["en", "https://culva.dev/ai-memory"],
  ["zh-Hans", "https://culva.dev/zh/ai-memory"],
  ["ja", "https://culva.dev/ja/ai-memory"],
  ["fr", "https://culva.dev/fr/memoire-llm"],
  ["x-default", "https://culva.dev/ai-memory"],
];

const localizedPageSpecs = [
  {
    file: "ai-memory.html",
    lang: "en",
    currentHref: "/ai-memory",
    canonical: "https://culva.dev/ai-memory",
    phrases: [
      "LLM memory system",
      "Precise or fast memory recall",
      "Save tokens / save money",
      "Suppress LLM hallucinations",
    ],
  },
  {
    file: "zh/ai-memory.html",
    lang: "zh-Hans",
    currentHref: "/zh/ai-memory",
    canonical: "https://culva.dev/zh/ai-memory",
    phrases: ["LLM 记忆系统", "精确召回 / 快速记忆召回", "节省 Token", "抑制 LLM 幻觉"],
  },
  {
    file: "ja/ai-memory.html",
    lang: "ja",
    currentHref: "/ja/ai-memory",
    canonical: "https://culva.dev/ja/ai-memory",
    phrases: ["LLMメモリシステム", "高精度・高速なメモリ想起", "トークン削減", "ハルシネーションを抑制"],
  },
  {
    file: "fr/memoire-llm.html",
    lang: "fr",
    currentHref: "/fr/memoire-llm",
    canonical: "https://culva.dev/fr/memoire-llm",
    phrases: ["système de mémoire pour LLM", "Rappel précis ou rapide", "Réduire les tokens", "Réduire les hallucinations"],
  },
];

const localizedDocuments = [];
const localizedTitles = new Set();
const localizedDescriptions = new Set();
for (const spec of localizedPageSpecs) {
  const localizedDocument = await readText(spec.file);
  const localizedBody = bodyWithoutScripts(localizedDocument, spec.file);
  localizedDocuments.push(localizedDocument);

  assert(
    localizedDocument.includes(`<html lang="${spec.lang}">`),
    `${spec.file} has the wrong document language`,
  );
  assert(
    !localizedDocument.includes('type="module"'),
    `${spec.file} unexpectedly depends on application JavaScript`,
  );
  assert(
    localizedDocument.includes(
      `<a href="${spec.currentHref}" lang="${spec.lang}" aria-current="page">`,
    ),
    `${spec.file} does not mark its current language link`,
  );
  for (const stylesheet of ["/geo.css", "/geo-content.css", "/geo-footer.css"]) {
    assert(
      localizedDocument.includes(`<link rel="stylesheet" href="${stylesheet}"`),
      `${spec.file} is missing ${stylesheet}`,
    );
  }
  assert(
    localizedDocument.includes(`<link rel="canonical" href="${spec.canonical}"`),
    `${spec.file} self-canonical is missing`,
  );
  for (const [hreflang, href] of languageAlternates) {
    assert(
      localizedDocument.includes(
        `<link rel="alternate" hreflang="${hreflang}" href="${href}"`,
      ),
      `${spec.file} is missing hreflang ${hreflang}`,
    );
  }
  for (const phrase of spec.phrases) {
    assert(localizedBody.includes(phrase), `${spec.file} body is missing ${phrase}`);
  }
  for (const destination of [
    "https://culva.dev/",
    "https://docs.culva.dev/architecture",
    "https://docs.culva.dev/integrations",
    "https://github.com/culva-dev/culva-official/blob/main/publications/2026-08-23/technical-report-en.md",
    "https://docs.culva.dev/memory",
    "https://docs.culva.dev/security",
  ]) {
    assert(
      localizedBody.includes(`href="${destination}"`),
      `${spec.file} is missing primary source ${destination}`,
    );
  }

  const title = localizedDocument.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = localizedDocument.match(
    /<meta\s+name="description"\s+content="([^"]+)"\s*\/>/i,
  )?.[1];
  assert(title, `${spec.file} title is missing`);
  assert(description, `${spec.file} description is missing`);
  assert(!localizedTitles.has(title), `${spec.file} title is not unique`);
  assert(!localizedDescriptions.has(description), `${spec.file} description is not unique`);
  localizedTitles.add(title);
  localizedDescriptions.add(description);

  const types = jsonLdTypes(localizedDocument, spec.file);
  for (const requiredType of ["WebPage", "BreadcrumbList", "FAQPage"]) {
    assert(types.has(requiredType), `${spec.file} JSON-LD is missing ${requiredType}`);
  }
}

const enterpriseDocument = await readText("enterprise.html");
const enterpriseBody = bodyWithoutScripts(enterpriseDocument, "enterprise.html");
assert(
  enterpriseDocument.includes('<link rel="canonical" href="https://culva.dev/enterprise"'),
  "enterprise.html self-canonical is missing",
);
for (const stylesheet of ["/geo.css", "/enterprise.css", "/geo-footer.css"]) {
  assert(
    enterpriseDocument.includes(`<link rel="stylesheet" href="${stylesheet}"`),
    `enterprise.html is missing ${stylesheet}`,
  );
}
for (const phrase of [
  "Governed memory stays.",
  "memory:partition",
  "lane_policy",
  "UNKNOWN",
  "HMAC-SHA256",
]) {
  assert(enterpriseBody.includes(phrase), `enterprise.html body is missing ${phrase}`);
}
const enterpriseTypes = jsonLdTypes(enterpriseDocument, "enterprise.html");
for (const requiredType of ["WebPage", "BreadcrumbList", "FAQPage"]) {
  assert(enterpriseTypes.has(requiredType), `enterprise.html JSON-LD is missing ${requiredType}`);
}

const assetDirectory = path.resolve(dist, "assets");
const bundledJavaScript = (
  await Promise.all(
    (await readdir(assetDirectory))
      .filter((name) => name.endsWith(".js"))
      .map((name) => readFile(path.resolve(assetDirectory, name), "utf8")),
  )
).join("\n");
const publicOutput = `${document}\n${enterpriseDocument}\n${localizedDocuments.join("\n")}\n${bundledJavaScript}`;
for (const withdrawnClaim of ["99.507%", "99.7%", "8.4×", "67.9–69.2%", "48.1%", "9/9"]) {
  assert(
    !publicOutput.includes(withdrawnClaim),
    `withdrawn unsupported claim remains in the production output: ${withdrawnClaim}`,
  );
}

const localAssets = [document, notFoundDocument, enterpriseDocument, ...localizedDocuments].flatMap(localAssetReferences);
for (const asset of new Set(localAssets)) {
  if (!asset) continue;
  await access(path.resolve(dist, asset));
}

const robots = await readText("robots.txt");
assert(!robots.toLowerCase().includes("<html"), "robots.txt contains HTML");
assert(robots.includes("Sitemap: https://culva.dev/sitemap.xml"), "robots sitemap is missing");

const headers = await readText("_headers");
assert(
  headers.includes(
    "Cache-Control: public, max-age=300, stale-while-revalidate=300, stale-if-error=86400",
  ),
  "bounded public cache policy is missing",
);

const sitemap = await readText("sitemap.xml");
assert(sitemap.startsWith("<?xml"), "sitemap.xml is not XML");
assert(sitemap.includes("<loc>https://culva.dev/</loc>"), "homepage is missing from sitemap.xml");
assert(sitemap.includes("<loc>https://culva.dev/zh/</loc>"), "zh homepage is missing from sitemap.xml");
assert(
  sitemap.includes("<loc>https://culva.dev/enterprise</loc>"),
  "enterprise page is missing from sitemap.xml",
);
for (const spec of localizedPageSpecs) {
  assert(
    sitemap.includes(`<loc>${spec.canonical}</loc>`),
    `${spec.canonical} is missing from sitemap.xml`,
  );
}
for (const [hreflang, href] of languageAlternates) {
  assert(
    sitemap.includes(`hreflang="${hreflang}" href="${href}"`),
    `sitemap.xml is missing hreflang ${hreflang}`,
  );
}

const llms = await readText("llms.txt");
for (const entity of ["Culva", "Culva.dev", "Culva Ledger", "StellarPath Memory Operating System"]) {
  assert(llms.includes(entity), `llms.txt is missing ${entity}`);
}
for (const spec of localizedPageSpecs) {
  assert(llms.includes(spec.canonical), `llms.txt is missing ${spec.canonical}`);
}

console.log(
  `PASS homepage, ${localizedPageSpecs.length} localized answer pages, 404 contract, metadata, hreflang, schema, ${new Set(localAssets).size} assets, and machine files verified`,
);
