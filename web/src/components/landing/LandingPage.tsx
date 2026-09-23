import { lazy, Suspense } from "react";
import { ArrowRight } from "lucide-react";
import { LogoLockup, VeridicalTechMark } from "@/components/Logo";
import { HeroTerminal } from "@/components/landing/HeroTerminal";
import { LandingHeader } from "@/components/landing/LandingHeader";
import { Crosshair, LineSplit, RuleEvolve, ScanLine, TickRule } from "@/components/landing/Lines";
import { OfficialFacts } from "@/components/landing/OfficialFacts";
import { RequestChain } from "@/components/landing/RequestChain";
import { Reveal } from "@/components/landing/Reveal";
import { PAID_SKUS, PLAN_CATALOG } from "@/lib/billing/plan-catalog";
import { PRODUCT_NAME, PRODUCT_RELEASE, PUBLIC_BRAND_NAME } from "@/lib/product";

const MetricsBand = lazy(() =>
  import("@/components/landing/MetricsBand").then((module) => ({ default: module.MetricsBand })),
);

const NAV = [
  { id: "evidence", label: "Evidence" },
  { id: "contracts", label: "Contracts" },
  { id: "how", label: "How it fits" },
  { id: "enterprise", label: "Enterprise", href: "/enterprise" },
  { id: "bench", label: "Benchmarks" },
  { id: "pricing", label: "Pricing" },
] as const;

const DOCS_URL = "https://docs.spmos.ai";
const PRIVACY_URL = `${DOCS_URL}/privacy`;
const TERMS_URL = `${DOCS_URL}/terms`;

// Console (app.spmos.ai) owns auth and the dashboard. The landing is static
// and must never render its own login page.
const APP_URL = "https://app.spmos.ai";
const AUTH_URL = `${APP_URL}/auth`;
const CONSOLE_URL = `${APP_URL}/dashboard`;
const PUBLIC_ASSET_REVISION = "20260820.1";

const OFFICIAL_CHANNELS = [
  { label: "X", href: "https://x.com/SPMOSai", icon: "x" },
  { label: "GitHub", href: "https://github.com/VeridicalTech", icon: "github" },
  { label: "Hugging Face", href: "https://huggingface.co/spmos", icon: "huggingface" },
  { label: "YouTube", href: "https://www.youtube.com/@SPMOSai", icon: "youtube" },
  { label: "Reddit", href: "https://www.reddit.com/user/SPMOS/", icon: "reddit" },
] as const;

const FOOTER_GROUPS = [
  {
    label: "Product",
    links: [
      { label: "Evidence", href: "#evidence" },
      { label: "Contracts", href: "#contracts" },
      { label: "How it fits", href: "#how" },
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
        href: "https://docs.spmos.ai/local-proxy",
        external: true,
      },
      { label: "Docs", href: DOCS_URL, external: true },
      { label: "Console", href: CONSOLE_URL },
      { label: "Contact", href: "mailto:contact@spmos.ai" },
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
        <ProviderMarquee />
        <EvidenceSection />
        <ContractsSection />
        <HowItFitsSection />
        <Suspense fallback={<div className="h-56 border-y border-border bg-surface/30" />}>
          <MetricsBand />
        </Suspense>
        <ProveItSection />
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
    <section className="hero-field relative overflow-hidden">
      <div className="relative mx-auto max-w-4xl px-6 pb-20 pt-24 text-center">
        <Reveal eager>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-[var(--paper-raised)]/70 px-2.5 py-1 backdrop-blur sm:gap-2 sm:px-3">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-[var(--amber)] shadow-[0_0_0_3px_var(--amber-wash)]" />
            <span className="instrument-label sm:text-[11px]">
              {PUBLIC_BRAND_NAME} · Current release
            </span>
          </div>
        </Reveal>

        <Reveal eager delay={90}>
          <h1 className="mx-auto mt-7 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[var(--tracking-title)] text-foreground sm:text-5xl md:text-6xl">
            A false memory is worse
            <br />
            <span className="brand-gradient-text">than no memory</span>
          </h1>
        </Reveal>

        <Reveal eager delay={180}>
          <div className="mx-auto mt-7">
            <p className="mx-auto max-w-3xl text-balance text-lg font-medium leading-8 tracking-[-0.015em] text-foreground/80 md:text-xl">
              The verifiable memory layer for AI agents.
            </p>
            <p className="mx-auto mt-3 max-w-3xl text-balance text-base font-medium leading-7 tracking-[-0.01em] text-foreground/70">
              Every answer ships with signed evidence. Every refusal tells you why.
            </p>
            <p className="mx-auto mt-4 max-w-[72ch] text-pretty text-base leading-7 tracking-[-0.008em] text-muted-foreground">
              External memory should deliver precise context—not raw recall for the LLM to sort
              through.
            </p>
          </div>
        </Reveal>

        <Reveal eager delay={270}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={AUTH_URL}
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:gap-3 hover:bg-[var(--ink-soft)] hover:shadow-[0_0_0_1px_var(--amber-edge)]"
            >
              Get started
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#how"
              className="rounded-full border border-[var(--hairline-strong)] bg-transparent px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-[var(--amber-line)] hover:text-[var(--amber-ink)]"
            >
              How it works
            </a>
          </div>
        </Reveal>

        <Reveal eager delay={360} className="relative mx-auto mt-16 max-w-3xl">
          <HeroTerminal />
          <ScanLine />
        </Reveal>

        <Reveal eager delay={420}>
          {/* Draws on entry like every other rule: the connector is below the
              fold at load, so `eager` would only ever show it already drawn. */}
          <RuleEvolve orientation="vertical" className="mx-auto block h-8 w-[2px]" />
        </Reveal>

        <Reveal eager delay={440} className="mx-auto mt-6 max-w-3xl">
          <div className="flex flex-col gap-4 rounded-lg border border-[var(--hairline)] bg-[var(--paper-raised)]/40 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="instrument-label instrument-label-amber mb-2">Two lines change</p>
              <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-muted-foreground">
                {TWO_LINES_CHANGE}
              </pre>
            </div>
            <div className="shrink-0 border-t border-[var(--hairline)] pt-3 font-mono text-[11px] leading-5 text-muted-foreground sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
              MCP registry · ai.spmos/spm
              <br />
              Self-hostable · eval CLI in CI
            </div>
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
    <section className="selection-on-dark overflow-hidden border-y border-[var(--band-hairline)] bg-[var(--band)] py-10 text-[var(--band-text)]">
      <p className="mb-6 text-center font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--text-muted)]">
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
                  className="font-mono text-sm text-[var(--hairline-strong)] transition-colors hover:text-[var(--band-text)]"
                >
                  {name}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[var(--band)] to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[var(--band)] to-transparent"
        />
      </div>
    </section>
  );
}

const PROVE_IT_LINES = [
  'recall(question="What is the refund window?")',
  "→ answer · evidence_decision: supported · source_ids · read_token",
  "",
  'read(read_tokens=["gated-evidence+v1.…"])',
  '→ "Refunds are available within 30 days of purchase…"',
  "",
  'read(read_tokens=["gated-evidence+v1.…"])   # one character changed',
  '→ not_found: ["gated-evidence+v1.…"]',
].join("\n");

function EvidenceSection() {
  return (
    <section id="evidence" className="border-b border-border bg-surface">
      <div className="relative mx-auto max-w-6xl px-6 py-24">
        <Crosshair className="absolute left-6 top-24 -translate-x-1/2 -translate-y-1/2" />
        <Crosshair className="absolute bottom-24 right-6 translate-x-1/2 translate-y-1/2" />
        <RuleEvolve className="mb-10 block h-[2px] w-full" />
        <Reveal>
          <p className="mb-3 instrument-label instrument-label-amber">Evidence</p>
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
            Evidence, not vibes
          </h2>
          <p className="mt-6 max-w-3xl text-pretty leading-7 text-muted-foreground">
            Every recalled answer carries signed evidence. Change one character and the read
            fails closed. Deletions return receipts you can verify.
          </p>
        </Reveal>

        <LineSplit branches={3} className="mt-2 hidden h-10 w-full sm:block" />

        <div className="mt-2 grid gap-4 lg:grid-cols-2">
          <Reveal className="min-w-0 lg:col-span-2">
            <div className="glass h-full rounded-lg p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--amber-line)] hover:shadow-lg">
              <h3 className="mb-4 font-semibold">Prove it yourself</h3>
              <pre className="overflow-x-auto rounded-lg border border-[var(--hairline)] bg-background p-4 font-mono text-xs leading-relaxed text-muted-foreground">
                {PROVE_IT_LINES}
              </pre>
              <p className="mt-3 font-mono text-[11px] leading-5 text-muted-foreground">
                Tamper-evident and server-verified today. The Ed25519 public key is published;
                offline verification ships with the EdDSA cutover.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100} className="min-w-0">
            <div className="glass h-full rounded-lg p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--amber-line)] hover:shadow-lg">
              <h3 className="mb-2 font-semibold">Deletion receipts</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Each successful purge returns an HMAC-SHA256 receipt stored with the purge
                record — counters, scope, and key id included.
              </p>
              <p className="mt-4 font-mono text-xs leading-relaxed text-muted-foreground">
                delete(source_id) → receipt.signature → verify: absent
              </p>
            </div>
          </Reveal>

          <Reveal delay={140} className="min-w-0">
            <div className="glass h-full rounded-lg p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--amber-line)] hover:shadow-lg">
              <h3 className="mb-2 font-semibold">Audit export</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Requests carry signed receipts; recall reports its evidence, and deep evidence
                review reports rounds, selector tokens, and latency on every response.
              </p>
              <p className="mt-4 font-mono text-xs leading-relaxed text-muted-foreground">
                GET /v2/audit → receipts · evidence decisions · purge records
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-10 border-t border-[var(--hairline)] pt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-baseline md:justify-between">
            <div className="min-w-0">
              <p className="instrument-label instrument-label-amber mb-2">For procurement</p>
              <p className="font-mono text-xs leading-6 text-muted-foreground">
                Signed audit trail (/v2/audit) · deletion receipts with verify · per-tenant
                isolation · BYO provider keys
              </p>
            </div>
            <div className="shrink-0 text-xs leading-6 text-muted-foreground">
              SOC 2 Type II readiness underway ·{" "}
              <a
                href="/enterprise"
                className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
              >
                Enterprise
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const CONTRACT_ROWS = [
  {
    name: "Ingest states",
    shape: "accepted → processing → searchable",
    promise: (
      <>
        Failures return a reason. Poll, or long-poll with{" "}
        <code className="font-mono text-xs">wait_seconds</code>. You always know when memory is
        ready.
      </>
    ),
  },
  {
    name: "why_no_answer",
    shape: "not_found · insufficient_support · gate_refused",
    promise: "Every empty result says which one it was, and what to do about it.",
  },
  {
    name: "Machine-readable limits",
    shape: "caps · budgets · defaults",
    promise: (
      <>
        Defaults, caps, and budgets come from an endpoint, not a support ticket —{" "}
        <a
          href={DOCS_URL}
          target="_blank"
          rel="noreferrer"
          className="underline decoration-border underline-offset-4 hover:decoration-foreground"
        >
          docs.spmos.ai
        </a>
      </>
    ),
  },
] as const;

function ContractsSection() {
  return (
    <section id="contracts" className="relative mx-auto max-w-6xl px-6 py-24">
      <Crosshair className="absolute left-6 top-24 -translate-x-1/2 -translate-y-1/2" />
      <Crosshair className="absolute bottom-24 right-6 translate-x-1/2 translate-y-1/2" />
      <RuleEvolve className="mb-10 block h-[2px] w-full" />
      <Reveal>
        <p className="mb-3 instrument-label instrument-label-amber">Contracts</p>
        <h2 className="mb-4 max-w-3xl text-3xl font-semibold tracking-tight md:text-4xl">
          The boring contracts that make memory predictable
        </h2>
        <p className="mb-12 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Predictability is an API promise, not a tone of voice. Three contracts keep agents
          and CI scripts in control of every outcome.
        </p>
      </Reveal>

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Reveal className="min-w-0">
          <div className="overflow-x-auto rounded-lg border border-[var(--hairline)]">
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
                    <td className="px-4 py-4 font-mono text-xs text-[var(--amber-ink)]">
                      {row.shape}
                    </td>
                    <td className="px-4 py-4 text-xs leading-5 text-muted-foreground">
                      {row.promise}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal delay={140} className="relative min-w-0">
          <RuleEvolve
            orientation="vertical"
            className="absolute -left-4 top-0 hidden h-full w-[2px] lg:block"
          />
          <div className="space-y-3 rounded-lg border border-[var(--hairline)] bg-background p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              A refusal, on the record
            </p>
            <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-muted px-4 py-3 text-sm">
              What&rsquo;s the maximum dosage of compound XJ-4 for a 40kg patient?
            </div>
            <div className="max-w-[90%] rounded-2xl rounded-bl-md border border-[var(--hairline)] bg-background px-4 py-3 text-sm">
              <div className="font-mono font-medium">UNKNOWN — no supporting memory found.</div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-muted px-2.5 py-0.5 font-mono text-[11px]">
                  <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-foreground" />
                  why_no_answer.code: not_found
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  action_hint: rephrase · deep recall · store the source
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const TWO_LINES_CHANGE = [
  'base_url="https://api.spmos.ai/v1"',
  'api_key=os.environ["SPM_API_KEY"]',
].join("\n");

const FIT_CARDS = [
  {
    title: "Hosted proxy · Local Proxy · MCP",
    body: "Three entry points into the same governed memory plane. Choose by where model traffic flows, who holds the provider credential, and how memory is invoked.",
  },
  {
    title: "Tiered recall, honest cost",
    body: "Fast recall adds no generative LLM call — admission, evidence gating, compression, and receipts are deterministic code over embedding and reranking. Auto escalates only low-confidence queries to deep evidence collection, which reports its rounds, tokens, and latency on every response.",
  },
  {
    title: "Two lines change",
    body: "Point any OpenAI- or Anthropic-compatible client at the hosted proxy. The agent stays dumb about memory; recall, admission, compression, and ingest happen inside.",
    code: TWO_LINES_CHANGE,
  },
  {
    title: "Two planes. One blast-radius boundary",
    body: "Console work — keys, billing, settings — never sits between your agent and its provider. Configured API keys keep authenticating against the independent request plane.",
  },
] as const;

function HowItFitsSection() {
  return (
    <section id="how" className="border-y border-border bg-surface">
      <div className="relative mx-auto max-w-6xl px-6 py-24">
        <Crosshair className="absolute left-6 top-24 -translate-x-1/2 -translate-y-1/2" />
        <Crosshair className="absolute bottom-24 right-6 translate-x-1/2 translate-y-1/2" />
        <RuleEvolve className="mb-10 block h-[2px] w-full" />
        <Reveal>
          <p className="mb-3 instrument-label instrument-label-amber">How it fits</p>
          <h2 className="mb-4 max-w-3xl text-3xl font-semibold tracking-tight md:text-4xl">
            Three paths. One governed memory plane
          </h2>
          <p className="mb-12 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            The memory plane is the same everywhere. What varies is where model traffic flows,
            who holds the provider credential, and how memory is invoked.
          </p>
        </Reveal>

        <LineSplit branches={4} className="-mt-4 hidden h-10 w-full sm:block" />
        <div className="grid gap-4 sm:grid-cols-2">
          {FIT_CARDS.map((card, i) => (
            <Reveal key={card.title} phase={[i, FIT_CARDS.length]} className="min-w-0">
              <div className="h-full glass rounded-lg p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--amber-line)] hover:shadow-lg">
                <h3 className="mb-2 font-semibold">{card.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{card.body}</p>
                {"code" in card && (
                  <pre className="mt-4 overflow-x-auto rounded-lg border border-[var(--hairline)] bg-background p-3 font-mono text-xs leading-relaxed text-muted-foreground">
                    {card.code}
                  </pre>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200} className="mt-10">
          <RequestChain />
        </Reveal>
      </div>
    </section>
  );
}

function ProveItSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-24">
      <Reveal>
        <div className="glass rounded-lg p-8 text-center md:p-10">
          <p className="mb-3 instrument-label instrument-label-amber">Before production</p>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Prove it on your data
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            A CLI that ingests your corpus, asks your questions, and returns a scored report
            with confidence intervals. Run it in CI before you trust us with production.
          </p>
        </div>
      </Reveal>
    </section>
  );
}

function PricingSection() {
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-6 py-24">
      <RuleEvolve className="mb-10 block h-[2px] w-full" />
      <Reveal>
        <p className="mb-3 instrument-label instrument-label-amber">Pricing</p>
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
          <Reveal key={tier.code} phase={[i, PLAN_CATALOG.length]}>
            <div
              className={`flex h-full flex-col rounded-lg border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                tier.featured
                  ? "selection-on-dark border-foreground bg-[var(--band)] text-[var(--band-text)]"
                  : "border-border bg-card"
              }`}
            >
              <div className="mb-1 flex items-center justify-between">
                <h3 className="text-lg font-semibold">{tier.name}</h3>
                {tier.featured && (
                  <span className="rounded-full border border-[var(--hairline-strong)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--hairline-strong)]">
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
                          className={`font-mono text-xs ${tier.featured ? "text-[var(--text-muted)]" : "text-muted-foreground"}`}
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
                        className={`font-mono text-xs ${tier.featured ? "text-[var(--text-muted)]" : "text-muted-foreground"}`}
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
                href={tier.code === "enterprise" ? "mailto:contact@spmos.ai" : AUTH_URL}
                className={`rounded-full px-4 py-2 text-center text-sm font-medium transition-opacity hover:opacity-85 ${
                  tier.featured
                    ? "bg-[var(--band-text)] text-[var(--band)]"
                    : "border border-[var(--hairline)] bg-background text-foreground hover:bg-muted"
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
      <RuleEvolve className="mb-10 block h-[2px] w-full" />
      <Reveal>
        <p className="mb-3 instrument-label instrument-label-amber">Use cases</p>
        <h2 className="mb-12 max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl lg:max-w-none lg:whitespace-nowrap">
          For teams that can&rsquo;t afford to make things up
        </h2>
      </Reveal>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {USE_CASES.map((card, i) => (
          <Reveal key={card.title} phase={[i, USE_CASES.length]}>
            <div className="h-full glass rounded-lg p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--amber-line)] hover:shadow-lg">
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
    <section className="selection-on-dark relative overflow-hidden bg-[var(--band)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, var(--paper) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="relative mx-auto max-w-4xl px-6 py-24 text-center text-[var(--band-text)]">
        <Reveal>
          <h2 className="mb-5 text-3xl font-semibold tracking-tight md:text-5xl">
            Give your agents a memory that knows its limits
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-[var(--band-muted)]">
            Keep your provider. Keep your agent framework. Add the layer that remembers carefully
            and refuses honestly.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={AUTH_URL}
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--band-text)] px-6 py-3 text-sm font-medium text-[var(--band)] transition-all hover:gap-3"
            >
              Get started
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={CONSOLE_URL}
              className="rounded-full border border-[var(--hairline-strong)] px-6 py-3 text-sm font-medium text-[var(--band-text)] transition-colors hover:bg-[var(--band-hairline)]"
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
      <div className="mx-auto max-w-6xl px-6 pt-10">
        <TickRule className="w-full" />
      </div>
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
            <p>SPMOS.ai is the official website of SPMOS.</p>
            <p>SPM-Polaris is the current SPMOS product—a provider proxy with governed long-term memory for AI agents.</p>
          </div>
          <div className="mt-auto max-w-[28rem] pt-7">
            <p className="flex h-11 items-center text-[0.8125rem] leading-6 tracking-[-0.006em] text-muted-foreground">
              SPMOS is developed by Veridical Tech, Inc., a Delaware C corporation.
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
          <span>{PUBLIC_BRAND_NAME} · SPMOS · StellarPath Memory Operating System</span>
          <span>
            Typefaces: MiSans · Geist · JetBrains Mono —{" "}
            <a
              className="underline decoration-[var(--hairline-strong)] underline-offset-4 transition-colors hover:text-[var(--amber-ink)]"
              href="/fonts/MiSans-license.pdf"
            >
              MiSans licence
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
