import { useMemo, useState } from "react";
import { AlertTriangle, Check, ChevronRight, FileCheck2, ShieldX, Trash2 } from "lucide-react";

type AuditTab = "evidence" | "events" | "purge";
type Decision = "PASS" | "REFUSE";

type EvidenceRow = {
  id: string;
  shortId: string;
  source: string;
  decision: Decision;
  reason: string;
  score: string;
  receipt: string;
};

const EVIDENCE_ROWS: EvidenceRow[] = [
  { id: "cand_demo_7c42a918", shortId: "7c42…a918", source: "support-kb", decision: "PASS", reason: "PASSED", score: "0.94", receipt: "rcpt_demo_01" },
  { id: "cand_demo_21fd880c", shortId: "21fd…880c", source: "runbook-v3", decision: "PASS", reason: "PASSED", score: "0.91", receipt: "rcpt_demo_02" },
  { id: "cand_demo_92ba16de", shortId: "92ba…16de", source: "policy-docs", decision: "REFUSE", reason: "LOW_SUPPORT", score: "0.38", receipt: "rcpt_demo_03" },
  { id: "cand_demo_3b08e745", shortId: "3b08…e745", source: "support-kb", decision: "PASS", reason: "PASSED", score: "0.89", receipt: "rcpt_demo_04" },
  { id: "cand_demo_a11306f2", shortId: "a113…06f2", source: "archive-2025", decision: "REFUSE", reason: "STALE_EVIDENCE", score: "0.67", receipt: "rcpt_demo_05" },
  { id: "cand_demo_5dd81bc4", shortId: "5dd8…1bc4", source: "runbook-v3", decision: "PASS", reason: "PASSED", score: "0.86", receipt: "rcpt_demo_06" },
];

const AUDIT_EVENTS = [
  { created: "12:44:08", type: "recall", object: "req_demo_42", decision: "ok", reason: "—" },
  { created: "12:44:08", type: "evidence", object: "cand_7c42", decision: "pass", reason: "PASSED" },
  { created: "12:44:09", type: "evidence", object: "cand_92ba", decision: "refuse", reason: "LOW_SUPPORT" },
  { created: "12:46:31", type: "recall", object: "req_demo_43", decision: "error", reason: "UPSTREAM_TIMEOUT" },
  { created: "12:49:17", type: "purge", object: "source_demo", decision: "signed", reason: "RECEIPT_STORED" },
];

const TABS: { id: AuditTab; label: string }[] = [
  { id: "evidence", label: "Evidence" },
  { id: "events", label: "Audit events" },
  { id: "purge", label: "Purge" },
];

export function AuditPreviewPanel() {
  const [tab, setTab] = useState<AuditTab>("evidence");
  const [selectedId, setSelectedId] = useState(EVIDENCE_ROWS[0].id);
  const [eventFilter, setEventFilter] = useState("all");
  const [source, setSource] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [notice, setNotice] = useState("");

  const selected = EVIDENCE_ROWS.find((row) => row.id === selectedId) ?? EVIDENCE_ROWS[0];
  const filteredEvents = useMemo(
    () => AUDIT_EVENTS.filter((event) => eventFilter === "all" || event.type === eventFilter),
    [eventFilter],
  );

  function simulatePurge(scope: string) {
    setNotice(`${scope} purge simulated. No account or production data was changed.`);
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#7f7f7f]">Evidence &amp; audit</p>
          <h3 className="mt-1.5 text-2xl font-semibold tracking-[-0.035em]">Decisions with a receipt</h3>
          <p className="mt-1.5 max-w-2xl text-[11px] leading-4 text-[#696969]">
            Inspect admitted evidence, refusal reasons, lifecycle events, and tenant-scoped purge controls.
          </p>
        </div>
        <span className="w-fit rounded-full border border-[var(--hairline)] bg-white px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-[#747474]">
          Demo snapshot · synthetic IDs
        </span>
      </div>

      <div className="mt-4 flex w-fit rounded-md border border-[#d8d8d8] bg-white p-0.5" role="tablist" aria-label="Audit preview views">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => {
              setTab(item.id);
              setNotice("");
            }}
            className={`rounded-[5px] px-3 py-1.5 text-[10px] font-medium transition-colors duration-150 ${
              tab === item.id ? "bg-[#161616] text-white" : "text-[#6f6f6f] hover:text-[#222]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div key={tab} className="mt-3 animate-route-fade-in">
        {tab === "evidence" && <EvidenceView selected={selected} onSelect={setSelectedId} />}
        {tab === "events" && (
          <EventsView filter={eventFilter} onFilter={setEventFilter} rows={filteredEvents} />
        )}
        {tab === "purge" && (
          <PurgeView
            source={source}
            confirmation={confirmation}
            notice={notice}
            onSource={setSource}
            onConfirmation={setConfirmation}
            onSimulate={simulatePurge}
          />
        )}
      </div>
    </div>
  );
}

function EvidenceView({ selected, onSelect }: { selected: EvidenceRow; onSelect: (id: string) => void }) {
  return (
    <>
      <div className="grid grid-cols-2 overflow-hidden rounded-lg border border-[#d8d8d8] bg-white sm:grid-cols-4">
        {[
          ["Window", "30d"],
          ["Candidates", "200"],
          ["Pass rate", "98%"],
          ["Decisions", "196 / 4"],
        ].map(([label, value], index) => (
          <div key={label} className={`px-3 py-2.5 ${index > 0 ? "border-l border-[#e2e2e2]" : ""}`}>
            <p className="font-mono text-[7px] uppercase tracking-[0.16em] text-[#8b8b8b]">{label}</p>
            <p className="mt-1 font-mono text-[11px] font-semibold text-[#292929]">{value}</p>
          </div>
        ))}
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-[minmax(0,1.5fr)_minmax(220px,0.7fr)]">
        <div className="overflow-hidden rounded-lg border border-[#d8d8d8] bg-white">
          <div className="grid grid-cols-[0.9fr_1fr_0.6fr_0.9fr] border-b border-[#e1e1e1] bg-white px-3 py-2 font-mono text-[7px] uppercase tracking-[0.12em] text-[#777777]">
            <span>Candidate</span><span>Source</span><span>Decision</span><span>Reason</span>
          </div>
          {EVIDENCE_ROWS.map((row) => (
            <button
              key={row.id}
              type="button"
              onClick={() => onSelect(row.id)}
              className={`grid w-full grid-cols-[0.9fr_1fr_0.6fr_0.9fr] items-center border-b border-[var(--hairline)] px-3 py-2 text-left text-[9px] last:border-b-0 ${
                selected.id === row.id
                  ? "bg-white shadow-[inset_2px_0_0_#111]"
                  : "bg-white hover:shadow-[inset_2px_0_0_#111]"
              }`}
            >
              <span className="font-mono" title={row.id}>{row.shortId}</span>
              <span className="truncate pr-2 text-[#686868]">{row.source}</span>
              <DecisionBadge decision={row.decision} />
              <span className="truncate font-mono text-[8px] text-[#626262]">{row.reason}</span>
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-[#d8d8d8] bg-white p-3.5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[7px] uppercase tracking-[0.15em] text-[#858585]">Decision detail</p>
              <p className="mt-1.5 font-mono text-[10px] font-semibold">{selected.shortId}</p>
            </div>
            <DecisionBadge decision={selected.decision} />
          </div>
          <div className="mt-3 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
            {[
              ["Tenant scope", "verified"],
              ["Provenance", "verified"],
              ["Evidence score", selected.score],
              ["Gate reason", selected.reason],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between gap-3 py-2 text-[9px]">
                <span className="text-[#7b7b7b]">{label}</span>
                <span className="font-mono text-[#303030]">{value}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 rounded-md border border-[var(--hairline)] bg-white px-2.5 py-2">
            <FileCheck2 className="h-3.5 w-3.5 text-[#737373]" strokeWidth={1.5} />
            <span className="min-w-0 truncate font-mono text-[8px] text-[#555555]">{selected.receipt}</span>
            <ChevronRight className="ml-auto h-3 w-3 text-[#999999]" />
          </div>
        </div>
      </div>
    </>
  );
}

function EventsView({ filter, onFilter, rows }: { filter: string; onFilter: (value: string) => void; rows: typeof AUDIT_EVENTS }) {
  return (
    <div className="overflow-hidden rounded-lg border border-[#d8d8d8] bg-white">
      <div className="flex items-center justify-between border-b border-[#e1e1e1] px-3 py-2.5">
        <div>
          <p className="text-[10px] font-semibold">Audit events</p>
          <p className="mt-0.5 text-[8px] text-[#858585]">Fixed demo ledger · newest first</p>
        </div>
        <label className="flex items-center gap-2 text-[8px] text-[#777777]">
          Event type
          <select value={filter} onChange={(event) => onFilter(event.target.value)} className="rounded-md border border-[var(--hairline)] bg-white px-2 py-1 text-[9px] text-[#333333]">
            <option value="all">All events</option><option value="recall">Recall</option><option value="evidence">Evidence</option><option value="purge">Purge</option>
          </select>
        </label>
      </div>
      <div className="overflow-x-auto">
        <div className="min-w-[620px]">
          <div className="grid grid-cols-[0.7fr_0.7fr_1fr_0.6fr_1fr] border-b border-[#e1e1e1] bg-white px-3 py-2 font-mono text-[7px] uppercase tracking-[0.12em] text-[#777777]">
            <span>Created</span><span>Event</span><span>Object</span><span>Decision</span><span>Reason</span>
          </div>
          {rows.map((row) => (
            <div key={`${row.created}-${row.object}`} className="grid grid-cols-[0.7fr_0.7fr_1fr_0.6fr_1fr] border-b border-[var(--hairline)] px-3 py-2.5 text-[9px] last:border-b-0">
              <span className="font-mono text-[#656565]">{row.created}</span><span>{row.type}</span><span className="font-mono">{row.object}</span>
              <span className={row.decision === "error" ? "font-semibold text-[#111] underline decoration-[#777] underline-offset-2" : "font-medium text-[#303030]"}>{row.decision}</span>
              <span className="font-mono text-[8px] text-[#686868]">{row.reason}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

type PurgeViewProps = {
  source: string;
  confirmation: string;
  notice: string;
  onSource: (value: string) => void;
  onConfirmation: (value: string) => void;
  onSimulate: (scope: string) => void;
};

function PurgeView({ source, confirmation, notice, onSource, onConfirmation, onSimulate }: PurgeViewProps) {
  return (
    <div className="grid gap-3 lg:grid-cols-2">
      <div className="rounded-lg border border-[#d8d8d8] bg-white p-4">
        <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#777777]">Targeted purge</p>
        <h4 className="mt-2 text-sm font-semibold">Remove one source</h4>
        <p className="mt-1 text-[9px] leading-4 text-[#747474]">Select a synthetic source and simulate the signed purge flow.</p>
        <label className="mt-4 block text-[9px] font-medium">Data source</label>
        <select value={source} onChange={(event) => onSource(event.target.value)} className="mt-1.5 w-full rounded-md border border-[var(--hairline)] bg-white px-2.5 py-2 text-[10px]">
          <option value="">Select a source</option><option value="support-kb">support-kb</option><option value="runbook-v3">runbook-v3</option><option value="policy-docs">policy-docs</option>
        </select>
        <button type="button" disabled={!source} onClick={() => onSimulate(source)} className="mt-3 inline-flex items-center gap-2 rounded-md bg-[#171717] px-3 py-2 text-[9px] font-medium text-white disabled:cursor-not-allowed disabled:opacity-35">
          <Trash2 className="h-3 w-3" /> Simulate source purge
        </button>
      </div>

      <div className="rounded-lg border border-[#bdbdbd] bg-white p-4">
        <div className="flex items-center gap-2 text-[#242424]"><AlertTriangle className="h-4 w-4" /><p className="font-mono text-[8px] uppercase tracking-[0.16em]">Entire tenant</p></div>
        <h4 className="mt-2 text-sm font-semibold">Danger stays explicit</h4>
        <p className="mt-1 text-[9px] leading-4 text-[#696969]">Type <span className="font-mono font-semibold">DEMO-TENANT</span> to enable the simulation.</p>
        <input value={confirmation} onChange={(event) => onConfirmation(event.target.value)} placeholder="Type DEMO-TENANT" className="mt-4 w-full rounded-md border border-[#cfcfcf] bg-white px-2.5 py-2 text-[10px] outline-none focus:border-[#151515]" />
        <button type="button" disabled={confirmation !== "DEMO-TENANT"} onClick={() => onSimulate("Entire tenant")} className="mt-3 inline-flex items-center gap-2 rounded-md bg-[#151515] px-3 py-2 text-[9px] font-medium text-white disabled:cursor-not-allowed disabled:opacity-35">
          <ShieldX className="h-3 w-3" /> Simulate tenant purge
        </button>
      </div>

      <div className="lg:col-span-2" aria-live="polite">
        {notice && <p className="flex items-center gap-2 rounded-md border border-[#d8d8d8] bg-white px-3 py-2 text-[9px] text-[#303030]"><Check className="h-3.5 w-3.5" />{notice}</p>}
        {!notice && <p className="text-[8px] text-[#8b8b8b]">Simulation only. This public preview has no production connection.</p>}
      </div>
    </div>
  );
}

function DecisionBadge({ decision }: { decision: Decision }) {
  return (
    <span className={`inline-flex w-fit items-center gap-1 rounded-full border bg-white px-1.5 py-0.5 font-mono text-[7px] font-semibold ${decision === "PASS" ? "border-[#d8d8d8] text-[#303030]" : "border-[#9b9b9b] text-[#111]"}`}>
      <span className="h-1 w-1 rounded-full bg-current" />{decision}
    </span>
  );
}
