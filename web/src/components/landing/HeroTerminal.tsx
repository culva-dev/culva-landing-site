import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

const SCENES = [
  {
    request:
      "curl https://api.spmos.ai/v1/chat/completions \n" +
      '  -H "Authorization: Bearer $SPM_API_KEY" \n' +
      '  -d \'{"model":"deepseek-chat","messages":[...]}\'',
    status: 200,
    response: [
      "{",
      '  "choices": [{"message": {"role": "assistant",',
      '    "content": "Refunds within 30 days, per your docs…"}}],',
      '  "x-spm-memory": {"recalled": 3, "gate": "passed",',
      '    "context_tokens_added": 791}',
      "}",
    ].join("\n"),
    tone: "pass",
  },
  {
    request:
      "curl https://api.spmos.ai/v1/chat/completions \n" +
      '  -H "Authorization: Bearer $SPM_API_KEY" \n' +
      '  -d \'{"model":"gpt-5.6","messages":[{"role":"user",\n' +
      '    "content":"max dosage of compound XJ-4?"}]}\'',
    status: 200,
    response: [
      "{",
      '  "choices": [{"message": {"role": "assistant",',
      '    "content": "UNKNOWN — no supporting memory found."}}],',
      '  "x-spm-memory": {"recalled": 0, "gate": "no_candidate"}',
      "}",
    ].join("\n"),
    tone: "refuse",
  },
  {
    request:
      "curl -X POST https://api.spmos.ai/v2/purge \n" +
      '  -H "Authorization: Bearer $SPM_API_KEY" \n' +
      '  -d \'{"source_id":"doc-4821"}\'',
    status: 200,
    response: [
      "{",
      '  "status": "purged", "deleted_sources": 1,',
      '  "receipt": {',
      '    "signature": "EVhlqoLD3Gky7u…",',
      '    "payload": {"typ": "purge-receipt+v1", …}',
      "  }",
      "}",
    ].join("\n"),
    tone: "neutral",
  },
] as const;

function useTypewriter(text: string, speed = 14) {
  const [out, setOut] = useState("");
  useEffect(() => {
    setOut("");
    let i = 0;
    const id = setInterval(() => {
      i++;
      setOut(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return out;
}

export function HeroTerminal() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [showResponse, setShowResponse] = useState(false);
  const [copied, setCopied] = useState(false);
  const scene = SCENES[sceneIdx];
  const reqText = useTypewriter(scene.request, 8);
  const reqDone = reqText.length === scene.request.length;

  useEffect(() => {
    if (!reqDone) {
      setShowResponse(false);
      return;
    }
    const t1 = setTimeout(() => setShowResponse(true), 400);
    const t2 = setTimeout(() => setSceneIdx((i) => (i + 1) % SCENES.length), 5200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [reqDone, sceneIdx]);

  const onCopy = async () => {
    await navigator.clipboard.writeText(scene.request);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  const toneClass =
    scene.tone === "pass"
      ? "text-[#8a8a8a]"
      : scene.tone === "refuse"
        ? "text-[#fafafa]"
        : "text-[#8a8a8a]";

  return (
    <div className="overflow-hidden rounded-lg border border-[#262626] bg-[#0a0a0a] text-left shadow-2xl shadow-black/40">
      <div className="flex h-9 items-center justify-between border-b border-[#262626] bg-[#121212] px-4">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#3f3f3f]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#525252]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#737373]" />
          <span className="ml-3 font-mono text-xs text-[#8a8a8a]">
            api.spmos.ai — provider proxy, memory on
          </span>
        </div>
        <button
          onClick={onCopy}
          className="flex items-center gap-1.5 font-mono text-xs text-[#8a8a8a] transition hover:text-[#fafafa]"
        >
          {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <div className="min-h-[280px] p-4 font-mono text-[13px] leading-relaxed">
        <pre className="whitespace-pre-wrap text-[#e5e5e5]">
          <span className="text-[#737373]">$</span> {reqText}
          {!reqDone && <span className="animate-pulse">▋</span>}
        </pre>
        {showResponse && (
          <pre className="mt-4 animate-fade-in whitespace-pre-wrap text-[#a3a3a3]">
            <span className="text-[#737373]">← {scene.status} OK</span>
            {"\n"}
            {scene.response.split("\n").map((line, i) => (
              <span
                key={i}
                className={
                  line.includes("UNKNOWN") || line.includes("no_candidate")
                    ? "font-semibold text-[#fafafa]"
                    : toneClass
                }
              >
                {line}
                {"\n"}
              </span>
            ))}
          </pre>
        )}
      </div>
    </div>
  );
}
