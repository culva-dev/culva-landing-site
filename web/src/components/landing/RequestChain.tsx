const NODES = [
  { title: "Client", sub: "Codex · Claude Code" },
  { title: "Edge", sub: "TLS · WAF · stream" },
  { title: "Gateway", sub: "auth · tenant · quota" },
  { title: "Memory", sub: "recall · gate · compress" },
  { title: "Provider", sub: "your BYO endpoint" },
  { title: "Receipt", sub: "usage · audit · ingest" },
] as const;

/**
 * Animated request pipeline: a request pulse travels Client -> Receipt while
 * dashed connectors flow in the same direction. Pure SVG + CSS animations.
 */
export function RequestChain() {
  const W = 1160;
  const H = 150;
  const nodeW = 168;
  const nodeH = 76;
  const gap = (W - NODES.length * nodeW) / (NODES.length - 1);
  const y = 36;
  const path = `M ${nodeW} ${y + nodeH / 2} H ${W - nodeW}`;

  return (
    <div className="overflow-x-auto">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mx-auto min-w-[880px]"
        role="img"
        aria-label="Request chain: client, edge, gateway, memory, provider, receipt"
      >
        <defs>
          <path id="chain-path" d={path} fill="none" />
        </defs>

        {/* flowing connector */}
        <path
          d={path}
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.35"
          strokeWidth="1.5"
          strokeDasharray="6 8"
          className="animate-dash-flow"
        />
        {/* travelling request pulse */}
        <circle r="4" fill="currentColor">
          <animateMotion dur="4.5s" repeatCount="indefinite">
            <mpath href="#chain-path" />
          </animateMotion>
        </circle>

        {NODES.map((node, i) => {
          const x = i * (nodeW + gap);
          return (
            <g key={node.title}>
              <rect
                x={x}
                y={y}
                width={nodeW}
                height={nodeH}
                rx="12"
                fill="var(--background)"
                stroke="currentColor"
                strokeOpacity="0.25"
              />
              <text
                x={x + nodeW / 2}
                y={y + 30}
                textAnchor="middle"
                fill="currentColor"
                fontSize="15"
                fontWeight="600"
              >
                {node.title}
              </text>
              <text
                x={x + nodeW / 2}
                y={y + 52}
                textAnchor="middle"
                fill="currentColor"
                fillOpacity="0.55"
                fontSize="10.5"
                fontFamily="var(--font-mono)"
              >
                {node.sub}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
