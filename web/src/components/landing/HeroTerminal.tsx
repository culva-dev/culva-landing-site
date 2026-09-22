import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

/**
 * One terminal, two beats: a supported answer that hands over its evidence
 * and read token, then a refusal that names its reason. Field names and
 * endpoint shapes mirror the real /v2/recall response and the MCP read tool.
 */
const READ_TOKEN = "gated-evidence+v1.eyJwYXlsb2FkIjoi4pmH77iPIiwiZW52IjoxNzE0fQ";

type Step = {
  request: string;
  status: number;
  response: string;
};

const BEAT_SUPPORTED: readonly Step[] = [
  {
    request:
      "curl https://api.spmos.ai/v2/recall \\\n" +
      '  -H "Authorization: Bearer $SPM_API_KEY" \\\n' +
      "  -d '{\"question\":\"What is the refund window?\"}'",
    status: 200,
    response: [
      "{",
      '  "answer": "Refunds within 30 days, per your docs.",',
      '  "evidence_decision": { "status": "supported" },',
      '  "source_ids": ["doc-4821"],',
      '  "evidence_refs": [{ "read_token": "' + READ_TOKEN + '" }]',
      "}",
    ].join("\n"),
  },
  {
    request: 'read(read_tokens=["' + READ_TOKEN + '"])',
    status: 200,
    response:
      '"Refunds are available within 30 days of purchase — the original passage, byte for byte."',
  },
];

const BEAT_REFUSED: readonly Step[] = [
  {
    request:
      "curl https://api.spmos.ai/v2/recall \\\n" +
      '  -H "Authorization: Bearer $SPM_API_KEY" \\\n' +
      "  -d '{\"question\":\"max dosage of compound XJ-4 for a 40kg patient?\"}'",
    status: 200,
    response: [
      "{",
      '  "answer": "UNKNOWN — no supporting memory found.",',
      '  "why_no_answer": {',
      '    "code": "not_found",',
      '    "action_hint": "Rephrase, use deep recall, or store the source first."',
      "  }",
      "}",
    ].join("\n"),
  },
];

const STEPS = [
  ...BEAT_SUPPORTED.map((step) => ({ step, lastInBeat: false })),
  ...BEAT_REFUSED.map((step) => ({ step, lastInBeat: true })),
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
  const scene = STEPS[sceneIdx];
  const reqText = useTypewriter(scene.step.request, terminalActive);
  const reqDone = reqText.length === scene.step.request.length;

  useEffect(() => {
    if (!reqDone) {
      setShowResponse(false);
      return;
    }
    if (!terminalActive) return;

    const t1 = setTimeout(() => setShowResponse(true), 400);
    const t2 = setTimeout(
      () => setSceneIdx((i) => (i + 1) % STEPS.length),
      scene.lastInBeat ? 5600 : 2800,
    );
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [reqDone, sceneIdx, scene.lastInBeat, terminalActive]);

  const onCopy = async () => {
    await navigator.clipboard.writeText(scene.step.request);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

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
            api.spmos.ai — evidence or a reason, every time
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
      <div className="h-[340px] overflow-y-auto p-4 font-mono text-[13px] leading-relaxed sm:h-[300px]">
        <pre className="whitespace-pre-wrap text-[var(--hairline)]">
          <span className="text-[#737373]">$</span> {reqText}
          {/* Discrete terminal cursor: steps(1) blink reads as a machine, a
              fade reads as a web page. */}
          {!reqDone && <span className="cursor-blink">▋</span>}
        </pre>
        {showResponse && (
          <pre className="mt-4 animate-fade-in whitespace-pre-wrap text-[var(--hairline-strong)]">
            <span className="text-[var(--text-muted)]">← {scene.step.status} OK</span>
            {"\n"}
            {scene.step.response.split("\n").map((line, i) => (
              <span
                key={i}
                className={
                  line.includes("UNKNOWN") || line.includes("not_found")
                    ? "font-semibold text-[var(--band-text)]"
                    : line.includes("supported")
                      ? "text-[var(--band-amber)]"
                      : "text-[var(--text-muted)]"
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
