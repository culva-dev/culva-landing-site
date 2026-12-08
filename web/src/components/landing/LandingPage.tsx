import { lazy, Suspense } from "react";
import { ArrowRight } from "lucide-react";
import { LogoLockup, VeridicalTechMark } from "@/components/Logo";
import { HeroTerminal } from "@/components/landing/HeroTerminal";
import { CodeTabs } from "@/components/landing/CodeTabs";
import { DeferredWorkspacePreview } from "@/components/landing/DeferredWorkspacePreview";
import { IntegrationPaths } from "@/components/landing/IntegrationPaths";
import { LandingHeader } from "@/components/landing/LandingHeader";
import { OfficialFacts } from "@/components/landing/OfficialFacts";
import { Reveal } from "@/components/landing/Reveal";
import { PAID_SKUS, PLAN_CATALOG } from "@/lib/billing/plan-catalog";
import { PRODUCT_MATURITY, PRODUCT_NAME, PRODUCT_RELEASE, PUBLIC_BRAND_NAME } from "@/lib/product";

const MetricsBand = lazy(() =>
  import("@/components/landing/MetricsBand").then((module) => ({ default: module.MetricsBand })),
);

const NAV = [
  { id: "workspace", label: "Product" },
  { id: "architecture", label: "Architecture" },
  { id: "governance", label: "Governance" },
  { id: "enterprise", label: "Enterprise", href: "/enterprise" },
  { id: "bench", label: "Benchmarks" },
  { id: "pricing", label: "Pricing" },
] as const;

const DOCS_URL = "https://docs.culva.dev";
const PRIVACY_URL = `${DOCS_URL}/privacy`;
const TERMS_URL = `${DOCS_URL}/terms`;

// The console owns auth and the dashboard. The landing is static and must never
// render its own login page. app.culva.dev is the canonical name and takes over
// once its DNS is delegated; the console answers on the SPMOS host until then.
const APP_URL = "https://app.culva.dev";
const AUTH_URL = `${APP_URL}/auth`;
const CONSOLE_URL = `${APP_URL}/dashboard`;
const PUBLIC_ASSET_REVISION = "20260820.1";

const OFFICIAL_CHANNELS = [
  { label: "X", href: "https://x.com/CulvaDev", icon: "x" },
  { label: "GitHub", href: "https://github.com/culva-dev", icon: "github" },
  { label: "Hugging Face", href: "https://huggingface.co/culva", icon: "huggingface" },
  { label: "YouTube", href: "https://www.youtube.com/@CulvaDev", icon: "youtube" },
  { label: "Reddit", href: "https://www.reddit.com/user/Culva/", icon: "reddit" },
] as const;

const FOOTER_GROUPS = [
  {
    label: "Product",
    links: [
      { label: "How it works", href: "#how" },
      { label: "Architecture", href: "#architecture" },
      { label: "Governance", href: "#governance" },
      { label: "Benchmarks", href: "#bench" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    label: "Resources",
    links: [
      { label: "LLM memory guide", href: "/ai-memory" },
      { label: "Enterprise", href: "/enterprise" },
      {
        label: "Local Proxy",
        href: "https://docs.culva.dev/local-proxy",
        external: true,
      },
      { label: "Docs", href: DOCS_URL, external: true },
      { label: "Console", href: CONSOLE_URL },
      { label: "Contact", href: "mailto:contact@culva.dev,contact@spmos.ai" },
    ],
  },
  {
    label: "Legal",
    links: [
      { label: "Privacy", href: PRIVACY_URL, external: true },
      { label: "Terms", href: TERMS_URL, external: true },
    ],
  },
] as const;

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <LandingHeader consoleUrl={CONSOLE_URL} docsUrl={DOCS_URL} navigation={NAV} />
      <main>
        <HeroSection />
        <DeferredWorkspacePreview />
        <ProviderMarquee />
        <Suspense fallback={<div className="h-56 border-y border-border bg-surface/30" />}>
          <MetricsBand />
        </Suspense>
        <VisibleSavingsSection />
        <HowSection />
        <ZeroLlmSection />
        <IntegrationSection />
        <ArchitectureSection />
        <GovernanceSection />
        <ContractsSection />
        <ReliabilitySection />
        <PricingSection />
        <UseCasesSection />
        <OfficialFacts />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative mx-auto max-w-4xl px-6 pb-20 pt-24 text-center">
        <Reveal eager>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/80 px-2.5 py-1 backdrop-blur sm:gap-2 sm:px-3">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-emerald-500" />
            <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-muted-foreground sm:text-[11px] sm:tracking-[0.18em]">
              {PUBLIC_BRAND_NAME} · {PRODUCT_MATURITY}
            </span>
          </div>
        </Reveal>

        <Reveal eager delay={90}>
          <h1 className="mx-auto mt-7 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl md:text-6xl">
            A false memory is worse
            <br />
            <span className="brand-gradient-text">than no memory</span>
          </h1>
        </Reveal>

        <Reveal eager delay={180}>
          <div className="mx-auto mt-7">
            <p className="mx-auto max-w-3xl text-balance text-lg font-medium leading-8 tracking-[-0.015em] text-foreground/80 md:text-xl">
              The verifiable memory foundation for AI agents — every refusal tells you why.
            </p>
            <p className="mx-auto mt-4 max-w-[72ch] text-pretty text-base leading-7 tracking-[-0.008em] text-muted-foreground">
              {PRODUCT_NAME} gives individuals a memory companion that refuses to invent, and
              organizations the governed kernel of their memory layer — every recall carries
              evidence, every forwarded request leaves a signed receipt.
            </p>
          </div>
        </Reveal>

        <Reveal eager delay={270}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={AUTH_URL}
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:gap-3"
            >
              Get started
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#how"
              className="rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              How it works
            </a>
          </div>
        </Reveal>

        <Reveal eager delay={360} className="relative mx-auto mt-16 max-w-3xl">
          <HeroTerminal />
        </Reveal>

        <Reveal eager delay={450}>
          <div className="mx-auto mt-14 max-w-4xl">
            <p className="text-base font-medium leading-7 tracking-[-0.01em] text-foreground/70">
              Architecture and technology make Culva possible.
            </p>
            <p className="mt-2 text-balance text-lg font-semibold leading-7 tracking-[-0.015em] text-foreground md:text-xl md:leading-8">
              Fighting for the next{" "}
              <span className="font-mono font-semibold tabular-nums tracking-[-0.03em]">0.01%</span> of
              retrieval precision is why Culva exists.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const PROVIDERS = [
  "DeepSeek",
  "OpenAI",
  "Azure OpenAI",
  "Anthropic",
  "Gemini",
  "Mistral",
  "xAI",
  "Groq",
  "Together",
  "Fireworks",
  "OpenRouter",
  "Moonshot",
  "Zhipu",
  "Qwen",
  "Cohere",
  "Perplexity",
  "Cerebras",
  "Ollama",
  "Any OpenAI-compatible endpoint",
] as const;

function ProviderMarquee() {
  return (
    <section className="selection-on-dark overflow-hidden border-y border-[#1a1a1a] bg-[#0a0a0a] py-10 text-[#fafafa]">
      <p className="mb-6 text-center font-mono text-[11px] uppercase tracking-[0.22em] text-[#8a8a8a]">
        Bring your own provider — no inference markup
      </p>
      <div className="relative">
        {/* Two identical halves; each ends with pr-14 so the -50% loop point
            lands exactly on a content boundary — no seam on wrap. */}
        <div className="animate-marquee-x flex w-max whitespace-nowrap">
          {[0, 1].map((half) => (
            <div key={half} className="flex items-center gap-14 pr-14">
              {PROVIDERS.map((name) => (
                <span
                  key={name}
                  className="font-mono text-sm text-[#a3a3a3] transition-colors hover:text-[#fafafa]"
                >
                  {name}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0a0a0a] to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0a0a0a] to-transparent"
        />
      </div>
    </section>
  );
}

function VisibleSavingsSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <Reveal className="min-w-0">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">
            Visible savings
          </p>
          <h2 className="mb-4 max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
            See the receipt, not a promise.
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Every forwarded request can show original and delivered input in the console. One
            observed production request reduced 66,265 input tokens to 365; it is an example, not
            an average.
          </p>
        </Reveal>
        <Reveal delay={140} className="min-w-0">
          <div className="rounded-lg border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              Example receipt
            </p>
            <p className="mt-4 font-mono text-2xl font-semibold tabular-nums tracking-tight text-foreground md:text-3xl">
              66,265 tok <span className="text-muted-foreground">→</span> 365 tok
            </p>
            <p className="mt-3 font-mono text-[11px] leading-5 text-muted-foreground">
              one observed production request · not an average
            </p>
            <a
              href={CONSOLE_URL}
              className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary transition-all hover:gap-3"
            >
              View your dashboard
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function HowSection() {
  return (
    <section id="how" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">
          How it works
        </p>
        <h2 className="mb-4 max-w-3xl text-3xl font-semibold tracking-tight md:text-4xl">
          Three paths. One governed memory plane
        </h2>
        <p className="mb-12 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Hosted Provider Proxy, Local Proxy, and MCP use the same governed memory system. They
          differ in where model traffic flows, who holds the provider credential, and how memory
          is invoked.
        </p>
      </Reveal>
      <IntegrationPaths />
    </section>
  );
}

const ZERO_LLM_CARDS = [
  {
    title: "No generative LLM in fast recall",
    body: "Admission, evidence gating, compression, lifecycle, and receipts are deterministic code. The zero-cost fast path recalls with dedicated embedding and reranking models only.",
  },
  {
    title: "Tiered recall: fast, auto, deep",
    body: "Default auto routing sends high-confidence queries down the zero-cost fast path and pays for deep, multi-round evidence collection only on low-confidence queries — measured at 52–66% of deep cost on the frozen 2026-08-25 probe.",
  },
  {
    title: "Deep spend is visible, not hidden",
    body: "Deep recall reports exactly what it spent — rounds, selector tokens, and latency — on every response. The request receipt itemizes the answer call's provider tokens.",
  },
  {
    title: "One memory, every provider",
    body: "DeepSeek today, Claude tomorrow, mixed fleets by route. Switch or combine models freely — the context layer stays exactly where it is.",
  },
  {
    title: "Compression only when continuity is proven",
    body: "Old exchanges are removed only when admitted evidence covers the exact removal set. Empty, degraded, or unrelated recall preserves the complete request.",
  },
  {
    title: "Your provider bill stays yours",
    body: `Your selected provider meters generative inference. ${PRODUCT_NAME} does not resell or mark up that inference; embedding and reranking remain part of the hosted memory service.`,
  },
] as const;

function ZeroLlmSection() {
  return (
    <section className="selection-on-dark border-y border-[#1a1a1a] bg-[#050505] text-[#fafafa]">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#8a8a8a]">
            Tiered recall, honest cost
          </p>
          <h2 className="mb-4 max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
            A zero-LLM fast path. Deep only when it pays off
          </h2>
          <p className="mb-12 max-w-2xl text-sm leading-relaxed text-[#a1a1aa]">
            Fast recall adds no generative call to remember — retrieval uses dedicated embedding
            and reranking, and memory decisions stay code. Auto escalates only low-confidence
            queries to deep evidence collection, which reports its rounds, selector tokens, and
            latency on every response.
          </p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {ZERO_LLM_CARDS.map((card, i) => (
            <Reveal key={card.title} delay={i * 90}>
              <div className="h-full rounded-lg border border-[#262626] bg-[#0a0a0a] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#525252]">
                <h3 className="mb-2 font-semibold">{card.title}</h3>
                <p className="text-sm leading-relaxed text-[#a1a1aa]">{card.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function IntegrationSection() {
  return (
    <section className="selection-on-dark relative overflow-hidden bg-[#050505] text-[#fafafa]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 px-6 py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <Reveal className="min-w-0">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#8a8a8a]">
            Hosted proxy example
          </p>
          <h2 className="mb-4 text-3xl font-semibold tracking-tight md:text-4xl">
            Two lines change. The agent stays dumb about memory
          </h2>
          <p className="text-sm leading-relaxed text-[#a1a1aa]">
            This example uses the Hosted Provider Proxy boundary. Codex, Claude Code, or any
            OpenAI/Anthropic-compatible client keeps its own logic while {PRODUCT_NAME} handles
            recall, admission, compression, ingest, and the request receipt.
          </p>
          <ul className="mt-6 space-y-2 font-mono text-xs text-[#8a8a8a]">
            <li>· OpenAI Chat Completions &amp; Responses API</li>
            <li>· Anthropic Messages</li>
            <li>· Streaming passthrough</li>
            <li>· Signed request receipts attached</li>
          </ul>
        </Reveal>
        <Reveal delay={140} className="min-w-0">
          <div className="lg:translate-y-8">
            <CodeTabs />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const CONTROL_PLANE = [
  "Accounts, sessions, organizations",
  "Tenants and memory namespaces",
  "Culva API keys and hosted-proxy provider credentials",
  "Subscription, billing, usage metadata",
] as const;

const DATA_PLANE = [
  "Request gateway: auth, tenancy, rate limit, forwarding",
  "Authoritative memory store: records, jobs, receipts",
  "Derived retrieval index — rebuildable, never the truth",
  "Runtime state: rate limits, short-lived cache",
  "Dedicated embedding and reranking services",
] as const;

function ArchitectureSection() {
  return (
    <section id="architecture" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">
          Architecture
        </p>
        <h2 className="mb-4 max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
          Two planes. One blast-radius boundary
        </h2>
        <p className="mb-12 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          The console and the request path share nothing critical. Account work — keys, billing,
          settings — never sits between your agent and its provider.
        </p>
      </Reveal>
      <div className="grid gap-4 md:grid-cols-2">
        <Reveal>
          <PlaneCard title="Console plane" tag="app.culva.dev" items={CONTROL_PLANE} dark={false} />
        </Reveal>
        <Reveal delay={120}>
          <PlaneCard title="Request plane" tag="api.culva.dev" items={DATA_PLANE} dark />
        </Reveal>
      </div>
      <Reveal delay={200}>
        <div className="selection-on-dark mt-6 rounded-lg border border-border bg-[#0a0a0a] px-8 py-6 text-center">
          <p className="text-lg font-medium text-[#fafafa]">
            The request path does not depend on console availability.
          </p>
          <p className="mt-1 font-mono text-xs text-[#8a8a8a]">
            configured API keys keep working against the data plane alone
          </p>
        </div>
      </Reveal>
    </section>
  );
}

function PlaneCard({
  title,
  tag,
  items,
  dark,
}: {
  title: string;
  tag: string;
  items: readonly string[];
  dark: boolean;
}) {
  return (
    <div
      className={`h-full rounded-lg border p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
        dark
          ? "selection-on-dark border-[#262626] bg-[#0a0a0a] text-[#fafafa]"
          : "border-border bg-card text-foreground"
      }`}
    >
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-lg font-semibold">{title}</h3>
        <span
          className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
            dark ? "border-[#404040] text-[#a3a3a3]" : "border-border text-muted-foreground"
          }`}
        >
          {tag}
        </span>
      </div>
      <ul className="space-y-3 text-sm">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span
              className={`mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full ${
                dark ? "bg-[#737373]" : "bg-foreground/50"
              }`}
            />
            <span className={dark ? "text-[#d4d4d4]" : "text-muted-foreground"}>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const GOVERNANCE_CARDS = [
  {
    title: "UNKNOWN is an answer",
    body: `The evidence gate fails closed. When nothing in memory supports the query, ${PRODUCT_NAME} says UNKNOWN with a gate reason — so your agent escalates instead of confabulating.`,
  },
  {
    title: "Provenance has a ladder",
    body: "Every memory is stamped user, assistant, or derived at write time. Conflicts resolve by authority rank, and the model can never promote its own claims.",
  },
  {
    title: "Memory evolves without silent overwrites",
    body: "Related facts consolidate into observations. When a preference changes, the observation shows the current state and keeps its history — “uses Vue (previously: React)” — with proof counts and provenance attached.",
  },
  {
    title: "Quarantine before promotion",
    body: "Auto-captured ambient content lands in an isolated ring first and is promoted into long-term memory only after quality checks — agent noise never pollutes the memory pool.",
  },
  {
    title: "Deletion leaves a signature",
    body: "Each successful purge returns an HMAC-SHA256 receipt stored with the purge record — counters, scope, and key id included. Deleted identifiers are never reused within the same memory generation, so purged content cannot be revived by an old receipt.",
  },
  {
    title: "Tenants are fenced, not filtered",
    body: "Row-level security, namespace fences, and token replay protection run in the request path. Requests are admitted only for the resolved tenant and current memory fence.",
  },
] as const;

function GovernanceSection() {
  return (
    <section id="governance" className="border-y border-border bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            Governance
          </p>
          <div className="mt-12">
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl lg:whitespace-nowrap">
              Memory you can audit, refuse, and prove gone
            </h2>
            <p className="mt-6 max-w-3xl text-pretty leading-7 text-muted-foreground">
              Most memory layers optimize for recall rate. {PRODUCT_NAME} optimizes for the moment
              the right answer is silence — and gives you the receipt when data must disappear.
              Recall depth, capture switches, compression mode, and budgets are self-serve in
              console Settings and take effect across all three integration paths in about a
              minute.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-x-4 gap-y-8 lg:grid-cols-2 lg:items-end">
          <div className="grid gap-4 sm:grid-cols-2">
            {GOVERNANCE_CARDS.slice(0, 2).map((card, i) => (
              <GovernanceCard key={card.title} card={card} delay={i * 100} />
            ))}
          </div>

          <Reveal delay={150}>
            <div className="space-y-3 rounded-lg border border-border bg-background p-5">
              <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-muted px-4 py-3 text-sm">
                What&rsquo;s the maximum dosage of compound XJ-4 for a 40kg patient?
              </div>
              <div className="max-w-[90%] rounded-2xl rounded-bl-md border border-border bg-background px-4 py-3 text-sm">
                <div className="font-mono font-medium">UNKNOWN — no supporting memory found.</div>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-2.5 py-0.5 font-mono text-[11px]">
                    <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-foreground" />
                    gate_reason: no_candidate
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    evidence_count: 0
                  </span>
                </div>
              </div>
              <div className="rounded-xl border border-dashed border-border px-4 py-3 font-mono text-[11px] leading-relaxed text-muted-foreground">
                POST /v2/purge {"->"} 200 · receipt.signature = HMAC-SHA256(payload) · stored with
                the purge record
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:hidden">
          {GOVERNANCE_CARDS.slice(2).map((card, i) => (
            <GovernanceCard key={card.title} card={card} delay={i * 100} />
          ))}
        </div>
        <div className="mt-4 hidden gap-4 lg:grid lg:grid-cols-2">
          {GOVERNANCE_CARDS.slice(2).map((card, i) => (
            <GovernanceCard key={card.title} card={card} delay={i * 100} wide />
          ))}
        </div>
      </div>
    </section>
  );
}

function GovernanceCard({
  card,
  delay,
  wide = false,
}: {
  card: { title: string; body: string };
  delay: number;
  wide?: boolean;
}) {
  return (
    <Reveal delay={delay} className={wide ? "" : "h-full"}>
      <div className="h-full rounded-lg border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-foreground/40 hover:shadow-lg">
        <h3 className="mb-2 font-semibold">{card.title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{card.body}</p>
      </div>
    </Reveal>
  );
}

const CONTRACT_ROWS = [
  {
    name: "Refusal",
    shape: "UNKNOWN + gate_reason",
    promise: "Every empty result says why, on the record — nothing is invented to fill the gap.",
  },
  {
    name: "Receipts",
    shape: "signed request receipts",
    promise: "Every forwarded request can be inspected in the console, original and delivered input included.",
  },
  {
    name: "Deletion",
    shape: "HMAC-SHA256 purge receipt",
    promise: "Erasure returns a signed proof stored with the purge record — counters, scope, and key id included.",
  },
  {
    name: "Boundaries",
    shape: "Hosted Proxy · Local Proxy · MCP",
    promise: "Credential custody is your choice; the governed memory plane is the same on all three paths.",
  },
] as const;

function ContractsSection() {
  return (
    <section id="contracts" className="border-y border-border bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">
            Contracts
          </p>
          <h2 className="mb-4 max-w-3xl text-3xl font-semibold tracking-tight md:text-4xl">
            The boring contracts that make memory predictable
          </h2>
          <p className="mb-12 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Predictability is an API promise, not a tone of voice. Four behaviors you can
            rely on — each one visible in production, each one traceable to the docs.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <div className="overflow-x-auto rounded-lg border border-border bg-background">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-surface/50 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  <th className="px-4 py-3 font-medium">Contract</th>
                  <th className="px-4 py-3 font-medium">Shape</th>
                  <th className="px-4 py-3 font-medium">The promise</th>
                </tr>
              </thead>
              <tbody>
                {CONTRACT_ROWS.map((row) => (
                  <tr key={row.name} className="border-b border-border align-top last:border-b-0">
                    <td className="px-4 py-4 font-mono text-xs font-semibold">{row.name}</td>
                    <td className="px-4 py-4 font-mono text-xs text-foreground/80">{row.shape}</td>
                    <td className="px-4 py-4 text-xs leading-5 text-muted-foreground">
                      {row.promise}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const FAILURE_CARDS = [
  {
    when: "The cache layer goes down",
    then: "Rate limiting fails closed with a clean 503. Authoritative memory remains outside the cache, so cache recovery does not rebuild or rewrite memory state.",
  },
  {
    when: "The retrieval index goes down",
    then: "Recall fails or degrades explicitly instead of inventing evidence. The authoritative store remains the rebuild source for the derived index.",
  },
  {
    when: "A provider goes down",
    then: "The upstream error maps to a standard provider error. Your retry logic keeps working; queued ingest does not block the request path.",
  },
  {
    when: "The dashboard goes down",
    then: "Configured API keys are designed to keep authenticating against the independent request path while console availability is restored.",
  },
] as const;

function ReliabilitySection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">
          Failure behavior
        </p>
        <h2 className="mb-12 max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
          Designed for the day something breaks
        </h2>
      </Reveal>
      <div className="grid gap-4 sm:grid-cols-2">
        {FAILURE_CARDS.map((card, i) => (
          <Reveal key={card.when} delay={i * 90}>
            <article className="group h-full rounded-lg border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-foreground/40 hover:shadow-lg">
              <h3 className="mb-2 font-mono text-sm font-semibold">{card.when}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{card.then}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function PricingSection() {
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">Pricing</p>
        <h2 className="mb-4 max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
          Inference is yours. Memory is flat
        </h2>
        <p className="mb-12 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Your models stay on your provider bill. {PRODUCT_NAME} prices only the memory plane — no
          inference markup, no automatic overage, no resale.
        </p>
      </Reveal>
      <div className="grid gap-4 md:grid-cols-4">
        {PLAN_CATALOG.map((tier, i) => (
          <Reveal key={tier.code} delay={i * 90}>
            <div
              className={`flex h-full flex-col rounded-lg border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                tier.featured
                  ? "selection-on-dark border-foreground bg-[#0a0a0a] text-[#fafafa]"
                  : "border-border bg-card"
              }`}
            >
              <div className="mb-1 flex items-center justify-between">
                <h3 className="text-lg font-semibold">{tier.name}</h3>
                {tier.featured && (
                  <span className="rounded-full border border-[#404040] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#a3a3a3]">
                    Most picked
                  </span>
                )}
              </div>
              <div className="mb-5 mt-2 flex flex-wrap items-baseline gap-1.5">
                {PAID_SKUS.filter((s) => s.plan === tier.code).length > 0 ? (
                  PAID_SKUS.filter((s) => s.plan === tier.code).map((sku, index) => (
                    <span key={sku.sku} className="flex items-baseline gap-1.5">
                      {index > 0 && (
                        <span
                          className={`font-mono text-xs ${tier.featured ? "text-[#8a8a8a]" : "text-muted-foreground"}`}
                        >
                          ·
                        </span>
                      )}
                      <span
                        className={
                          index === 0
                            ? "text-4xl font-semibold tracking-tight"
                            : "text-xl font-semibold tracking-tight"
                        }
                      >
                        {sku.price}
                      </span>
                      <span
                        className={`font-mono text-xs ${tier.featured ? "text-[#8a8a8a]" : "text-muted-foreground"}`}
                      >
                        {sku.interval === "month" ? "/mo" : "/yr"}
                      </span>
                    </span>
                  ))
                ) : (
                  <span className="text-4xl font-semibold tracking-tight">{tier.priceLabel}</span>
                )}
              </div>
              <ul className="mb-7 flex-1 space-y-2.5 text-sm">
                {[
                  { id: "rate-limit", value: tier.rateLimit },
                  { id: "monthly-writes", value: tier.monthlyWrites },
                  { id: "stored-memories", value: tier.storedMemories },
                  { id: "provider-channels", value: tier.providerChannels },
                  { id: "support", value: tier.support },
                ].map(({ id, value }) => (
                  <li key={id} className="flex gap-2.5">
                    <span
                      className={`mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full ${
                        tier.featured ? "bg-[#737373]" : "bg-foreground/50"
                      }`}
                    />
                    <span className={tier.featured ? "text-[#d4d4d4]" : "text-muted-foreground"}>
                      {value}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href={tier.code === "enterprise" ? "mailto:contact@culva.dev,contact@spmos.ai" : AUTH_URL}
                className={`rounded-full px-4 py-2 text-center text-sm font-medium transition-opacity hover:opacity-85 ${
                  tier.featured
                    ? "bg-[#fafafa] text-[#0a0a0a]"
                    : "border border-border bg-background text-foreground hover:bg-muted"
                }`}
              >
                {tier.cta}
              </a>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-6 max-w-3xl font-mono text-[11px] leading-relaxed text-muted-foreground">
        No inference markup and no automatic overage. Provider usage is billed directly by your
        provider; {PRODUCT_NAME} plan allowances cover only the hosted memory service.
      </p>
      <Reveal delay={150}>
        <div className="mt-8 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              For procurement
            </p>
            <p className="mt-1.5 font-mono text-xs leading-6 text-muted-foreground">
              Signed request receipts · deletion receipts with verification · per-tenant isolation ·
              BYO provider keys
            </p>
          </div>
          <a
            href="/enterprise"
            className="group inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
          >
            Enterprise
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </Reveal>
    </section>
  );
}

const USE_CASES = [
  {
    title: "Coding agents",
    body: "Codex and Claude Code connect over MCP or the compatible APIs. The repo you touched last week is in context; the hallucinated helper function is not.",
  },
  {
    title: "Support copilots",
    body: "Answers come from real product docs with evidence attached. Off-policy questions get UNKNOWN, not a confident invention.",
  },
  {
    title: "Research assistants",
    body: "Long-horizon threads stay grounded across weeks. Provenance says which claims came from you and which the model drafted.",
  },
  {
    title: "Enterprise knowledge",
    body: "One governed memory layer shared across agents, chat tools, and internal systems — partitioned, auditable, and deletable with signed proof.",
  },
] as const;

function UseCasesSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">Use cases</p>
        <h2 className="mb-12 max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl lg:max-w-none lg:whitespace-nowrap">
          For teams that can&rsquo;t afford to make things up
        </h2>
      </Reveal>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {USE_CASES.map((card, i) => (
          <Reveal key={card.title} delay={i * 90}>
            <div className="h-full rounded-lg border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-foreground/40 hover:shadow-lg">
              <h3 className="mb-1.5 font-semibold">{card.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{card.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="selection-on-dark relative overflow-hidden bg-[#0a0a0a]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="relative mx-auto max-w-4xl px-6 py-24 text-center text-[#fafafa]">
        <Reveal>
          <h2 className="mb-5 text-3xl font-semibold tracking-tight md:text-5xl">
            Give your agents a memory that knows its limits
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-[#a1a1aa]">
            Keep your provider. Keep your agent framework. Add the layer that remembers carefully
            and refuses honestly.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={AUTH_URL}
              className="group inline-flex items-center gap-2 rounded-full bg-[#fafafa] px-6 py-3 text-sm font-medium text-[#0a0a0a] transition-all hover:gap-3"
            >
              Get started
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={CONSOLE_URL}
              className="rounded-full border border-[#404040] px-6 py-3 text-sm font-medium text-[#fafafa] transition-colors hover:bg-[#1a1a1a]"
            >
              Open console
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function OfficialChannels() {
  return (
    <nav
      aria-label="Official channels"
      className="-ml-3 flex flex-wrap items-center justify-start gap-1"
    >
      {OFFICIAL_CHANNELS.map((channel) => (
        <a
          key={channel.label}
          href={channel.href}
          target="_blank"
          rel="noreferrer"
          aria-label={channel.label}
          title={channel.label}
          className="group relative inline-flex h-11 w-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-surface focus-visible:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <svg aria-hidden className="h-5 w-5 fill-current" viewBox="0 0 24 24">
            <use href={`/social-icons.svg?v=${PUBLIC_ASSET_REVISION}#${channel.icon}`} />
          </svg>
          <span
            aria-hidden
            className="pointer-events-none absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded bg-foreground px-2 py-1 font-sans text-[10px] leading-none text-background opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            {channel.label}
          </span>
        </a>
      ))}
    </nav>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-24 lg:py-16">
        <div className="flex h-full max-w-[30rem] flex-col">
          <div className="flex items-center gap-5">
            <a href="/" className="inline-flex items-center">
              {/* Large enough that the "StellarPath Memory Operating System" subtitle in
                  the lockup stays legible (it is illegible below ~h-14). */}
              <LogoLockup className="h-14" />
            </a>
            <span aria-hidden className="h-9 w-px bg-border" />
            <a
              href="https://www.veridicaltech.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Veridical Tech, Inc. — company website"
              title="Veridical Tech, Inc."
              className="inline-flex items-center transition-opacity hover:opacity-70"
            >
              <VeridicalTechMark className="h-9" />
            </a>
          </div>
          <p className="mt-7 max-w-[42ch] text-[0.9375rem] leading-7 tracking-[-0.012em] text-muted-foreground">
            Long-term memory built to create value.
          </p>
          <p className="mt-3 font-mono text-[0.6875rem] leading-5 uppercase tracking-[0.07em] text-muted-foreground">
            {PRODUCT_RELEASE} · Hosted Proxy · Local Proxy · MCP
          </p>
          <div className="mt-5 max-w-[44ch] space-y-2 text-[0.8125rem] leading-6 tracking-[-0.006em] text-muted-foreground">
            <p>Culva.dev is the official website of Culva.</p>
            <p>Culva Ledger is the current Culva product—a provider proxy with governed long-term memory for AI agents.</p>
          </div>
          <div className="mt-auto max-w-[28rem] pt-7">
            <p className="flex h-11 items-center text-[0.8125rem] leading-6 tracking-[-0.006em] text-muted-foreground">
              Culva is developed by Veridical Tech, Inc., a Delaware C corporation.
            </p>
          </div>
        </div>
        <div className="flex h-full flex-col lg:pt-6">
          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-x-10 gap-y-10 sm:grid-cols-3 lg:gap-x-14"
          >
            {FOOTER_GROUPS.map((group) => (
              <div key={group.label}>
                <h2 className="font-mono text-[0.6875rem] leading-5 uppercase tracking-[0.16em] text-muted-foreground">
                  {group.label}
                </h2>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        {...("external" in link
                          ? { target: "_blank", rel: "noreferrer" }
                          : {})}
                        className="text-[0.9375rem] leading-6 tracking-[-0.01em] text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none focus-visible:underline focus-visible:underline-offset-4"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <div className="mt-5 lg:mt-auto lg:pt-7">
            <OfficialChannels />
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-center gap-2 px-6 py-5 font-mono text-[11px] leading-5 text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Veridical Tech, Inc. All rights reserved.</span>
          <span>{PUBLIC_BRAND_NAME} · Culva · StellarPath Memory Operating System</span>
        </div>
      </div>
    </footer>
  );
}
