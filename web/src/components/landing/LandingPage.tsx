import { lazy, Suspense } from "react";
import { ArrowRight } from "lucide-react";
import { Logo, LogoLockup } from "@/components/Logo";
import { HeroTerminal } from "@/components/landing/HeroTerminal";
import { CodeTabs } from "@/components/landing/CodeTabs";
import { RequestChain } from "@/components/landing/RequestChain";
import { Reveal } from "@/components/landing/Reveal";
import { PAID_SKUS, PLAN_CATALOG } from "@/lib/billing/plan-catalog";

const MetricsBand = lazy(() =>
  import("@/components/landing/MetricsBand").then((module) => ({ default: module.MetricsBand })),
);
const BenchmarkBars = lazy(() =>
  import("@/components/landing/BenchmarkBars").then((module) => ({
    default: module.BenchmarkBars,
  })),
);

const NAV = [
  { id: "how", label: "How it works" },
  { id: "architecture", label: "Architecture" },
  { id: "governance", label: "Governance" },
  { id: "bench", label: "Benchmarks" },
  { id: "pricing", label: "Pricing" },
  { id: "deploy", label: "Access" },
] as const;

const DOCS_URL = "https://docs.spmos.ai";

// Console (app.spmos.ai) owns auth and the dashboard. The landing is static
// and must never render its own login page.
const APP_URL = "https://app.spmos.ai";
const AUTH_URL = `${APP_URL}/auth`;
const CONSOLE_URL = `${APP_URL}/dashboard`;
const PRIVACY_URL = `${APP_URL}/privacy`;
const TERMS_URL = `${APP_URL}/terms`;
const DPA_URL = `${APP_URL}/dpa`;

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="/" className="flex items-center gap-2">
            <Logo withSubtitle />
          </a>
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 text-sm text-muted-foreground md:flex"
          >
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
            <a
              href={DOCS_URL}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-foreground"
            >
              Docs
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <a
              href={CONSOLE_URL}
              className="rounded-full bg-foreground px-4 py-1.5 text-xs font-medium text-background transition-all hover:px-5"
            >
              Open console
            </a>
          </div>
        </div>
      </header>
      <main>
        <HeroSection />
        <ProviderMarquee />
        <Suspense fallback={<div className="h-56 border-y border-border bg-surface/30" />}>
          <MetricsBand />
        </Suspense>
        <HowSection />
        <ZeroLlmSection />
        <IntegrationSection />
        <ArchitectureSection />
        <GovernanceSection />
        <Suspense fallback={<div className="h-80" />}>
          <BenchmarkBars />
        </Suspense>
        <ReliabilitySection />
        <DeploySection />
        <PricingSection />
        <UseCasesSection />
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
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-3 py-1 backdrop-blur">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-foreground" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              SPM · StellarPath Memory
            </span>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <h1 className="mx-auto mt-7 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl md:text-6xl">
            A false memory is worse
            <br />
            <span className="brand-gradient-text">than no memory.</span>
          </h1>
        </Reveal>

        <Reveal delay={180}>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            External memory should stand behind what it returns — not hide behind the LLM. SPM is a
            provider proxy with governed long-term memory: point your agents at{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
              api.spmos.ai
            </code>
            , and every request gains evidence-gated recall, deterministic compression, and a signed
            audit trail — without one extra LLM call in the hot path.
          </p>
        </Reveal>

        <Reveal delay={270}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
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

        <Reveal delay={360} className="relative mx-auto mt-16 max-w-3xl">
          <HeroTerminal />
        </Reveal>

        <Reveal delay={450}>
          <p className="mx-auto mt-14 max-w-xl font-mono text-xs leading-relaxed tracking-wide text-muted-foreground">
            Architecture and technology make SPM possible.
            <br />
            Fighting for the next 0.01% of retrieval precision is why SPM exists.
          </p>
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
    <section className="overflow-hidden border-y border-[#1a1a1a] bg-[#0a0a0a] py-10 text-[#fafafa]">
      <p className="mb-6 text-center font-mono text-[11px] uppercase tracking-[0.22em] text-[#8a8a8a]">
        Bring your own provider — we never meter your inference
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

const HOW_CARDS = [
  {
    title: "Recall with a gate",
    body: "Candidates are filtered by tenancy, provenance, and placement before anything reaches the prompt. If no evidence survives the gate, SPM refuses instead of guessing.",
  },
  {
    title: "Compress without a generative model",
    body: "Context construction is deterministic code, not another generative LLM call. Retrieved memory is folded into the prompt at zero added inference cost — measured at 99.507% context reduction.",
  },
  {
    title: "Ingest without blocking",
    body: "After the response streams back, an outbox job extracts memory asynchronously: idempotent, retried, dead-lettered, tenant-isolated. A slow ingest never breaks a live request.",
  },
] as const;

function HowSection() {
  return (
    <section id="how" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">
          How it works
        </p>
        <h2 className="mb-4 max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
          One request, six honest stages.
        </h2>
        <p className="mb-12 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Recall and provider forwarding are two explicitly separate stages. The provider never
          decides what is remembered, ranked, or admitted — SPM does.
        </p>
      </Reveal>
      {/* Horizontal chain on desktop; vertical flow on mobile (the SVG's
          min width would otherwise clip the frame). */}
      <Reveal delay={120}>
        <div className="hidden md:block">
          <RequestChain />
        </div>
        <ol className="space-y-0 md:hidden">
          {[
            ["Client", "Codex · Claude Code"],
            ["Edge", "TLS · WAF · stream"],
            ["Gateway", "auth · tenant · quota"],
            ["Memory", "recall · gate · compress"],
            ["Provider", "your BYO endpoint"],
            ["Receipt", "usage · audit · ingest"],
          ].map(([title, sub], i, arr) => (
            <li key={title} className="relative flex gap-4 pb-6">
              <div className="flex flex-col items-center">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-border font-mono text-[11px] text-muted-foreground">
                  {i + 1}
                </span>
                {i < arr.length - 1 && <span className="w-px flex-1 bg-border" />}
              </div>
              <div className="pt-0.5">
                <p className="text-sm font-semibold">{title}</p>
                <p className="font-mono text-xs text-muted-foreground">{sub}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {HOW_CARDS.map((card, i) => (
          <Reveal key={card.title} delay={i * 100}>
            <div className="group h-full rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-foreground/40 hover:shadow-lg">
              <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
              <h3 className="mb-2 mt-4 text-lg font-semibold">{card.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{card.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const ZERO_LLM_CARDS = [
  {
    title: "No generative LLM in the memory core",
    body: "Admission, evidence gating, compression, lifecycle, and receipts are deterministic code. Dedicated embedding and reranking models support retrieval without adding a generative inference call.",
  },
  {
    title: "One memory, every provider",
    body: "DeepSeek today, Claude tomorrow, mixed fleets by route. Switch or combine models freely — the context layer stays exactly where it is.",
  },
  {
    title: "8.4× leaner than replaying history",
    body: "Measured against full-context replay on the LoCoMo arm: 20.2k reader tokens per query instead of the whole conversation, every time.",
  },
  {
    title: "Your provider bill stays yours",
    body: "Your selected provider meters generative inference. SPM does not resell or mark up that inference; embedding and reranking remain part of the hosted memory service.",
  },
] as const;

function ZeroLlmSection() {
  return (
    <section className="border-y border-[#1a1a1a] bg-[#050505] text-[#fafafa]">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#8a8a8a]">
            Zero-LLM memory
          </p>
          <h2 className="mb-4 max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
            Memory without an inference bill.
          </h2>
          <p className="mb-12 max-w-2xl text-sm leading-relaxed text-[#a1a1aa]">
            Most memory products add a generative call to remember. SPM doesn&rsquo;t — retrieval
            uses dedicated embedding and reranking, while memory decisions and compression remain
            code.
          </p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {ZERO_LLM_CARDS.map((card, i) => (
            <Reveal key={card.title} delay={i * 90}>
              <div className="h-full rounded-2xl border border-[#262626] bg-[#0a0a0a] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#525252]">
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
    <section className="relative overflow-hidden bg-[#050505] text-[#fafafa]">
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
            Integration
          </p>
          <h2 className="mb-4 text-3xl font-semibold tracking-tight md:text-4xl">
            Two lines change. The agent stays dumb about memory.
          </h2>
          <p className="text-sm leading-relaxed text-[#a1a1aa]">
            Codex, Claude Code, or any OpenAI/Anthropic-compatible client keeps its own logic. Swap
            the base URL and key — SPM handles recall, admission, compression, ingest, and the
            request receipt behind a protocol-native API.
          </p>
          <ul className="mt-6 space-y-2 font-mono text-xs text-[#8a8a8a]">
            <li>· OpenAI Chat Completions &amp; Responses API</li>
            <li>· Anthropic Messages</li>
            <li>· MCP server for agent tooling</li>
            <li>· Streaming passthrough, receipts attached</li>
          </ul>
        </Reveal>
        <Reveal delay={140} className="min-w-0">
          <CodeTabs />
        </Reveal>
      </div>
    </section>
  );
}

const CONTROL_PLANE = [
  "Accounts, sessions, organizations",
  "Tenants and memory namespaces",
  "API keys and vaulted provider credentials",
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
          Two planes. One blast-radius boundary.
        </h2>
        <p className="mb-12 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          The console and the request path share nothing critical. Account work — keys, billing,
          settings — never sits between your agent and its provider.
        </p>
      </Reveal>
      <div className="grid gap-4 md:grid-cols-2">
        <Reveal>
          <PlaneCard title="Console plane" tag="app.spmos.ai" items={CONTROL_PLANE} dark={false} />
        </Reveal>
        <Reveal delay={120}>
          <PlaneCard title="Request plane" tag="api.spmos.ai" items={DATA_PLANE} dark />
        </Reveal>
      </div>
      <Reveal delay={200}>
        <div className="mt-6 rounded-2xl border border-border bg-[#0a0a0a] px-8 py-6 text-center">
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
      className={`h-full rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
        dark
          ? "border-[#262626] bg-[#0a0a0a] text-[#fafafa]"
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
    body: "The evidence gate fails closed. When nothing in memory supports the query, SPM says UNKNOWN with a gate reason — so your agent escalates instead of confabulating.",
  },
  {
    title: "Provenance has a ladder",
    body: "Every memory is stamped user, assistant, or derived at write time. Conflicts resolve by authority rank, and the model can never promote its own claims.",
  },
  {
    title: "Deletion leaves a signature",
    body: "Each successful purge returns an HMAC-SHA256 receipt stored with the purge record — counters, scope, and key id included. Verify it later; don’t trust, check.",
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
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">
            Governance
          </p>
          <h2 className="mb-4 max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
            Memory you can audit, refuse, and prove gone.
          </h2>
        </Reveal>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="max-w-lg leading-relaxed text-muted-foreground">
              Most memory layers optimize for recall rate. SPM optimizes for the moment the right
              answer is silence — and gives you the receipt when data must disappear.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {GOVERNANCE_CARDS.slice(0, 2).map((card, i) => (
                <GovernanceCard key={card.title} card={card} delay={i * 100} />
              ))}
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="space-y-3 rounded-2xl border border-border bg-background p-5">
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
      <div className="h-full rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-foreground/40 hover:shadow-lg">
        <h3 className="mb-2 font-semibold">{card.title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{card.body}</p>
      </div>
    </Reveal>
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
          Designed for the day something breaks.
        </h2>
      </Reveal>
      <div className="grid gap-4 sm:grid-cols-2">
        {FAILURE_CARDS.map((card, i) => (
          <Reveal key={card.when} delay={i * 90}>
            <div className="group h-full rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-foreground/40 hover:shadow-lg">
              <h3 className="mb-2 font-mono text-sm font-semibold">{card.when}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{card.then}</p>
            </div>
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
          Inference is yours. Memory is flat.
        </h2>
        <p className="mb-12 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Your models stay on your provider bill. SPM prices only the memory plane — no inference
          markup, no automatic overage, no resale.
        </p>
      </Reveal>
      <div className="grid gap-4 md:grid-cols-4">
        {PLAN_CATALOG.map((tier, i) => (
          <Reveal key={tier.code} delay={i * 90}>
            <div
              className={`flex h-full flex-col rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                tier.featured
                  ? "border-foreground bg-[#0a0a0a] text-[#fafafa]"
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
                  tier.rateLimit,
                  tier.monthlyWrites,
                  tier.storedMemories,
                  tier.providerChannels,
                  tier.support,
                ].map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <span
                      className={`mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full ${
                        tier.featured ? "bg-[#737373]" : "bg-foreground/50"
                      }`}
                    />
                    <span className={tier.featured ? "text-[#d4d4d4]" : "text-muted-foreground"}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href={tier.code === "enterprise" ? "mailto:contact@spmos.ai" : AUTH_URL}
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
        provider; SPM plan allowances cover only the hosted memory service.
      </p>
    </section>
  );
}

const ACCESS_CARDS = [
  {
    name: "Provider proxy",
    shape: "api.spmos.ai · OpenAI & Anthropic compatible",
    note: "Swap base URL and key. Chat Completions, Responses, and Messages dialects, streaming passthrough, receipts attached.",
  },
  {
    name: "MCP server",
    shape: "api.spmos.ai/mcp · agent-native tooling",
    note: "remember, recall, read, delete, status — Codex and Claude Code plug in as MCP clients.",
  },
] as const;

function DeploySection() {
  return (
    <section id="deploy" className="border-y border-[#1a1a1a] bg-[#050505] text-[#fafafa]">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#8a8a8a]">Access</p>
          <h2 className="mb-4 max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
            Two doors in. Nothing to self-host.
          </h2>
          <p className="mb-12 max-w-2xl text-sm leading-relaxed text-[#a1a1aa]">
            SPM is a hosted service. You integrate through the proxy or MCP — there is no appliance
            to run, no cluster to babysit, and no fork of the memory plane drifting from its
            guarantees.
          </p>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          {ACCESS_CARDS.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 100}>
              <div className="h-full rounded-2xl border border-[#262626] bg-[#0a0a0a] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#525252]">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-lg font-semibold">{tier.name}</h3>
                  <span className="font-mono text-xs text-[#737373]">0{i + 1}</span>
                </div>
                <p className="font-mono text-xs leading-relaxed text-[#a3a3a3]">{tier.shape}</p>
                <p className="mt-4 text-sm leading-relaxed text-[#8a8a8a]">{tier.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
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
    body: "Placement controls, audit trails, and signed purge receipts give compliance something it can actually verify.",
  },
] as const;

function UseCasesSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">Use cases</p>
        <h2 className="mb-12 max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
          For teams that can&rsquo;t afford to make things up.
        </h2>
      </Reveal>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {USE_CASES.map((card, i) => (
          <Reveal key={card.title} delay={i * 90}>
            <div className="h-full rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-foreground/40 hover:shadow-lg">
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
    <section className="relative overflow-hidden bg-[#0a0a0a]">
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
            Give your agents a memory that knows its limits.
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

function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-12 md:flex-row md:items-center">
        <div>
          <a href="/" className="inline-flex items-center">
            {/* Large enough that the "StellarPath Memory System" subtitle in
                the lockup stays legible (it is illegible below ~h-14). */}
            <LogoLockup className="h-16" />
          </a>
          <p className="mt-2 font-mono text-xs text-muted-foreground">
            StellarPath Memory · Provider Proxy · MCP
          </p>
        </div>
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-6 text-sm text-muted-foreground"
        >
          <a href="#how" className="transition-colors hover:text-foreground">
            How it works
          </a>
          <a href="#architecture" className="transition-colors hover:text-foreground">
            Architecture
          </a>
          <a href="#governance" className="transition-colors hover:text-foreground">
            Governance
          </a>
          <a href="#bench" className="transition-colors hover:text-foreground">
            Benchmarks
          </a>
          <a
            href={DOCS_URL}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-foreground"
          >
            Docs
          </a>
          <a href={CONSOLE_URL} className="transition-colors hover:text-foreground">
            Console
          </a>
          <a href={PRIVACY_URL} className="transition-colors hover:text-foreground">
            Privacy
          </a>
          <a href={TERMS_URL} className="transition-colors hover:text-foreground">
            Terms
          </a>
          <a href={DPA_URL} className="transition-colors hover:text-foreground">
            DPA
          </a>
          <a href="mailto:contact@spmos.ai" className="transition-colors hover:text-foreground">
            Contact
          </a>
        </nav>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex h-12 max-w-6xl items-center justify-between px-6 font-mono text-xs text-muted-foreground">
          <span>© 2026 SPM · StellarPath Memory</span>
          <span>memory with receipts</span>
        </div>
      </div>
    </footer>
  );
}
