import { useState } from "react";
import {
  AlertTriangle,
  BadgeCheck,
  Check,
  CreditCard,
  LockKeyhole,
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

const PLANS = [
  {
    name: "Free",
    monthly: "$0",
    annual: "$0",
    blurb: "For trying governed memory on a real provider.",
    features: ["500 memory writes / month", "1,000 stored memories", "1 provider channel", "10 API requests / minute"],
    current: true,
  },
  {
    name: "Starter",
    monthly: "$9",
    annual: "$99",
    blurb: "The default plan for an individual agent workspace.",
    features: ["3,000 memory writes / month", "10,000 stored memories", "3 provider channels", "30 API requests / minute"],
    current: false,
  },
  {
    name: "Growth",
    monthly: "$15",
    annual: "$150",
    blurb: "For heavy individual use and small shared workflows.",
    features: ["8,000 memory writes / month", "50,000 stored memories", "10 provider channels", "100 API requests / minute"],
    current: false,
  },
  {
    name: "Enterprise",
    monthly: "Custom",
    annual: "Custom",
    blurb: "For reviewed capacity, support, and contractual requirements.",
    features: ["Capacity reviewed before activation", "Dedicated support", "Contact us"],
    current: false,
  },
] as const;

function BillingPanel() {
  const [cycle, setCycle] = useState<"monthly" | "annual">("monthly");

  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <PanelIntro
          eyebrow="Plans & billing"
          title="Memory usage, separated from inference"
          body="Bring your own provider and keep its inference bill. SPM charges only for governed memory and context infrastructure — never a markup on your model usage."
        />
        <div className="inline-flex w-fit shrink-0 rounded-md border border-[var(--hairline)] bg-white p-1" aria-label="Billing cycle preview">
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

      <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {PLANS.map((plan) => (
          <section
            key={plan.name}
            className={`flex flex-col rounded-lg border bg-white p-3.5 ${
              plan.current ? "border-[#9b9b9b] shadow-[inset_0_2px_0_#171717]" : "border-[#d8d8d8]"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-semibold">{plan.name}</p>
              {plan.current && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#d8d8d8] bg-white px-1.5 py-0.5 font-mono text-[7px] font-semibold text-[#242424]">
                  <BadgeCheck className="h-2.5 w-2.5" strokeWidth={1.8} /> CURRENT
                </span>
              )}
            </div>
            <p className="mt-2 font-mono text-xl font-semibold tracking-[-0.04em]">
              {cycle === "monthly" ? plan.monthly : plan.annual}
              {plan.name !== "Free" && plan.name !== "Enterprise" && (
                <span className="ml-1 text-[8px] font-normal text-[#8b8b8b]">{cycle === "monthly" ? "/ mo" : "/ yr"}</span>
              )}
            </p>
            <p className="mt-1.5 min-h-7 text-[8px] leading-3.5 text-[#7d7d7d]">{plan.blurb}</p>
            <ul className="mt-2.5 space-y-1.5 border-t border-[var(--hairline)] pt-2.5">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-1.5 text-[8px] leading-3.5 text-[#5f5f5f]">
                  <Check className="mt-px h-2.5 w-2.5 shrink-0 text-[#9a9a9a]" strokeWidth={2} />
                  {feature}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="mt-3 flex flex-col gap-3 rounded-lg border border-[#d8d8d8] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[var(--hairline)] bg-white">
            <CreditCard className="h-4 w-4 text-[#666666]" strokeWidth={1.5} />
          </span>
          <div>
            <p className="text-[10px] font-semibold">Billing boundary</p>
            <p className="mt-0.5 max-w-xl text-[8px] leading-3.5 text-[#858585]">
              Free requires no checkout. Starter and Growth bill monthly or yearly through Stripe — yearly includes two
              months free. Plan changes on an active subscription are instant and prorated.
            </p>
          </div>
        </div>
        <span className="shrink-0 font-mono text-[8px] text-[#858585]">FIXED PLAN PREVIEW</span>
      </section>
    </div>
  );
}

function ProfilePanel() {
  return (
    <div className="mx-auto max-w-4xl">
      <PanelIntro
        eyebrow="Profile"
        title="Identity for the control plane"
        body="Account identity stays outside the request path and memory store."
      />

      <section className="mt-4 overflow-hidden rounded-lg border border-[#d8d8d8] bg-white">
        <div className="border-b border-[var(--hairline)] px-4 py-3">
          <p className="text-[10px] font-semibold">Account</p>
        </div>
        <dl className="divide-y divide-[var(--hairline)]">
          {[
            ["Email", "preview@spmos.ai"],
            ["Display name", "Preview operator"],
            ["Username", "—"],
          ].map(([label, value]) => (
            <div key={label} className="grid grid-cols-[140px_1fr] items-center px-4 py-3">
              <dt className="text-[9px] text-[#7b7b7b]">{label}</dt>
              <dd className="font-mono text-[10px] font-medium text-[#303030]">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-3 flex items-center gap-3 rounded-lg border border-[#d8d8d8] bg-white p-4">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[var(--hairline)] bg-white">
          <UserRound className="h-4 w-4 text-[#666666]" strokeWidth={1.5} />
        </span>
        <p className="text-[9px] leading-4 text-[#747474]">
          Need to change your username, display name, or password? Open{" "}
          <span className="font-medium text-[#242424]">Settings</span>.
        </p>
      </section>

      <p className="mt-2.5 font-mono text-[8px] leading-4 text-[#818181]">
        Sample identity only. No account data is loaded into this public preview.
      </p>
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

type SettingsTab = "general" | "providers" | "memory" | "proxy" | "security" | "danger";

const SETTINGS_TABS: { id: SettingsTab; label: string }[] = [
  { id: "general", label: "General" },
  { id: "providers", label: "Providers" },
  { id: "memory", label: "Memory" },
  { id: "proxy", label: "Proxy" },
  { id: "security", label: "Security" },
  { id: "danger", label: "Danger zone" },
];

function SettingsPanel() {
  const [tab, setTab] = useState<SettingsTab>("memory");

  return (
    <div className="mx-auto max-w-4xl">
      <PanelIntro
        eyebrow="Settings"
        title="Workspace policy, visible by default"
        body="Account, provider, memory, proxy, and security preferences — the same groups as the live console."
      />

      <div className="mt-4 flex w-fit flex-wrap rounded-md border border-[#d8d8d8] bg-white p-0.5" role="tablist" aria-label="Settings groups">
        {SETTINGS_TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={`rounded-[5px] px-2.5 py-1.5 text-[10px] font-medium transition-colors duration-150 ${
              tab === item.id ? "bg-[#161616] text-white" : "text-[#6f6f6f] hover:text-[#222]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div key={tab} className="mt-3 animate-route-fade-in">
        {tab === "general" && <GeneralSettings />}
        {tab === "providers" && <ProvidersSettings />}
        {tab === "memory" && <MemorySettings />}
        {tab === "proxy" && <ProxySettings />}
        {tab === "security" && <SecuritySettings />}
        {tab === "danger" && <DangerSettings />}
      </div>

      <p className="mt-2.5 font-mono text-[8px] leading-4 text-[#818181]">
        Preference changes in this public preview are local and reset on reload.
      </p>
    </div>
  );
}

function GeneralSettings() {
  const [saved, setSaved] = useState(false);
  return (
    <section className="rounded-lg border border-[#d8d8d8] bg-white p-4">
      <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#777777]">Profile</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <PreviewField label="Username" value="preview-operator" />
        <PreviewField label="Display name" value="Preview operator" />
      </div>
      <div className="mt-4 flex justify-end border-t border-[var(--hairline)] pt-3">
        <button
          type="button"
          onClick={() => setSaved(true)}
          className="inline-flex items-center gap-1.5 rounded-md bg-[#171717] px-3 py-2 text-[9px] font-medium text-white"
        >
          {saved && <Check className="h-3 w-3" />} {saved ? "Saved locally" : "Save profile"}
        </button>
      </div>
    </section>
  );
}

const PROVIDER_CHIPS = [
  "OpenAI",
  "Anthropic",
  "DeepSeek",
  "OpenRouter",
  "Groq",
  "Mistral",
  "xAI",
  "Moonshot AI",
  "Custom endpoint",
] as const;

function ProvidersSettings() {
  return (
    <section className="rounded-lg border border-[#d8d8d8] bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline)] px-4 py-3">
        <div>
          <p className="text-[10px] font-semibold">Provider channels</p>
          <p className="mt-0.5 max-w-lg text-[8px] leading-3.5 text-[#858585]">
            Configure provider connections from SPM's pinned LiteLLM catalog. Credentials are encrypted in Vault and
            are never shown again.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d8d8d8] bg-white px-2.5 py-1 font-mono text-[8px] font-semibold text-[#242424]">
          <ShieldCheck className="h-3 w-3" strokeWidth={1.6} /> CLOUD VAULT AVAILABLE
        </span>
      </div>
      <div className="px-4 py-3">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#858585]">Configured channels</p>
          <button type="button" className="rounded-md border border-[var(--hairline)] bg-white px-2.5 py-1 text-[8px] font-medium text-[#4d4d4d]">
            New channel
          </button>
        </div>
        <p className="mt-2 rounded-md border border-dashed border-[#d8d8d8] bg-white px-3 py-2.5 text-[9px] text-[#8b8b8b]">
          No provider channels are configured yet.
        </p>
      </div>
      <div className="border-t border-[var(--hairline)] px-4 py-3">
        <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#858585]">LiteLLM catalog</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {PROVIDER_CHIPS.map((provider) => (
            <span key={provider} className="rounded-full border border-[#e0e0e0] bg-white px-2 py-1 text-[8px] text-[#5f5f5f]">
              {provider}
            </span>
          ))}
        </div>
        <p className="mt-2.5 text-[8px] leading-3.5 text-[#8b8b8b]">
          Model list is live — refreshed from the models.dev catalog. New secrets are encrypted before storage.
        </p>
      </div>
    </section>
  );
}

function MemorySettings() {
  const [switches, setSwitches] = useState({ saveMine: true, saveAssistant: true });
  const [saved, setSaved] = useState(false);

  return (
    <section className="rounded-lg border border-[#d8d8d8] bg-white">
      <div className="border-b border-[var(--hairline)] px-4 py-3">
        <p className="text-[10px] font-semibold">Memory preferences</p>
        <p className="mt-0.5 text-[8px] text-[#858585]">What SPM keeps, and how deep recall goes by default.</p>
      </div>

      <div className="border-b border-[var(--hairline)] px-4 py-3">
        <p className="text-[9px] font-medium">Default recall depth</p>
        <div className="mt-2 flex items-center justify-between gap-3 rounded-md border border-[#d8d8d8] bg-white px-3 py-2.5">
          <div>
            <p className="text-[10px] font-semibold">Auto (recommended)</p>
            <p className="mt-0.5 max-w-md text-[8px] leading-3.5 text-[#7d7d7d]">
              A free bounded lookup answers first; deeper multi-round gathering runs only when the answer is not
              confident enough.
            </p>
          </div>
          <span className="shrink-0 rounded-full border border-[#d8d8d8] bg-white px-2 py-1 font-mono text-[8px] font-medium text-[#242424]">
            DEFAULT
          </span>
        </div>
      </div>

      {(
        [
          ["saveMine", "Save my messages", "Your side of the conversation becomes eligible for memory extraction."],
          ["saveAssistant", "Save assistant replies", "Assistant replies become eligible for memory extraction."],
        ] as const
      ).map(([key, title, body]) => (
        <div key={key} className="flex items-center gap-3 border-b border-[var(--hairline)] px-4 py-3">
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-medium">{title}</p>
            <p className="mt-0.5 text-[8px] leading-3.5 text-[#7d7d7d]">{body}</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={switches[key]}
            onClick={() => {
              setSwitches((current) => ({ ...current, [key]: !current[key] }));
              setSaved(false);
            }}
            className={`relative h-5 w-9 shrink-0 rounded-full border bg-white transition-colors ${
              switches[key] ? "border-[#5f5f5f]" : "border-[#cecece]"
            }`}
            aria-label={title}
          >
            <span
              className={`absolute left-0.5 top-0.5 h-4 w-4 rounded-full transition-transform duration-150 ${
                switches[key] ? "translate-x-4 bg-[#191919]" : "translate-x-0 bg-[#b8b8b8]"
              }`}
            />
          </button>
        </div>
      ))}

      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
        <label>
          <span className="text-[9px] font-medium">Ambient retention</span>
          <select
            defaultValue="14"
            className="ml-2 rounded-md border border-[#d8d8d8] bg-white px-2 py-1.5 text-[9px] outline-none"
          >
            <option value="7">7 days</option>
            <option value="14">14 days</option>
            <option value="30">30 days</option>
            <option value="90">90 days</option>
          </select>
        </label>
        <button
          type="button"
          onClick={() => setSaved(true)}
          className="inline-flex items-center gap-1.5 rounded-md bg-[#171717] px-3 py-2 text-[9px] font-medium text-white"
        >
          {saved && <Check className="h-3 w-3" />} {saved ? "Saved locally" : "Save preferences"}
        </button>
      </div>
    </section>
  );
}

function ProxySettings() {
  const [saved, setSaved] = useState(false);
  return (
    <section className="rounded-lg border border-[#d8d8d8] bg-white">
      <div className="border-b border-[var(--hairline)] px-4 py-3">
        <p className="text-[10px] font-semibold">Proxy defaults</p>
        <p className="mt-0.5 max-w-lg text-[8px] leading-3.5 text-[#858585]">
          Defaults for hosted and local proxy requests. Per-request headers (
          <code className="font-mono">x-spm-memory-mode</code>, <code className="font-mono">x-spm-compression-mode</code>)
          still override these for a single request.
        </p>
      </div>

      <div className="border-b border-[var(--hairline)] px-4 py-3">
        <p className="text-[9px] font-medium">Compression mode</p>
        <div className="mt-2 flex items-center justify-between gap-3 rounded-md border border-[#d8d8d8] bg-white px-3 py-2.5">
          <div>
            <p className="text-[10px] font-semibold">Deterministic (recommended)</p>
            <p className="mt-0.5 max-w-md text-[8px] leading-3.5 text-[#7d7d7d]">
              Older history stops being resent once it is safely stored as memory. Recent messages, instructions,
              tools, and reasoning are always kept.
            </p>
          </div>
          <span className="shrink-0 rounded-full border border-[#d8d8d8] bg-white px-2 py-1 font-mono text-[8px] font-medium text-[#242424]">
            DEFAULT
          </span>
        </div>
      </div>

      <div className="grid gap-3 px-4 py-3 sm:grid-cols-2">
        <PreviewField label="Input budget (estimated tokens, 1024–131072)" value="32768" />
        <PreviewField label="Max recalled context (estimated tokens, 0–8192)" value="4096" />
      </div>

      <div className="flex justify-end border-t border-[var(--hairline)] px-4 py-3">
        <button
          type="button"
          onClick={() => setSaved(true)}
          className="inline-flex items-center gap-1.5 rounded-md bg-[#171717] px-3 py-2 text-[9px] font-medium text-white"
        >
          {saved && <Check className="h-3 w-3" />} {saved ? "Saved locally" : "Save preferences"}
        </button>
      </div>
    </section>
  );
}

function SecuritySettings() {
  const [saved, setSaved] = useState(false);
  return (
    <section className="rounded-lg border border-[#d8d8d8] bg-white p-4">
      <div className="flex items-center gap-2">
        <LockKeyhole className="h-4 w-4 text-[#5f5f5f]" strokeWidth={1.5} />
        <p className="text-[10px] font-semibold">Password</p>
      </div>
      <label className="mt-3 block max-w-sm">
        <span className="text-[8px] font-medium text-[#676767]">New password</span>
        <input
          type="password"
          placeholder="••••••••••••"
          className="mt-1.5 w-full rounded-md border border-[#d8d8d8] bg-white px-2.5 py-2 text-[9px] outline-none focus:border-[#777777]"
        />
      </label>
      <div className="mt-4 flex justify-end border-t border-[var(--hairline)] pt-3">
        <button
          type="button"
          onClick={() => setSaved(true)}
          className="inline-flex items-center gap-1.5 rounded-md bg-[#171717] px-3 py-2 text-[9px] font-medium text-white"
        >
          {saved && <Check className="h-3 w-3" />} {saved ? "Updated locally" : "Change password"}
        </button>
      </div>
    </section>
  );
}

function DangerSettings() {
  const [notice, setNotice] = useState("");
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <section className="rounded-lg border border-[#d8d8d8] bg-white p-4">
        <p className="text-[10px] font-semibold">Clear memory content</p>
        <p className="mt-1 text-[8px] leading-3.5 text-[#7d7d7d]">
          Permanently removes stored memories, vectors, jobs, and caches. API keys, provider credentials, Credits, and
          receipts are retained.
        </p>
        <button
          type="button"
          onClick={() => setNotice("Memory clear simulated. No account or production data was changed.")}
          className="mt-3 rounded-md border border-[var(--hairline-strong)] bg-white px-3 py-2 text-[9px] font-medium text-[#242424]"
        >
          Clear memory
        </button>
      </section>

      <section className="rounded-lg border border-[#bdbdbd] bg-white p-4">
        <div className="flex items-center gap-2 text-[#242424]">
          <AlertTriangle className="h-4 w-4" strokeWidth={1.6} />
          <p className="text-[10px] font-semibold">Close account</p>
        </div>
        <p className="mt-1 text-[8px] leading-3.5 text-[#7d7d7d]">
          Stops gateway access, revokes credentials, drains active work, and starts financial review. Sign-in remains
          available for closure status.
        </p>
        <button
          type="button"
          onClick={() => setNotice("Account closure is disabled in this public preview.")}
          className="mt-3 rounded-md bg-[#151515] px-3 py-2 text-[9px] font-medium text-white"
        >
          Close account
        </button>
      </section>

      <div className="sm:col-span-2" aria-live="polite">
        {notice && (
          <p className="flex items-center gap-2 rounded-md border border-[#d8d8d8] bg-white px-3 py-2 text-[9px] text-[#303030]">
            <Check className="h-3.5 w-3.5" />
            {notice}
          </p>
        )}
      </div>
    </div>
  );
}
