import { useState } from "react";
import { Check, Copy } from "lucide-react";

const SNIPPETS: Record<string, { label: string; code: string }> = {
  openai: {
    label: "OpenAI SDK",
    code: [
      "from openai import OpenAI",
      "",
      "# Two lines change. The agent code does not.",
      "client = OpenAI(",
      '    base_url="https://api.spmos.ai/v1",',
      '    api_key=os.environ["SPM_API_KEY"],',
      ")",
      "",
      "client.chat.completions.create(",
      '    model="deepseek-chat",   # any provider you wired up',
      "    messages=history,",
      ")  # recall + compression + ingest happen inside SPM-Polaris",
    ].join("\n"),
  },
  anthropic: {
    label: "Anthropic SDK",
    code: [
      "import anthropic",
      "",
      "client = anthropic.Anthropic(",
      '    base_url="https://api.spmos.ai",',
      '    api_key=os.environ["SPM_API_KEY"],',
      ")",
      "",
      "client.messages.create(",
      '    model="claude-sonnet-4-6",',
      "    max_tokens=1024,",
      "    messages=history,",
      ")  # protocol-native forwarding, memory included",
    ].join("\n"),
  },
  mcp: {
    label: "MCP",
    code: [
      "{",
      '  "mcpServers": {',
      '    "spm": {',
      '      "url": "https://api.spmos.ai/mcp",',
      '      "headers": {',
      '        "Authorization": "Bearer $SPM_API_KEY"',
      "      }",
      "    }",
      "  }",
      "}",
    ].join("\n"),
  },
};

function highlight(code: string) {
  const KEYWORDS =
    /\b(from|import|const|let|await|async|if|else|print|new|return|export|process|true|false|null)\b/g;
  const out: Array<{ k: string; t: string }> = [];
  const lines = code.split("\n");
  lines.forEach((line, li) => {
    if (li > 0) out.push({ k: "x", t: "\n" });
    if (line.trim().startsWith("#")) {
      out.push({ k: "com", t: line });
      return;
    }
    const segments = line.split(/("[^"]*"|'[^']*')/g);
    for (const seg of segments) {
      if (seg.startsWith('"') || seg.startsWith("'")) {
        out.push({ k: "str", t: seg });
        continue;
      }
      const subs = seg.split(
        /(\b(?:from|import|const|let|await|async|if|else|print|new|return|export|process|true|false|null)\b)/g,
      );
      for (const s of subs) {
        if (KEYWORDS.test(s)) {
          KEYWORDS.lastIndex = 0;
          out.push({ k: "kw", t: s });
        } else {
          out.push({ k: "x", t: s });
        }
      }
    }
  });
  return out;
}

export function CodeTabs() {
  const [tab, setTab] = useState<keyof typeof SNIPPETS>("openai");
  const [copied, setCopied] = useState(false);
  const snippet = SNIPPETS[tab];

  const onCopy = async () => {
    await navigator.clipboard.writeText(snippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className="w-full min-w-0 overflow-hidden rounded-lg border border-[var(--band-hairline)] bg-[var(--band)]">
      <div className="flex items-center justify-between border-b border-[var(--band-hairline)] bg-[var(--band-raised)]">
        <div className="flex" role="tablist" aria-label="Integration examples">
          {(Object.keys(SNIPPETS) as Array<keyof typeof SNIPPETS>).map((k) => (
            <button
              key={k}
              id={`integration-tab-${k}`}
              role="tab"
              aria-selected={tab === k}
              aria-controls="integration-example-panel"
              onClick={() => setTab(k)}
              className={`h-10 border-r border-[var(--band-hairline)] px-4 font-mono text-xs transition ${
                tab === k ? "bg-[var(--band)] text-[var(--band-text)]" : "text-[var(--text-muted)] hover:text-[var(--band-text)]"
              }`}
            >
              {SNIPPETS[k].label}
            </button>
          ))}
        </div>
        <button
          onClick={onCopy}
          className="flex items-center gap-1.5 px-3 font-mono text-xs text-[var(--text-muted)] transition hover:text-[var(--band-text)]"
        >
          {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre
        id="integration-example-panel"
        role="tabpanel"
        aria-labelledby={`integration-tab-${tab}`}
        tabIndex={0}
        className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-[var(--hairline)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--text-muted)] sm:text-[13px]"
      >
        {highlight(snippet.code).map((tok, i) =>
          tok.k === "kw" ? (
            <span key={i} className="font-semibold text-[var(--band-text)]">
              {tok.t}
            </span>
          ) : tok.k === "str" ? (
            <span key={i} className="text-[var(--hairline-strong)]">
              {tok.t}
            </span>
          ) : tok.k === "com" ? (
            <span key={i} className="italic text-[#737373]">
              {tok.t}
            </span>
          ) : (
            <span key={i}>{tok.t}</span>
          ),
        )}
      </pre>
    </div>
  );
}
