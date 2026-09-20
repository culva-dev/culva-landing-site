import { useState } from "react";
import {
  Archive,
  ChevronRight,
  RefreshCw,
} from "lucide-react";
import { LogoLockup } from "@/components/Logo";
import { AccountPreviewPanel } from "@/components/landing/AccountPreviewPanels";
import { AuditPreviewPanel } from "@/components/landing/AuditPreviewPanel";
import { OperationalPreviewPanel } from "@/components/landing/OperationalPreviewPanels";
import { Reveal } from "@/components/landing/Reveal";
import { StoredMemoriesPreviewPanel } from "@/components/landing/StoredMemoriesPreviewPanel";
import { NAV_GROUPS, type ViewId } from "@/components/landing/workspace-preview-data";

export function WorkspacePreview() {
  const [view, setView] = useState<ViewId>("overview");
  const activeItem = NAV_GROUPS.flatMap((group) => group.items).find((item) => item.id === view)!;
  const ActiveIcon = activeItem.icon;

  return (
    <section className="selection-on-dark overflow-hidden border-y border-[var(--band-hairline)] bg-[#070707] text-[var(--paper)]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <Reveal>
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#858585]">
                Product workspace
              </p>
              <h2 className="mt-2.5 max-w-3xl text-3xl font-semibold tracking-[-0.035em] md:text-4xl">
                The memory layer, without the black box
              </h2>
            </div>
            <p className="max-w-sm text-[13px] leading-5 text-[#9b9b9b] md:text-right">
              A fixed, interactive view of the real SPM control plane. No production account data is
              loaded into this preview.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="overflow-hidden rounded-lg border border-[#d8d8d8] bg-white shadow-[0_24px_64px_rgba(0,0,0,0.24)]">
            <div className="flex h-9 items-center justify-between border-b border-[#d7dfe7] bg-[#eef3f7] px-3.5">
              <div className="flex items-center gap-2" aria-hidden>
                <span className="h-2 w-2 rounded-full bg-[#a0a0a0]" />
                <span className="h-2 w-2 rounded-full bg-[#a0a0a0]" />
                <span className="h-2 w-2 rounded-full bg-[#a0a0a0]" />
              </div>
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#707070] sm:text-[10px]">
                Static product preview · SPM-Polaris
              </span>
            </div>

            <div className="flex min-h-[540px] bg-white text-[#111] lg:min-h-[580px]">
              <aside className="hidden w-52 shrink-0 flex-col border-r border-[var(--hairline)] bg-white md:flex">
                <div className="border-b border-[var(--hairline)] px-4 py-4">
                  <LogoLockup className="h-12" />
                  <p className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-[#777]">
                    Evidence-grounded recall
                  </p>
                </div>
                <nav className="flex-1 space-y-3.5 overflow-hidden px-2.5 py-3" aria-label="Workspace preview">
                  {NAV_GROUPS.map((group) => (
                    <div key={group.label}>
                      <p className="mb-1 px-2 font-mono text-[7px] uppercase tracking-[0.18em] text-[#929292]">
                        {group.label}
                      </p>
                      <div className="space-y-0.5">
                        {group.items.map((item) => {
                          const Icon = item.icon;
                          const active = item.id === view;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setView(item.id)}
                              className={`flex w-full items-center gap-2 rounded-md px-2 py-1 text-left text-[10px] transition-colors duration-150 ${
                                active
                                  ? "bg-[#151515] font-medium text-white"
                                  : "text-[#606060] hover:shadow-[inset_2px_0_0_#111] hover:text-[#111]"
                              }`}
                            >
                              <Icon className="h-3 w-3" strokeWidth={1.7} />
                              <span>{item.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </nav>
                <div className="border-t border-[var(--hairline)] p-3">
                  <div className="flex items-center justify-between font-mono text-[8px] text-[#646464]">
                    <span>Free</span>
                    <span>0 / 1,000</span>
                  </div>
                  <div className="mt-2 h-1 overflow-hidden rounded-full border border-[var(--hairline)] bg-white">
                    <span className="block h-full min-w-px bg-[var(--band-raised)]" style={{ width: "0%" }} />
                  </div>
                  <p className="mt-1.5 text-[8px] text-[#888888]">1,000 memories left</p>
                </div>
              </aside>

              <div className="min-w-0 flex-1">
                <header className="flex h-12 items-center justify-between border-b border-[var(--hairline)] bg-white px-4 sm:px-5">
                  <div className="flex min-w-0 items-center gap-2">
                    <ActiveIcon className="h-3.5 w-3.5 text-[#6f6f6f]" strokeWidth={1.7} />
                    <span className="truncate text-[11px] font-medium">{activeItem.label}</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d8d8d8] bg-white px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-[#656565]">
                    <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-[var(--band-raised)]" />
                    Control plane online
                  </span>
                </header>

                <div className="border-b border-[var(--hairline)] bg-white px-3 py-2 md:hidden">
                  <div className="flex gap-1 overflow-x-auto">
                    {NAV_GROUPS.slice(0, 3)
                      .flatMap((group) => group.items)
                      .map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setView(item.id)}
                          className={`shrink-0 rounded-md px-2.5 py-1.5 text-[10px] ${
                            item.id === view ? "bg-[#151515] text-white" : "text-[#6d6d6d]"
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                  </div>
                </div>

                <main className="h-[480px] overflow-y-auto p-4 sm:p-5 lg:h-[532px] lg:p-6">
                  <div key={view} className="animate-route-fade-in">
                    {view === "overview" ? (
                      <OverviewPanel />
                    ) : view === "audit" ? (
                      <AuditPreviewPanel />
                    ) : view === "memories" ? (
                      <StoredMemoriesPreviewPanel />
                    ) : view === "billing" || view === "profile" || view === "settings" ? (
                      <AccountPreviewPanel view={view} />
                    ) : view === "recall" || view === "keys" || view === "usage" || view === "channels" ? (
                      <OperationalPreviewPanel view={view} />
                    ) : (
                      null
                    )}
                  </div>
                </main>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function OverviewPanel() {
  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#7f7f7f]">Control plane</p>
          <h3 className="mt-1.5 text-2xl font-semibold tracking-[-0.035em]">Workspace overview</h3>
          <p className="mt-1.5 max-w-2xl text-[11px] leading-4 text-[#696969]">
            Configure one provider, issue one SPM key, and send standard provider requests. Memory,
            context construction, compression, and receipts stay behind the endpoint.
          </p>
        </div>
        <button type="button" className="inline-flex w-fit items-center gap-2 rounded-md border border-[var(--hairline)] bg-white px-2.5 py-1.5 text-[9px] font-medium text-[#4d4d4d]">
          <RefreshCw className="h-3 w-3" /> Refresh overview
        </button>
      </div>

      <div className="mt-5 overflow-hidden rounded-lg border border-[#d8d8d8] bg-white">
        <div className="grid lg:grid-cols-[1.2fr_1fr]">
          <div className="border-b border-[var(--hairline)] p-4 lg:border-b-0 lg:border-r">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#777777]">Provider proxy readiness</p>
                <h4 className="mt-1.5 text-base font-semibold">The request path is ready</h4>
              </div>
              <span className="rounded-full border border-[#d8d8d8] bg-white px-2.5 py-1 font-mono text-[9px] font-semibold text-[#242424]">READY</span>
            </div>
            <div className="mt-4 flex items-center gap-1.5">
              {[
                ["Provider", "Connected"],
                ["SPM key", "Active"],
                ["Endpoint", "Ready"],
              ].map(([label, state], index) => (
                <div key={label} className="contents">
                  {index > 0 && <ChevronRight className="h-3 w-3 shrink-0 text-[#aaa]" />}
                  <div className="min-w-0 flex-1 rounded-md border border-[var(--hairline)] bg-white px-2.5 py-2">
                    <p className="truncate text-[9px] text-[#777777]">{label}</p>
                    <p className="mt-1 truncate text-[10px] font-semibold">{state}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="p-4">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#777777]">Memory ingest quota</p>
            <p className="mt-1 text-[8px] leading-3.5 text-[#8b8b8b]">
              These counters move when SPM stores memory. Proxy requests are counted in token savings
              and request receipts.
            </p>
            <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3">
              {[
                ["Ingest requests", "0 / 10"],
                ["Ingest bytes", "0 B / 976.6 KiB"],
                ["Running jobs", "0 / 4"],
                ["Queue depth", "0 / 100"],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-[9px] text-[#777777]">{label}</p>
                  <p className="mt-1 font-mono text-[10px] font-medium text-[#303030]">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-lg border border-[#d8d8d8] bg-white p-4">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#777777]">Setup path</p>
          <div className="mt-3 space-y-0.5">
            {[
              ["Connect a provider", "Your secret stays in the control-plane vault and is never written to memory.", true],
              ["Create an SPM key", "Use the scoped key with api.spmos.ai instead of exposing provider credentials.", true],
              ["Send your first request", "OpenAI-compatible, Anthropic-compatible, and MCP entry points share the same memory.", false],
            ].map(([title, note, complete], index) => (
              <div key={String(title)} className="flex gap-2.5 rounded-md px-2 py-2 hover:shadow-[inset_2px_0_0_#111]">
                <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full font-mono text-[8px] ${complete ? "bg-[#171717] text-white" : "border border-[#cfcfcf] text-[#777]"}`}>
                  {complete ? "✓" : index + 1}
                </span>
                <div>
                  <p className="text-[11px] font-medium">{String(title)}</p>
                  <p className="mt-0.5 text-[9px] text-[#818181]">{String(note)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-[#d8d8d8] bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#777777]">Token savings</p>
            <span className="font-mono text-[9px] text-[#8b8b8b]">Share savings</span>
          </div>
          <p className="mt-1 text-[8px] leading-3.5 text-[#8b8b8b]">
            Original and forwarded input are gateway-side estimates recorded before provider delivery.
          </p>
          <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
            {[
              ["Requests", "0"],
              ["Original input", "0 tok"],
              ["Forwarded input", "0 tok"],
              ["Net input change", "unchanged"],
              ["Estimated input savings", "US$0.00"],
              ["Memory injected", "0 tok"],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-[9px] text-[#777777]">{label}</p>
                <p className="mt-1 font-mono text-[10px] font-medium text-[#303030]">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 rounded-lg border border-[#d8d8d8] bg-white p-4">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#777777]">Recent request receipts</p>
          <span className="text-[9px] text-[#8b8b8b]">0 records</span>
        </div>
        <div className="mt-3 flex items-center gap-3 rounded-md border border-[var(--hairline)] bg-white px-3 py-3">
          <Archive className="h-4 w-4 shrink-0 text-[#969696]" strokeWidth={1.5} />
          <p className="text-[10px] leading-4 text-[#747474]">Your first gateway request will appear here with its context and delivery accounting.</p>
        </div>
      </div>
    </div>
  );
}
