import { useEffect, useRef, useState } from "react";
import { PRODUCT_RELEASE } from "@/lib/product";

const OBSERVATIONS = [
  {
    value: "99.45%",
    label: "Less provider input",
    detail: "66,265 original → 365 forwarded; 279 recalled · one eligible hosted request",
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
          className="grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-border md:grid-cols-4"
        >
          {OBSERVATIONS.map((observation, index) => (
            <div
              key={observation.label}
              style={{ transitionDelay: `${index * 80}ms` }}
              className={`bg-background p-6 transition-[opacity,transform] duration-500 motion-reduce:transition-none ${
                inView ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
            >
              <div className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                {observation.value}
              </div>
              <div className="mt-2 text-sm text-muted-foreground">{observation.label}</div>
              <div className="mt-1 font-mono text-[11px] leading-5 text-muted-foreground">
                {observation.detail}
              </div>
            </div>
          ))}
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
