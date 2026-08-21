import { useState } from "react";
import {
  BadgeCheck,
  Check,
  CreditCard,
  KeyRound,
  LockKeyhole,
  ReceiptText,
  ShieldCheck,
  UserRound,
} from "lucide-react";

type AccountView = "billing" | "profile" | "settings";

export function AccountPreviewPanel({ view }: { view: AccountView }) {
  if (view === "billing") return <BillingPanel />;
  if (view === "profile") return <ProfilePanel />;
  return <SettingsPanel />;
}

function PanelIntro({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <div>
      <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#7f7f7f]">{eyebrow}</p>
      <h3 className="mt-1.5 text-2xl font-semibold tracking-[-0.035em]">{title}</h3>
      <p className="mt-1.5 max-w-2xl text-[11px] leading-4 text-[#696969]">{body}</p>
    </div>
  );
}

function BillingPanel() {
  const [cycle, setCycle] = useState<"monthly" | "annual">("monthly");
  const total = cycle === "monthly" ? "$9.00" : "$99.00";

  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <PanelIntro
          eyebrow="Billing"
          title="Memory usage, separated from inference"
          body="Plan allowances cover the hosted memory layer. Provider inference remains on the provider bill."
        />
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#d8d8d8] bg-white px-2.5 py-1 font-mono text-[8px] font-medium text-[#242424]">
          <BadgeCheck className="h-3 w-3" strokeWidth={1.6} /> STARTER ACTIVE
        </span>
      </div>

      <section className="mt-4 overflow-hidden rounded-lg border border-[#d8d8d8] bg-white">
        <div className="grid lg:grid-cols-[1.15fr_.85fr]">
          <div className="border-b border-[#e2e2e2] p-4 lg:border-b-0 lg:border-r">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#7d7d7d]">Current plan</p>
                <p className="mt-1 text-lg font-semibold tracking-[-0.03em]">Starter</p>
                <p className="mt-1 text-[9px] text-[#777777]">
                  Hosted memory · Hosted Proxy · Local Proxy · MCP
                </p>
              </div>
              <div className="inline-flex rounded-md border border-[#dedede] bg-white p-1" aria-label="Billing cycle preview">
                {(["monthly", "annual"] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setCycle(option)}
                    className={`rounded px-2.5 py-1.5 text-[8px] font-medium capitalize transition-colors ${
                      cycle === option ? "bg-[#171717] text-white" : "text-[#747474]"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3 border-t border-[#ececec] pt-3 sm:grid-cols-3">
              {[
                ["Stored memories", "19 / 10,000"],
                ["Write allowance", "0 / 3,000"],
                ["Provider channels", "1 / 3"],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-[8px] text-[#7b7b7b]">{label}</p>
                  <p className="mt-1 font-mono text-[10px] font-semibold">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#171717] p-4 text-[#f1f1f1]">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#929292]">Plan total</p>
              <ReceiptText className="h-3.5 w-3.5 text-[#777777]" strokeWidth={1.5} />
            </div>
            <p className="mt-3 font-mono text-3xl font-semibold tracking-[-0.06em]">{total}</p>
            <p className="mt-1 text-[8px] text-[#999999]">{cycle === "monthly" ? "per month" : "per year"} · no automatic overage</p>
            <div className="mt-4 border-t border-[#353535] pt-3 text-[8px] leading-4 text-[#aaaaaa]">
              SPM inference charge <span className="float-right font-mono text-[#f1f1f1]">$0.00</span>
              <br />Provider inference <span className="float-right">billed directly</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-3 flex flex-col gap-3 rounded-lg border border-[#d8d8d8] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#dedede] bg-white">
            <CreditCard className="h-4 w-4 text-[#666666]" strokeWidth={1.5} />
          </span>
          <div>
            <p className="text-[10px] font-semibold">Payment details stay private.</p>
            <p className="mt-0.5 text-[8px] text-[#858585]">Credentials and invoice identifiers are omitted from this public preview.</p>
          </div>
        </div>
        <span className="font-mono text-[8px] text-[#858585]">FIXED PLAN PREVIEW</span>
      </section>
    </div>
  );
}

function ProfilePanel() {
  const [saved, setSaved] = useState(false);

  return (
    <div className="mx-auto max-w-4xl">
      <PanelIntro
        eyebrow="Profile"
        title="Identity for the control plane"
        body="Account identity and organization membership stay outside the request path and memory store."
      />

      <section className="mt-4 overflow-hidden rounded-lg border border-[#d8d8d8] bg-white">
        <div className="grid lg:grid-cols-[.72fr_1.28fr]">
          <div className="border-b border-[#e2e2e2] bg-white p-4 lg:border-b-0 lg:border-r">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-[#181818] text-white">
              <UserRound className="h-5 w-5" strokeWidth={1.5} />
            </span>
            <p className="mt-3 text-sm font-semibold">Preview operator</p>
            <p className="mt-1 font-mono text-[8px] text-[#797979]">OWNER · PUBLIC WORKSPACE</p>
            <div className="mt-4 space-y-2 border-t border-[#dedede] pt-3 text-[8px] text-[#747474]">
              <p className="flex justify-between gap-3"><span>Authentication</span><span className="font-medium text-[#242424]">OAuth + password</span></p>
              <p className="flex justify-between gap-3"><span>Workspace role</span><span className="font-medium text-[#242424]">Owner</span></p>
              <p className="flex justify-between gap-3"><span>Tenant access</span><span className="font-medium text-[#242424]">Scoped</span></p>
            </div>
          </div>

          <form
            className="p-4"
            onSubmit={(event) => {
              event.preventDefault();
              setSaved(true);
            }}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <PreviewField label="Display name" value="Preview operator" />
              <PreviewField label="Workspace" value="SPM public preview" />
              <PreviewField label="Email" value="preview@spmos.ai" />
              <PreviewField label="Timezone" value="UTC" />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#ececec] pt-3">
              <p className="text-[8px] leading-4 text-[#858585]">Sample identity only. No account data is loaded.</p>
              <button type="submit" className="inline-flex items-center gap-1.5 rounded-md bg-[#171717] px-3 py-2 text-[9px] font-medium text-white">
                {saved && <Check className="h-3 w-3" />} {saved ? "Saved locally" : "Save preview"}
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

function PreviewField({ label, value }: { label: string; value: string }) {
  return (
    <label>
      <span className="text-[8px] font-medium text-[#676767]">{label}</span>
      <input defaultValue={value} className="mt-1.5 w-full rounded-md border border-[#d8d8d8] bg-white px-2.5 py-2 text-[9px] outline-none focus:border-[#777777]" />
    </label>
  );
}

function SettingsPanel() {
  const [policies, setPolicies] = useState({ evidence: true, receipts: true, async: true });

  return (
    <div className="mx-auto max-w-4xl">
      <PanelIntro
        eyebrow="Settings"
        title="Workspace policy, visible by default"
        body="Memory admission, receipts, and ingest behavior remain explicit and tenant-scoped."
      />

      <section className="mt-4 overflow-hidden rounded-lg border border-[#d8d8d8] bg-white">
        <div className="flex items-center justify-between gap-4 border-b border-[#e5e5e5] bg-white px-4 py-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#5f5f5f]" strokeWidth={1.5} />
            <div>
              <p className="text-[10px] font-semibold">Memory policy</p>
              <p className="mt-0.5 text-[8px] text-[#858585]">Local controls for this fixed preview.</p>
            </div>
          </div>
          <span className="font-mono text-[8px] font-medium text-[#303030]">3 CONTROLS ACTIVE</span>
        </div>

        {[
          ["evidence", "Evidence gate fails closed", "Return UNKNOWN when no supporting memory survives admission.", LockKeyhole],
          ["receipts", "Attach signed receipts", "Keep request accounting and lifecycle actions independently verifiable.", ReceiptText],
          ["async", "Asynchronous memory ingest", "Keep extraction work out of the live response path.", KeyRound],
        ].map(([key, title, body, Icon]) => {
          const policyKey = key as keyof typeof policies;
          return (
            <div key={String(key)} className="flex items-center gap-3 border-b border-[#ececec] px-4 py-3 last:border-b-0">
              <Icon className="h-4 w-4 shrink-0 text-[#777777]" strokeWidth={1.45} />
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-medium">{String(title)}</p>
                <p className="mt-0.5 text-[8px] leading-3.5 text-[#7d7d7d]">{String(body)}</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={policies[policyKey]}
                onClick={() => setPolicies((current) => ({ ...current, [policyKey]: !current[policyKey] }))}
                className={`relative h-5 w-9 shrink-0 rounded-full border bg-white transition-colors ${policies[policyKey] ? "border-[#5f5f5f]" : "border-[#cecece]"}`}
                aria-label={String(title)}
              >
                <span
                  className={`absolute left-0.5 top-0.5 h-4 w-4 rounded-full transition-transform duration-150 ${
                    policies[policyKey]
                      ? "translate-x-4 bg-[#191919]"
                      : "translate-x-0 bg-[#b8b8b8]"
                  }`}
                />
              </button>
            </div>
          );
        })}
      </section>

      <section className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="rounded-lg border border-[#d8d8d8] bg-white p-3.5">
          <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#777777]">Default retention</span>
          <select className="mt-2 w-full rounded-md border border-[#d8d8d8] bg-white px-2.5 py-2 text-[9px] outline-none" defaultValue="workspace">
            <option value="workspace">Workspace default</option>
            <option value="30">30 days</option>
            <option value="90">90 days</option>
            <option value="365">365 days</option>
          </select>
        </label>
        <div className="rounded-lg border border-[#d8d8d8] bg-white p-3.5">
          <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#777777]">Namespace fence</p>
          <p className="mt-2 text-[10px] font-semibold">Tenant resolved before recall</p>
          <p className="mt-1 text-[8px] leading-3.5 text-[#7d7d7d]">Requests are admitted only to the active workspace namespace.</p>
        </div>
      </section>

      <p className="mt-2.5 font-mono text-[8px] leading-4 text-[#818181]">Policy changes in this public preview are local and reset on reload.</p>
    </div>
  );
}
