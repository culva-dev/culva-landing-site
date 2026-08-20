import { useState } from "react";
import {
  Check,
  ChevronRight,
  Copy,
  KeyRound,
  Play,
  RefreshCw,
  SearchCheck,
  ShieldX,
} from "lucide-react";
import { UsageQuotaPanel } from "@/components/landing/UsageQuotaPanel";

type OperationalView = "recall" | "refusals" | "keys" | "usage" | "channels";

export function OperationalPreviewPanel({ view }: { view: OperationalView }) {
  if (view === "recall") return <RecallPanel />;
  if (view === "refusals") return <RefusalsPanel />;
  if (view === "keys") return <KeysPanel />;
  if (view === "usage") return <UsageQuotaPanel />;
  return <ChannelPanel />;
}

function PageIntro({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <div>
      <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#7f7f7f]">{eyebrow}</p>
      <h3 className="mt-1.5 text-2xl font-semibold tracking-[-0.035em]">{title}</h3>
      <p className="mt-1.5 max-w-2xl text-[11px] leading-4 text-[#696969]">{body}</p>
    </div>
  );
}

function RecallPanel() {
  const [ran, setRan] = useState(false);
  return (
    <div className="mx-auto max-w-4xl">
      <PageIntro eyebrow="RECALL PLAYGROUND" title="Try SPM before the model sees it" body="Store a memory, ask a question, and inspect what the evidence gate admits or refuses." />
      <div className="mt-5 grid gap-3 lg:grid-cols-2">
        <section className="rounded-lg border border-[#d8d8d8] bg-white p-4">
          <div className="flex items-center gap-2 text-[11px] font-semibold"><span className="grid h-5 w-5 place-items-center rounded-full bg-[#171717] font-mono text-[8px] text-white">1</span>Ingest a memory</div>
          <label className="mt-3 block text-[9px] text-[#737373]">Memory text</label>
          <div className="mt-1.5 min-h-20 rounded-md border border-[#d8d8d8] bg-white p-3 text-[10px] leading-4 text-[#4f4f4f]">The Polaris release candidate completed its evidence-gate review on August 18.</div>
          <button type="button" className="mt-3 rounded-md border border-[#d7d7d7] bg-white px-3 py-1.5 text-[9px] font-medium">Stored in demo workspace</button>
        </section>
        <section className="rounded-lg border border-[#d8d8d8] bg-white p-4">
          <div className="flex items-center gap-2 text-[11px] font-semibold"><span className="grid h-5 w-5 place-items-center rounded-full bg-[#171717] font-mono text-[8px] text-white">2</span>Ask a question</div>
          <label className="mt-3 block text-[9px] text-[#737373]">Question</label>
          <div className="mt-1.5 min-h-20 rounded-md border border-[#d8d8d8] bg-white p-3 text-[10px] leading-4 text-[#4f4f4f]">When did the Polaris release candidate complete evidence-gate review?</div>
          <button type="button" onClick={() => setRan(true)} className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-[#151515] px-3 py-1.5 text-[9px] font-medium text-white"><Play className="h-3 w-3" fill="currentColor" />Run recall</button>
        </section>
      </div>
      <section className="mt-3 rounded-lg border border-[#d8d8d8] bg-white p-4" aria-live="polite">
        <div className="flex items-center justify-between"><p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#777777]">Result trace</p><span className="font-mono text-[8px] text-[#8a8a8a]">FIXED DEMO</span></div>
        {ran ? (
          <div className="mt-3 grid gap-2.5 sm:grid-cols-[1fr_auto] sm:items-center">
            <div><p className="text-[11px] font-semibold">August 18.</p><p className="mt-1 text-[9px] leading-4 text-[#747474]">1 candidate admitted · exact source span attached · no unsupported candidates forwarded.</p></div>
            <span className="rounded-full border border-[#d8d8d8] bg-white px-2.5 py-1 font-mono text-[8px] font-semibold text-[#242424]">PASS · 0.982</span>
          </div>
        ) : <p className="mt-3 text-[10px] text-[#848484]">Run the fixed question to reveal its evidence trace.</p>}
      </section>
    </div>
  );
}

const REFUSALS = [
  ["req_demo_7f21", "no_candidate", "0", "14:32:18"],
  ["req_demo_39ac", "below_threshold", "2", "13:08:44"],
  ["req_demo_12d8", "source_conflict", "3", "11:51:06"],
] as const;

function RefusalsPanel() {
  const [selected, setSelected] = useState(0);
  return (
    <div className="mx-auto max-w-4xl">
      <PageIntro eyebrow="REFUSALS" title="Silence is an observable outcome" body="Every refusal retains its gate reason, evidence count, and request receipt." />
      <div className="mt-5 grid grid-cols-3 gap-2.5">
        {[["Refusals", "7"], ["Refusal rate", "2.3%"], ["Unsupported passes", "0"]].map(([label, value]) => <div key={label} className="rounded-lg border border-[#d8d8d8] bg-white p-3"><p className="text-[8px] text-[#7b7b7b]">{label}</p><p className="mt-1 font-mono text-lg font-semibold">{value}</p></div>)}
      </div>
      <div className="mt-3 overflow-hidden rounded-lg border border-[#d8d8d8] bg-white">
        <div className="grid grid-cols-[1.15fr_1.2fr_.55fr_.7fr] border-b border-[#e2e2e2] bg-white px-3 py-2 font-mono text-[8px] uppercase tracking-[0.12em] text-[#7b7b7b]"><span>Request</span><span>Gate reason</span><span>Evidence</span><span>Time</span></div>
        {REFUSALS.map((row, index) => <button key={row[0]} type="button" onClick={() => setSelected(index)} className={`grid w-full grid-cols-[1.15fr_1.2fr_.55fr_.7fr] items-center bg-white px-3 py-2.5 text-left font-mono text-[9px] ${selected === index ? "shadow-[inset_2px_0_0_#111]" : "hover:shadow-[inset_2px_0_0_#111]"}`}><span>{row[0]}</span><span>{row[1]}</span><span>{row[2]}</span><span>{row[3]}</span></button>)}
      </div>
      <div className="mt-3 flex items-start gap-3 rounded-lg border border-[#d8d8d8] bg-white p-3.5"><ShieldX className="mt-0.5 h-4 w-4 text-[#777777]" strokeWidth={1.5} /><div><p className="text-[10px] font-semibold">{REFUSALS[selected][1]}</p><p className="mt-1 text-[9px] leading-4 text-[#767676]">The request stopped at the evidence gate. Nothing was handed downstream to the LLM.</p></div></div>
    </div>
  );
}

const ROUTES = [
  ["GET", "/health", "Service and embedding mode"],
  ["POST", "/v1/chat/completions", "OpenAI-compatible chat"],
  ["POST", "/v1/responses", "OpenAI-compatible responses"],
  ["POST", "/v1/messages", "Anthropic-compatible messages"],
] as const;

function KeysPanel() {
  const [copied, setCopied] = useState("");
  return (
    <div className="mx-auto max-w-4xl">
      <PageIntro eyebrow="API & TOKENS" title="Public Gateway API" body="Use scoped SPM keys with the supported provider-compatible endpoints. Provider credentials stay outside memory." />
      <div className="mt-5 overflow-hidden rounded-lg border border-[#d8d8d8] bg-white">
        {ROUTES.map(([method, path, note]) => <div key={path} className="grid grid-cols-[42px_1fr_auto] items-center gap-2 border-b border-[#e4e4e4] px-3 py-2.5 last:border-0"><span className="font-mono text-[8px] font-semibold text-[#5f5f5f]">{method}</span><div><code className="text-[10px] font-semibold">{path}</code><p className="mt-0.5 text-[8px] text-[#868686]">{note}</p></div><button type="button" onClick={() => setCopied(path)} aria-label={`Copy ${path}`} className="rounded-md p-1.5 text-[#777777] hover:ring-1 hover:ring-[#d8d8d8]"><Copy className="h-3 w-3" />{copied === path && <span className="sr-only">Copied</span>}</button></div>)}
      </div>
      <div className="mt-3 rounded-lg border border-[#d8d8d8] bg-white p-4">
        <div className="flex items-center justify-between"><div><p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#777777]">API keys</p><p className="mt-1 text-[9px] text-[#858585]">Only the prefix remains visible after creation.</p></div><button type="button" className="inline-flex items-center gap-1.5 rounded-md bg-[#151515] px-3 py-1.5 text-[9px] font-medium text-white"><KeyRound className="h-3 w-3" />Create key</button></div>
        <div className="mt-3 grid grid-cols-[1fr_1fr_.8fr_auto] items-center rounded-md border border-[#e5e5e5] bg-white px-3 py-2.5 text-[9px]"><span className="font-medium">Production gateway</span><code>spm_live_••••7K2</code><span className="text-[#797979]">Last used 4m ago</span><span className="rounded-full border border-[#d8d8d8] bg-white px-2 py-1 font-mono text-[8px] font-medium text-[#242424]">ACTIVE</span></div>
      </div>
    </div>
  );
}

function ChannelPanel() {
  const [refreshed, setRefreshed] = useState(false);
  const details = [["Service", "ok"], ["Runtime", "saas"], ["Memory vectorization", "provider"], ["Active tier", "L1"], ["Region", "local"]];
  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex items-start justify-between gap-3"><PageIntro eyebrow="CHANNEL STATUS" title="Health, without guesswork" body="Live-shaped service state mirrors the production health contract without connecting this preview to production." /><button type="button" onClick={() => setRefreshed(true)} className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#d7d7d7] bg-white px-2.5 py-1.5 text-[9px] font-medium"><RefreshCw className={`h-3 w-3 ${refreshed ? "animate-spin" : ""}`} />Refresh</button></div>
      <section className="mt-5 overflow-hidden rounded-lg border border-[#d8d8d8] bg-white">
        <div className="flex items-center justify-between border-b border-[#e1e1e1] bg-white px-4 py-3"><code className="text-[10px] font-semibold">GET /health</code><span className="inline-flex items-center gap-1.5 rounded-full border border-[#d8d8d8] bg-white px-2.5 py-1 font-mono text-[8px] font-semibold text-[#242424]"><span className="h-1.5 w-1.5 rounded-full bg-[#181818]" />200 OK</span></div>
        <dl className="divide-y divide-[#e8e8e8]">{details.map(([label, value]) => <div key={label} className="grid grid-cols-[1fr_auto] items-center px-4 py-3"><dt className="text-[10px] text-[#696969]">{label}</dt><dd className="inline-flex items-center gap-2 font-mono text-[10px] font-medium"><Check className="h-3 w-3 text-[#303030]" />{value}</dd></div>)}</dl>
      </section>
      <p className="mt-3 flex items-center gap-1.5 text-[9px] text-[#818181]"><SearchCheck className="h-3 w-3" />Credential state and provider reachability are evaluated separately from memory admission.<ChevronRight className="h-3 w-3" /></p>
    </div>
  );
}
