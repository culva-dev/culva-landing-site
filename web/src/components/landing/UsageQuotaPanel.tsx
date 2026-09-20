import { Activity, ArrowRight, Database, Gauge, TimerReset } from "lucide-react";

const FLOW = [
  { label: "Original context", value: "66,265", unit: "tokens", width: "100%" },
  { label: "Forwarded", value: "365", unit: "tokens", width: "0.55%" },
  { label: "Recalled", value: "279", unit: "tokens", width: "0.42%" },
] as const;

const QUOTAS = [
  { label: "Ingest requests", value: "0 / 10", note: "active window", used: "0%" },
  { label: "Ingest bytes", value: "0 B / 976.6 KiB", note: "active window", used: "0%" },
  { label: "Stored memories", value: "0 / 1,000", note: "free plan", used: "0%" },
] as const;

export function UsageQuotaPanel() {
  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#7f7f7f]">Usage &amp; quota</p>
          <h3 className="mt-1.5 text-2xl font-semibold tracking-[-0.035em]">Request telemetry, at a glance</h3>
          <p className="mt-1.5 max-w-2xl text-[11px] leading-4 text-[#696969]">
            Recall, ingest, and refusal counts for the current quota window.
          </p>
        </div>
        <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-[#d8d8d8] bg-white px-2.5 py-1 font-mono text-[8px] font-medium text-[#242424]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--band-raised)]" /> BOUNDED OBSERVATION
        </span>
      </div>

      <section className="mt-4 overflow-hidden rounded-lg border border-[#d8d8d8] bg-white">
        <div className="grid lg:grid-cols-[0.82fr_1.18fr]">
          <div className="relative overflow-hidden border-b border-[#2c2c2c] bg-[#151515] p-4 text-[#f4f4f4] lg:border-b-0 lg:border-r">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#9b9b9b]">Context reduction</p>
              <Gauge className="h-3.5 w-3.5 text-[#777777]" strokeWidth={1.5} />
            </div>

            <div className="relative mx-auto mt-1 h-[116px] max-w-[220px]">
              <svg viewBox="0 0 152 92" className="h-full w-full" aria-hidden="true">
                <path
                  d="M 16 76 A 60 60 0 0 1 136 76"
                  fill="none"
                  stroke="#343434"
                  strokeWidth="7"
                  strokeLinecap="round"
                  pathLength="100"
                />
                <path
                  d="M 16 76 A 60 60 0 0 1 136 76"
                  fill="none"
                  stroke="#f0f0f0"
                  strokeWidth="7"
                  strokeLinecap="round"
                  pathLength="100"
                  strokeDasharray="99.45 100"
                />
                {[24, 50, 76, 102, 128].map((x) => (
                  <circle key={x} cx={x} cy={x === 76 ? 16 : x === 50 || x === 102 ? 23 : 43} r="1.2" fill="#777777" />
                ))}
              </svg>
              <div className="absolute inset-x-0 bottom-1 text-center">
                <p className="font-mono text-[22px] font-semibold leading-none tracking-[-0.05em]">66,265 → 365</p>
                <p className="mt-1 font-mono text-[7px] uppercase tracking-[0.16em] text-[#8f8f8f]">governed reduction · one bounded example</p>
              </div>
            </div>

            <div className="mt-1 flex items-center justify-between border-t border-[#333333] pt-3 font-mono text-[8px] text-[#aaaaaa]">
              <span>deterministic</span>
              <span>read-write / persisted</span>
            </div>
          </div>

          <div className="p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#777777]">Candidate handoff</p>
                <p className="mt-1 text-[10px] font-medium">What entered. What survived. What memory supplied.</p>
              </div>
              <span className="font-mono text-[8px] text-[var(--text-muted)]">FIXED SNAPSHOT</span>
            </div>

            <div className="mt-3 space-y-2.5">
              {FLOW.map((metric, index) => (
                <div key={metric.label}>
                  <div className="flex items-end justify-between gap-3">
                    <div className="flex items-center gap-1.5 text-[9px] text-[#737373]">
                      {index > 0 && <ArrowRight className="h-2.5 w-2.5" strokeWidth={1.5} />}
                      <span>{metric.label}</span>
                    </div>
                    <div className="font-mono text-[10px] font-semibold">
                      {metric.value} <span className="text-[7px] font-normal uppercase tracking-[0.1em] text-[#999999]">{metric.unit}</span>
                    </div>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full border border-[var(--hairline)] bg-white">
                    <span
                      className="block h-full min-w-[3px] rounded-full bg-[#171717]"
                      style={{ width: metric.width }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-3 border-t border-[var(--hairline)] pt-3">
              {[
                ["Settled requests", "—"],
                ["Recalls", "—"],
                ["Refusal rate", "—"],
              ].map(([label, value], index) => (
                <div key={label} className={index > 0 ? "border-l border-[var(--hairline)] pl-3" : ""}>
                  <p className="text-[8px] text-[#7d7d7d]">{label}</p>
                  <p className="mt-1 font-mono text-base font-semibold tracking-[-0.04em]">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-3 grid overflow-hidden rounded-lg border border-[#d8d8d8] bg-white sm:grid-cols-[0.72fr_repeat(3,1fr)]">
        <div className="flex items-center gap-2.5 border-b border-[#e4e4e4] bg-white p-3 sm:border-b-0 sm:border-r">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--band-raised)] text-white">
            <TimerReset className="h-3.5 w-3.5" strokeWidth={1.6} />
          </span>
          <div>
            <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-[#858585]">Quota cycle</p>
            <p className="mt-0.5 font-mono text-[11px] font-semibold">00h 01m</p>
          </div>
        </div>
        {QUOTAS.map((quota, index) => (
          <div key={quota.label} className={`p-3 ${index > 0 ? "border-t border-[#e4e4e4] sm:border-l sm:border-t-0" : ""}`}>
            <div className="flex items-center justify-between gap-2">
              <p className="text-[8px] text-[#777777]">{quota.label}</p>
              {index === 2 ? <Database className="h-3 w-3 text-[#8f8f8f]" /> : <Activity className="h-3 w-3 text-[#8f8f8f]" />}
            </div>
            <p className="mt-1 font-mono text-[10px] font-semibold">{quota.value}</p>
            <div className="mt-1.5 h-1 overflow-hidden rounded-full border border-[var(--hairline)] bg-white">
              <span className="block h-full min-w-px rounded-full bg-[var(--band-hairline)]" style={{ width: quota.used }} />
            </div>
            <p className="mt-1 font-mono text-[7px] text-[#999999]">{quota.note}</p>
          </div>
        ))}
      </section>

      <p className="mt-2.5 font-mono text-[8px] leading-4 text-[#818181]">
        Context-reduction values reproduce one bounded production observation; they are not a
        guarantee or SLO. Remaining quota and telemetry values are an illustrative interface
        preview, not live account data. Methodology and limitations: {" "}
        <a
          href="https://docs.spmos.ai/benchmarks"
          target="_blank"
          rel="noreferrer"
          className="underline decoration-[var(--hairline-strong)] underline-offset-2 hover:decoration-[#555555]"
        >
          benchmark evidence
        </a>
        .
      </p>
    </div>
  );
}
