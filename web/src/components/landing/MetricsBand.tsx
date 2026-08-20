import { useEffect, useRef, useState } from "react";
import { PRODUCT_RELEASE } from "@/lib/product";

/**
 * First-party headline metrics. Values track the 2026-08-14 scorecard
 * (docs/audits/polaris-valuation-2026-08-14.md) — keep the footnote honest
 * when updating numbers.
 */
const METRICS = [
  {
    value: 99.507,
    decimals: 3,
    suffix: "%",
    label: "Context reduction · Terminal-Bench v2",
    detail: "160,509 → 791 tokens per query",
  },
  {
    value: 99.7,
    decimals: 1,
    suffix: "%",
    label: "Payload gold recall · LME v2-Small",
    detail: "n = 630 harness-era figure; 72.8–77.8% re-measured at production stack",
  },
  {
    value: 8.4,
    decimals: 1,
    suffix: "×",
    label: "Reader-token savings vs full-context",
    detail: "20.2k reader tokens per query",
  },
  {
    value: 69.2,
    decimals: 1,
    suffix: "%",
    label: "LoCoMo accuracy band 67.9–69.2",
    detail: "full 10 conversations, 1,489 questions; recall re-verified at current build",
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

function Counter({ to, decimals, suffix }: { to: number; decimals: number; suffix: string }) {
  const [ref, inView] = useOnceInView<HTMLSpanElement>("-50px");
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1400;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(to * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <span ref={ref} className="font-mono tabular-nums">
      {v.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export function MetricsBand() {
  const [gridRef, inView] = useOnceInView<HTMLDivElement>();
  return (
    <section className="border-y border-border bg-surface/30">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          <p>Measured, not marketed</p>
          <p>Current release · {PRODUCT_RELEASE}</p>
        </div>
        <div
          ref={gridRef}
          className="grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-border md:grid-cols-4"
        >
          {METRICS.map((m, i) => (
            <div
              key={m.label}
              style={{ transitionDelay: `${i * 80}ms` }}
              className={`bg-background p-6 transition-[opacity,transform] duration-500 motion-reduce:transition-none ${
                inView ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
            >
              <div className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                <Counter to={m.value} decimals={m.decimals} suffix={m.suffix} />
              </div>
              <div className="mt-2 text-sm text-muted-foreground">{m.label}</div>
              <div className="mt-1 font-mono text-[11px] text-muted-foreground/70">{m.detail}</div>
            </div>
          ))}
        </div>
        <p className="mt-6 font-mono text-xs text-[var(--tertiary-foreground)]">
          First-party results from published evaluation manifests (2026-08-14 scorecard). Bands are
          reported instead of best runs; degraded-validity runs are excluded from anchors.
        </p>
      </div>
    </section>
  );
}
