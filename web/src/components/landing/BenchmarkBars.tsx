import { useEffect, useRef, useState } from "react";
import { PRODUCT_NAME, PRODUCT_RELEASE } from "@/lib/product";

/**
 * Scorecard bars. Data source: docs/audits/polaris-valuation-2026-08-14.md
 * (cxd cross-audited). Every row states its evidence class; comparative
 * numbers are academic reproductions, not vendor self-reports.
 */
const ROWS = [
  {
    metric: "LoCoMo · full 10 conversations (1,489 q)",
    value: 69.2,
    display: "67.9–69.2%",
    maxScale: 100,
    note: "First-party band; recall re-verified 2026-08-16 at production stack",
  },
  {
    metric: "LongMemEval v2-Small (451 q)",
    value: 48.1,
    display: "48.1%",
    maxScale: 100,
    note: "Harness-era anchor, not reproducible; re-anchor in flight",
  },
  {
    metric: "LME v2-Small payload gold recall",
    value: 99.7,
    display: "99.7%",
    maxScale: 100,
    note: "Harness-era figure; 72.8–77.8% re-measured at production stack",
  },
  {
    metric: "Terminal-Bench v2 context reduction",
    value: 99.507,
    display: "99.507%",
    maxScale: 100,
    note: "160,509 → 791 tokens per query",
  },
  {
    metric: "Agentic SWE-Atlas 10-checkpoint probe",
    value: 100,
    display: "9/9",
    maxScale: 100,
    note: "Gateway arm · N ≤ 9, indicative only",
  },
  {
    metric: "Reader-token savings vs full-context",
    value: 84,
    display: "8.4×",
    maxScale: 100,
    note: "20.2k reader tokens per query (LoCoMo arm)",
  },
] as const;

export function BenchmarkBars() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "-50px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="bench" className="border-y border-border bg-surface/30">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">Scorecard</p>
        <h2 className="mb-4 text-3xl font-semibold tracking-tight md:text-4xl lg:whitespace-nowrap">
          Numbers we can defend, footnotes included.
        </h2>
        <p className="mb-12 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Current release: {PRODUCT_RELEASE}. Figures below retain their original evidence dates and
          reproducibility status; current-build remeasurements are identified explicitly. We show
          the band, not the best run — and annotate small-N probes instead of rounding them into
          claims.
        </p>
        <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
          {ROWS.map((row) => {
            const pct = (row.value / row.maxScale) * 100;
            return (
              <div key={row.metric} className="bg-background p-6">
                <div className="mb-5 font-mono text-xs text-muted-foreground">{row.metric}</div>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="text-foreground">{PRODUCT_NAME}</span>
                  <span className="font-mono tabular-nums text-muted-foreground">
                    {row.display}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-surface-raised">
                  <div
                    style={{
                      background: "var(--primary)",
                      width: inView ? `${pct}%` : 0,
                    }}
                    className="h-full transition-[width] duration-1000 ease-out motion-reduce:transition-none"
                  />
                </div>
                <div className="mt-3 font-mono text-[11px] text-muted-foreground/70">
                  {row.note}
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-6 font-mono text-xs text-[var(--tertiary-foreground)]">
          Method-level context: on LoCoMo, academic reproductions place Mem0 at 63–66.9 and Zep at
          63.8–71.2 depending on protocol; vendor pages self-report higher. {PRODUCT_NAME} publishes
          its harness so the comparison stays falsifiable.
        </p>
      </div>
    </section>
  );
}
