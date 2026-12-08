import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/landing/Reveal";

const LOCAL_PROXY_SOURCE_URL = "https://github.com/culva-dev/culva-local-proxy";
const LOCAL_PROXY_DOCS_URL = "https://docs.culva.dev/local-proxy";
const MCP_DOCS_URL = "https://docs.culva.dev/mcp";

type Stage = {
  name: string;
  detail: string;
  connector?: "forward" | "bidirectional" | "separate";
};

const PATHS = [
  {
    name: "Hosted Provider Proxy",
    summary: "Culva operates both the provider request path and the governed memory plane",
    stages: [
      { name: "Client", detail: "request" },
      { name: "Culva hosted proxy", detail: "credential · routing", connector: "bidirectional" },
      { name: "Memory plane", detail: "recall · gate · compress" },
      { name: "Provider", detail: "inference" },
      { name: "Receipt", detail: "usage · audit · ingest" },
    ],
    credential: "Held by the hosted service for provider forwarding",
    traffic: "Provider traffic passes through Culva",
    operation: "Culva operates proxy and memory",
  },
  {
    name: "Local Proxy",
    summary: "Provider traffic stays local while governed memory remains hosted",
    stages: [
      { name: "Client", detail: "request" },
      { name: "Local proxy", detail: "key stays local" },
      { name: "Provider", detail: "model traffic", connector: "separate" },
      { name: "Local proxy", detail: "memory calls", connector: "bidirectional" },
      { name: "Culva memory plane", detail: "recall · gate · compress" },
    ],
    credential: "Stays on the local machine and is never sent to Culva",
    traffic: "Model traffic bypasses Culva; memory traffic does not",
    operation: "You operate the proxy; Culva operates memory",
  },
  {
    name: "MCP",
    summary: "Your application owns inference and invokes memory as explicit tools",
    stages: [
      { name: "Application", detail: "model request" },
      { name: "Provider", detail: "model traffic + key", connector: "separate" },
      { name: "Application", detail: "memory tool call", connector: "bidirectional" },
      { name: "Culva MCP tools", detail: "remember · recall · read · delete · sessions · skills · teams" },
    ],
    credential: "Remains inside your application or provider SDK",
    traffic: "Inference and memory calls remain separate",
    operation: "You orchestrate both paths; Culva operates memory",
  },
] as const satisfies readonly {
  name: string;
  summary: string;
  stages: readonly Stage[];
  credential: string;
  traffic: string;
  operation: string;
}[];

export function IntegrationPaths() {
  return (
    <div className="integration-paths border-y border-border">
      {PATHS.map((path, index) => (
        <Reveal key={path.name} delay={index * 70}>
          <article className="grid gap-7 border-b border-border py-8 last:border-b-0 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-6">
            <div>
              <h3 className="text-base font-semibold tracking-tight">{path.name}</h3>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">{path.summary}</p>
            </div>

            <div className="min-w-0 space-y-6">
              <ProcessLine name={path.name} stages={path.stages} />

              <dl className="grid gap-x-7 gap-y-4 border-t border-border pt-5 sm:grid-cols-3">
                <Boundary label="Provider credential" value={path.credential} />
                <Boundary label="Traffic boundary" value={path.traffic} />
                <Boundary label="Operating model" value={path.operation} />
              </dl>
            </div>
          </article>
        </Reveal>
      ))}

      <div className="flex flex-col gap-4 border-t border-border py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl text-xs leading-5 text-muted-foreground">
          The memory plane is the same. Choose by provider-traffic boundary, credential custody,
          and the operating responsibility your system can support. Tenant preferences set in the
          console apply uniformly across all three paths.
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <ReferenceLink href={LOCAL_PROXY_SOURCE_URL}>Local Proxy on GitHub</ReferenceLink>
          <ReferenceLink href={LOCAL_PROXY_DOCS_URL}>Local Proxy documentation</ReferenceLink>
          <ReferenceLink href={MCP_DOCS_URL}>MCP installation guide</ReferenceLink>
        </div>
      </div>
    </div>
  );
}

/* Slow semantic pipeline for the process rows (styles.css `integration-*`).
   One 12s cycle: a request advances stage by stage (black fill), memory legs
   run blue with a return trip, and the source node flashes blue when the
   return leg arrives. Delays are derived from the stage list so edits to the
   flows cannot desynchronize the timeline. */
const FLOW_STEP_SECONDS = 1.2;
const FLOW_CONNECTOR_OFFSET_SECONDS = 0.2;
const FLOW_RETURN_OFFSET_SECONDS = 1.6;
const FLOW_RETURN_TRAVEL_SECONDS = 1.1;

function ProcessLine({ name, stages }: { name: string; stages: readonly Stage[] }) {
  const nodeDelays: number[] = [];
  const connectors: { kind: NonNullable<Stage["connector"]>; delay: number }[] = [];
  const returnGlowAt = new Map<number, number>();
  const memoryNodes = new Set<number>();

  let t = 0;
  let gapAfterMemory = false;
  stages.forEach((stage, index) => {
    nodeDelays.push(t);
    if (index === stages.length - 1) return;
    if (gapAfterMemory) {
      t += FLOW_RETURN_OFFSET_SECONDS;
      gapAfterMemory = false;
    }
    const kind = stage.connector ?? "forward";
    if (kind === "separate") {
      connectors.push({ kind, delay: 0 });
      t += FLOW_STEP_SECONDS;
      return;
    }
    const delay = t + FLOW_CONNECTOR_OFFSET_SECONDS;
    connectors.push({ kind, delay });
    if (kind === "bidirectional") {
      returnGlowAt.set(index, delay + FLOW_RETURN_OFFSET_SECONDS + FLOW_RETURN_TRAVEL_SECONDS);
      memoryNodes.add(index + 1);
      t = delay + FLOW_STEP_SECONDS;
      gapAfterMemory = true;
    } else {
      t += FLOW_STEP_SECONDS;
    }
  });

  return (
    <div className="overflow-x-auto pb-1" aria-label={`${name} request and memory process`}>
      <ol className="flex min-w-max items-center" role="list">
        {stages.map((stage, index) => {
          const nodeDelay = nodeDelays[index];
          const returnDelay = returnGlowAt.get(index);
          const nodeStyle = {
            "--nd": `${nodeDelay.toFixed(1)}s`,
            ...(returnDelay !== undefined ? { "--rd": `${returnDelay.toFixed(1)}s` } : {}),
          } as CSSProperties;
          const nodeClass = [
            "integration-node min-w-[6.5rem] rounded-md border border-border bg-background px-2.5 py-2.5",
            memoryNodes.has(index) ? "integration-node-mem" : "",
            returnDelay !== undefined ? "integration-node-ret" : "",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <li key={`${stage.name}-${index}`} className="flex items-center">
              <div className={nodeClass} style={nodeStyle}>
                <p className="text-xs font-semibold tracking-tight">{stage.name}</p>
                <p className="mt-1 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.08em] text-muted-foreground">
                  {stage.detail}
                </p>
              </div>
              {index < stages.length - 1 && (
                <FlowConnector kind={connectors[index].kind} delay={connectors[index].delay} />
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function FlowConnector({
  kind,
  delay,
}: {
  kind: NonNullable<Stage["connector"]>;
  delay: number;
}) {
  if (kind === "separate") {
    return (
      <span
        aria-hidden
        className="mx-2 shrink-0 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.1em] text-muted-foreground"
      >
        / memory /
      </span>
    );
  }

  return (
    <span
      aria-hidden
      className={`integration-connector relative mx-1.5 h-0.5 w-6 shrink-0 rounded-full${
        kind === "bidirectional" ? " integration-connector-mem" : ""
      }`}
      style={{ "--fd": `${delay.toFixed(1)}s` } as CSSProperties}
    >
      <i className="integration-head integration-head-fwd" />
      {kind === "bidirectional" && <i className="integration-head integration-head-bwd" />}
    </span>
  );
}

function Boundary({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </dt>
      <dd className="mt-1.5 text-xs leading-5 text-foreground/85">{value}</dd>
    </div>
  );
}

function ReferenceLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex items-center gap-1.5 text-xs font-medium underline-offset-4 hover:underline"
    >
      {children}
      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}
