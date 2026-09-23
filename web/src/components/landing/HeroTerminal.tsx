import { useEffect, useRef, useState } from "react";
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

function useTerminalActivity<T extends Element>() {
  const ref = useRef<T>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let inView = false;
    const update = () => setActive(inView && document.visibilityState === "visible");
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        update();
      },
      { rootMargin: "120px 0px" },
    );

    observer.observe(node);
    document.addEventListener("visibilitychange", update);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return [ref, active] as const;
}

function useTypewriter(text: string, active: boolean, speed = 16) {
  const [out, setOut] = useState("");
  const indexRef = useRef(0);

  useEffect(() => {
    indexRef.current = 0;
    setOut("");
  }, [text]);

  useEffect(() => {
    if (!active || indexRef.current >= text.length) return;

    let frame = 0;
    let previous = performance.now();
    const tick = (now: number) => {
      const elapsed = now - previous;
      if (elapsed >= speed) {
        const characters = Math.max(1, Math.floor(elapsed / speed));
        indexRef.current = Math.min(text.length, indexRef.current + characters);
        setOut(text.slice(0, indexRef.current));
        previous = now;
      }

      if (indexRef.current < text.length) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, speed, text]);

  return out;
}

export function HeroTerminal() {
  const [terminalRef, terminalActive] = useTerminalActivity<HTMLDivElement>();
  const [sceneIdx, setSceneIdx] = useState(0);
  const [showResponse, setShowResponse] = useState(false);
  const [copied, setCopied] = useState(false);
  const scene = SCENES[sceneIdx];
  const reqText = useTypewriter(scene.request, terminalActive);
  const reqDone = reqText.length === scene.request.length;

  useEffect(() => {
    if (!reqDone) {
      setShowResponse(false);
      return;
    }
    if (!terminalActive) return;

    const t1 = setTimeout(() => setShowResponse(true), 400);
    const t2 = setTimeout(() => setSceneIdx((i) => (i + 1) % SCENES.length), 5200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [reqDone, sceneIdx, terminalActive]);

  const onCopy = async () => {
    await navigator.clipboard.writeText(scene.request);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  const toneClass =
    scene.tone === "pass"
      ? "text-[var(--text-muted)]"
      : scene.tone === "refuse"
        ? "text-[var(--band-text)]"
        : "text-[var(--text-muted)]";

  return (
    <div
      ref={terminalRef}
      className="isolate overflow-hidden rounded-lg border border-[var(--band-hairline)] bg-[var(--band)] text-left shadow-2xl shadow-black/40"
    >
      <div className="flex h-9 items-center justify-between border-b border-[var(--band-hairline)] bg-[var(--band-raised)] px-4">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#3f3f3f]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--text-muted)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#737373]" />
          <span className="ml-3 font-mono text-xs text-[var(--text-muted)]">
            api.spmos.ai — provider proxy, memory on
          </span>
        </div>
        <button
          onClick={onCopy}
          className="flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] transition hover:text-[var(--band-text)]"
        >
          {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <div className="h-[320px] overflow-y-auto p-4 font-mono text-[13px] leading-relaxed sm:h-[280px]">
        <pre className="whitespace-pre-wrap text-[var(--hairline)]">
          <span className="text-[#737373]">$</span> {reqText}
          {/* Discrete terminal cursor: steps(1) blink reads as a machine, a
              fade reads as a web page. */}
          {!reqDone && <span className="cursor-blink">▋</span>}
        </pre>
        {showResponse && (
          <pre className="mt-4 animate-fade-in whitespace-pre-wrap text-[var(--hairline-strong)]">
            <span className="text-[var(--text-muted)]">← {scene.status} OK</span>
            {"\n"}
            {scene.response.split("\n").map((line, i) => (
              <span
                key={i}
                className={
                  line.includes("UNKNOWN") || line.includes("no_candidate")
                    ? "font-semibold text-[var(--band-text)]"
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
