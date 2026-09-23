import { useEffect, useRef, useState } from "react";
import { TickRule } from "@/components/landing/Lines";
import { PRODUCT_RELEASE } from "@/lib/product";

const OBSERVATIONS = [
  {
    value: "66,265 → 365",
    label: "Provider-input reduction · example",
    detail: "One eligible hosted request; not an average — 0% reduction is common for short or new conversations",
  },
  {
    value: "43k–53k tok",
    label: "Tool output removed per request",
    detail: "About 85% of removable tool output · sampled production agentic sessions, 2026-08",
  },
  {
    value: "~2 min → ~35 s",
    label: "Upstream response time",
    detail: "Same agentic sample after tool-output removal · observation, not an SLO",
  },
  {
    value: "30 / 45",
    label: "Starter burst accepted",
    detail: "15 requests returned HTTP 429 · one measured 30 req/min window",
  },
  {
    value: "8.23 s",
    label: "New MCP memory to ready",
    detail: "One production remember/status round trip",
  },
  {
    value: "Byte-for-byte",
    label: "MCP read integrity",
    detail: "Stored and read text matched · one production remember-to-read round trip",
  },
] as const;

const RECALL_DEPTHS = [
  {
    depth: "fast",
    refused: "23/23",
    hit: "15/15",
    tokens: "0",
    latency: "~3 ms",
  },
  {
    depth: "auto (default)",
    refused: "all passed",
    hit: "all passed",
    tokens: "only ~55% low-confidence queries pay · 52–66% of deep cost",
    latency: "~3.5 ms",
  },
  {
    depth: "deep",
    refused: "all passed",
    hit: "all passed",
    tokens: "highest · multi-round evidence collection",
    latency: "~1.3 s",
  },
] as const;

function useOnceInView<T extends Element>(rootMargin = "0px") {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [rootMargin]);

  return [ref, inView] as const;
}

export function MetricsBand() {
  const [gridRef, inView] = useOnceInView<HTMLDivElement>();
  return (
    <section id="bench" className="border-y border-border bg-surface/30">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <TickRule className="mb-6 w-full" />
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          <p>Dated production observations</p>
          <p>Current release · {PRODUCT_RELEASE}</p>
        </div>
        <p className="mb-10 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          These are bounded first-party observations, not guarantees, SLOs, or recall-quality
          benchmarks. Each card states its sample scope; current methodology and excluded historical
          results are documented separately.
        </p>
        <div
          ref={gridRef}
          className="grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-border md:grid-cols-3"
        >
          {OBSERVATIONS.map((observation, index) => (
            <div
              key={observation.label}
              style={{ transitionDelay: `${index * 80}ms` }}
              className={`bg-[var(--paper-raised)] p-6 transition-[opacity,transform] duration-500 ease-[var(--ease-instrument)] motion-reduce:transition-none ${
                inView ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
            >
              {/* The reading resolves out of blur, the way a decrypted field
                  lands on an instrument readout. */}
              <div
                className={`text-2xl font-semibold tabular-nums tracking-[var(--tracking-title)] text-foreground md:text-3xl ${
                  inView ? "decrypt-in" : ""
                }`}
              >
                {observation.value}
              </div>
              <div className="mt-2 text-sm text-muted-foreground">{observation.label}</div>
              <div className="mt-1 font-mono text-[11px] leading-5 text-muted-foreground">
                {observation.detail}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Recall depth: cost–quality Pareto · frozen probe 2026-08-25, two arms, reproducible in
            repo
          </p>
          <div className="overflow-x-auto rounded-lg border border-[var(--hairline)]">
            <table className="w-full min-w-[40rem] text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-surface/50 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  <th className="px-4 py-3 font-medium">Depth</th>
                  <th className="px-4 py-3 font-medium">Unanswerable refused</th>
                  <th className="px-4 py-3 font-medium">Answerable hit</th>
                  <th className="px-4 py-3 font-medium">Provider tokens</th>
                  <th className="px-4 py-3 font-medium">Typical latency</th>
                </tr>
              </thead>
              <tbody>
                {RECALL_DEPTHS.map((row) => (
                  <tr key={row.depth} className="border-b border-border last:border-b-0">
                    <td className="px-4 py-3 font-mono text-xs font-semibold">{row.depth}</td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                      {row.refused}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{row.hit}</td>
                    <td className="px-4 py-3 text-xs leading-5 text-muted-foreground">
                      {row.tokens}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                      {row.latency}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="mt-6 font-mono text-xs text-[var(--tertiary-foreground)]">
          Scope and limitations: {" "}
          <a
            href="https://docs.spmos.ai/benchmarks"
            target="_blank"
            rel="noreferrer"
            className="underline decoration-border underline-offset-4 hover:decoration-foreground"
          >
            benchmark evidence
          </a>
          . Recall-quality re-anchoring remains pending; historical scores are not current evidence.
        </p>
      </div>
    </section>
  );
}
