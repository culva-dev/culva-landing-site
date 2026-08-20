import { useMemo, useState } from "react";
import { CheckCircle2, Clock3, Database, FileWarning, Search, ShieldCheck } from "lucide-react";

type MemoryTab = "sources" | "jobs" | "failed";

const SOURCES = [
  { name: "product-handbook-v3", type: "docs", hygiene: "governed", status: "active", ingested: "08-20 07:42", docs: 142 },
  { name: "mcp-workspace-policy", type: "mcp", hygiene: "governed", status: "active", ingested: "08-20 07:18", docs: 38 },
  { name: "support-runbook", type: "markdown", hygiene: "review", status: "active", ingested: "08-20 06:54", docs: 64 },
  { name: "release-evidence-ledger", type: "json", hygiene: "governed", status: "paused", ingested: "08-19 23:11", docs: 27 },
] as const;

const JOBS = [
  { id: "job_demo_81f2", source: "product-handbook-v3", extracted: 142, duration: "42s", status: "complete" },
  { id: "job_demo_07ac", source: "mcp-workspace-policy", extracted: 38, duration: "11s", status: "complete" },
  { id: "job_demo_4e91", source: "support-runbook", extracted: 64, duration: "18s", status: "complete" },
] as const;

const FAILURES = [
  { source: "legacy-notes-import", reason: "schema_mismatch", lastAttempt: "08-20 05:40", next: "manual review" },
  { source: "stale-mcp-session", reason: "source_unreachable", lastAttempt: "08-19 22:18", next: "retry queued" },
] as const;

export function StoredMemoriesPreviewPanel() {
  const [tab, setTab] = useState<MemoryTab>("sources");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [selected, setSelected] = useState(0);

  const sources = useMemo(
    () =>
      SOURCES.filter(
        (source) =>
          source.name.toLowerCase().includes(query.toLowerCase()) &&
          (status === "all" || source.status === status),
      ),
    [query, status],
  );
  const selectedSource = sources.find((source) => SOURCES[selected].name === source.name) ?? sources[0];

  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#7f7f7f]">Stored memories</p>
          <h3 className="mt-1.5 text-2xl font-semibold tracking-[-0.035em]">The authoritative record, not the index</h3>
          <p className="mt-1.5 max-w-2xl text-[11px] leading-4 text-[#696969]">
            Inspect source scope, extraction work, hygiene state, and the records admitted into memory.
          </p>
        </div>
        <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-[#d8d8d8] bg-white px-2.5 py-1 font-mono text-[8px] text-[#686868]">
          <Database className="h-3 w-3" strokeWidth={1.5} /> 19 MEMORIES
        </span>
      </div>

      <div className="mt-4 inline-flex rounded-md border border-[#d8d8d8] bg-white p-1" role="tablist" aria-label="Stored memory views">
        {[
          ["sources", "Sources", SOURCES.length],
          ["jobs", "Jobs", JOBS.length],
          ["failed", "Failed sources", FAILURES.length],
        ].map(([id, label, count]) => (
          <button
            key={String(id)}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id as MemoryTab)}
            className={`rounded px-3 py-1.5 text-[9px] font-medium transition-colors ${
              tab === id ? "bg-[#171717] text-white" : "text-[#666666] hover:text-[#171717]"
            }`}
          >
            {String(label)} <span className="ml-1 font-mono text-[7px] text-[#929292]">{String(count)}</span>
          </button>
        ))}
      </div>

      {tab === "sources" && (
        <section className="mt-3 overflow-hidden rounded-lg border border-[#d8d8d8] bg-white">
          <div className="grid gap-2 border-b border-[#e3e3e3] bg-white p-3 sm:grid-cols-[1fr_150px]">
            <label className="flex items-center gap-2 rounded-md border border-[#d8d8d8] bg-white px-2.5 py-2">
              <Search className="h-3 w-3 text-[#858585]" strokeWidth={1.6} />
              <span className="sr-only">Search sources</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search sources"
                className="min-w-0 flex-1 bg-transparent text-[9px] outline-none placeholder:text-[#9a9a9a]"
              />
            </label>
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="rounded-md border border-[#d8d8d8] bg-white px-2.5 py-2 text-[9px] outline-none"
              aria-label="Filter source status"
            >
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="paused">Paused</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[650px]">
              <div className="grid grid-cols-[1.5fr_.6fr_.8fr_.65fr_.8fr_.35fr] gap-3 border-b border-[#e5e5e5] px-3 py-2 font-mono text-[7px] uppercase tracking-[0.12em] text-[#7c7c7c]">
                <span>Source</span><span>Type</span><span>Hygiene</span><span>Status</span><span>Last ingested</span><span className="text-right">Docs</span>
              </div>
              {sources.map((source) => {
                const sourceIndex = SOURCES.findIndex((item) => item.name === source.name);
                return (
                  <button
                    key={source.name}
                    type="button"
                    onClick={() => setSelected(sourceIndex)}
                    className={`grid w-full grid-cols-[1.5fr_.6fr_.8fr_.65fr_.8fr_.35fr] items-center gap-3 border-b border-[#ededed] px-3 py-2.5 text-left last:border-b-0 ${
                      selected === sourceIndex
                        ? "bg-white shadow-[inset_2px_0_0_#111]"
                        : "bg-white hover:shadow-[inset_2px_0_0_#111]"
                    }`}
                  >
                    <span className="truncate text-[10px] font-medium">{source.name}</span>
                    <span className="font-mono text-[8px] text-[#707070]">{source.type}</span>
                    <span className={`inline-flex w-fit items-center gap-1 rounded-full border bg-white px-2 py-1 font-mono text-[7px] uppercase ${source.hygiene === "governed" ? "border-[#d8d8d8] text-[#242424]" : "border-[#c8c8c8] text-[#4f4f4f]"}`}>
                      <ShieldCheck className="h-2.5 w-2.5" /> {source.hygiene}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[8px]">
                      <span className={`h-1.5 w-1.5 rounded-full ${source.status === "active" ? "bg-[#181818]" : "bg-[#aaa]"}`} /> {source.status}
                    </span>
                    <span className="font-mono text-[8px] text-[#626262]">{source.ingested}</span>
                    <span className="text-right font-mono text-[9px] font-semibold">{source.docs}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {sources.length === 0 ? (
            <div className="px-4 py-8 text-center text-[9px] text-[#858585]">No fixed sources match this filter.</div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e3e3e3] bg-white px-3 py-2.5">
              <div className="flex items-center gap-2 text-[9px]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#303030]" strokeWidth={1.6} />
                <span className="font-medium">{selectedSource.name}</span>
                <span className="text-[#7b7b7b]">tenant scoped · provenance attached</span>
              </div>
              <span className="font-mono text-[8px] text-[#858585]">FIXED DEMO RECORD</span>
            </div>
          )}
        </section>
      )}

      {tab === "jobs" && (
        <section className="mt-3 overflow-hidden rounded-lg border border-[#d8d8d8] bg-white">
          <div className="overflow-x-auto">
            <div className="min-w-[620px]">
              <div className="grid grid-cols-[.8fr_1.2fr_.55fr_.45fr_.55fr] gap-3 border-b border-[#e5e5e5] bg-white px-3 py-2 font-mono text-[7px] uppercase tracking-[0.12em] text-[#7c7c7c]">
                <span>Job</span><span>Source</span><span>Records</span><span>Time</span><span>Status</span>
              </div>
              {JOBS.map((job) => (
                <div key={job.id} className="grid grid-cols-[.8fr_1.2fr_.55fr_.45fr_.55fr] items-center gap-3 border-b border-[#ececec] px-3 py-3 last:border-0">
                  <code className="text-[8px]">{job.id}</code>
                  <span className="truncate text-[9px] font-medium">{job.source}</span>
                  <span className="font-mono text-[9px]">{job.extracted}</span>
                  <span className="inline-flex items-center gap-1 font-mono text-[8px] text-[#6f6f6f]"><Clock3 className="h-2.5 w-2.5" />{job.duration}</span>
                  <span className="font-mono text-[8px] font-medium text-[#303030]">{job.status}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {tab === "failed" && (
        <section className="mt-3 overflow-hidden rounded-lg border border-[#d8d8d8] bg-white">
          {FAILURES.map((failure) => (
            <div key={failure.source} className="flex items-start gap-3 border-b border-[#ececec] p-3.5 last:border-0">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[#dedede] bg-white text-[#242424]">
                <FileWarning className="h-3.5 w-3.5" strokeWidth={1.6} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[10px] font-semibold">{failure.source}</p>
                  <span className="font-mono text-[8px] text-[#7b7b7b]">{failure.lastAttempt}</span>
                </div>
                <p className="mt-1 font-mono text-[8px] font-semibold text-[#242424]">{failure.reason}</p>
                <p className="mt-1 text-[8px] text-[#7d7d7d]">Next action: {failure.next}</p>
              </div>
            </div>
          ))}
        </section>
      )}

      <p className="mt-2.5 font-mono text-[8px] leading-4 text-[#818181]">
        Public preview records are synthetic. The structure mirrors the production workspace without loading tenant data.
      </p>
    </div>
  );
}
