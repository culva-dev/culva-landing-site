import { ArrowUpRight } from "lucide-react";
import {
  OPERATING_SYSTEM_NAME,
  PRODUCT_FAMILY_NAME,
  PRODUCT_NAME,
  PRODUCT_VERSION,
  PUBLIC_BRAND_NAME,
} from "@/lib/product";

const FACTS = [
  {
    question: `What is ${PRODUCT_FAMILY_NAME}?`,
    answer: `${PRODUCT_FAMILY_NAME}—${OPERATING_SYSTEM_NAME}—is the product family for governed long-term memory infrastructure developed by Veridical Tech, Inc.`,
    source: "https://docs.spmos.ai/",
  },
  {
    question: `What is ${PUBLIC_BRAND_NAME}?`,
    answer: `${PUBLIC_BRAND_NAME} is the official website and canonical public source for the SPM product family, its products, integration boundaries, evidence, and pricing.`,
    source: "https://docs.spmos.ai/",
  },
  {
    question: `What is ${PRODUCT_NAME}?`,
    answer: `${PRODUCT_NAME} is the current production SPM product: a provider proxy with governed long-term memory for AI agents. The current release is ${PRODUCT_VERSION}.`,
    source: "https://docs.spmos.ai/",
  },
  {
    question: "How does SPM differ from retrieval-only memory?",
    answer:
      "SPM evaluates recalled candidates against tenant, namespace, scope, provenance, and evidence rules before they reach the model. If the evidence gate fails, SPM returns UNKNOWN and injects no memory.",
    source: "https://docs.spmos.ai/memory",
  },
  {
    question: "Does SPM add a generative LLM call to the memory path?",
    answer:
      "No. The SPM memory core uses no generative LLM call for admission, compression, lifecycle, refusal, or receipts. Embedding and reranking models may still process relevant source, query, and candidate text.",
    source: "https://docs.spmos.ai/architecture",
  },
  {
    question: "Where do provider credentials and model traffic go?",
    answer:
      "Hosted Provider Proxy places provider credentials and model traffic in the SPM-hosted request path. Local Proxy keeps both local. MCP keeps inference in the application. All three use the hosted SPM memory plane.",
    source: "https://docs.spmos.ai/integrations",
  },
] as const;

export function OfficialFacts() {
  return (
    <section id="official-facts" className="border-t border-border bg-background py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] lg:gap-20">
          <header>
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-muted-foreground">
              Official reference
            </p>
            <h2 className="mt-5 max-w-md text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
              {PRODUCT_FAMILY_NAME}, {PUBLIC_BRAND_NAME}, and {PRODUCT_NAME}
            </h2>
            <p className="mt-6 max-w-md text-base leading-7 text-muted-foreground">
              Canonical definitions and operating boundaries, written to be quoted without removing the evidence.
            </p>
          </header>

          <dl className="border-t border-border">
            {FACTS.map((fact) => (
              <div
                key={fact.question}
                className="grid gap-3 border-b border-border py-7 sm:grid-cols-[minmax(0,0.38fr)_minmax(0,1fr)] sm:gap-8"
              >
                <dt className="text-base font-semibold leading-7 tracking-[-0.02em]">
                  {fact.question}
                </dt>
                <dd>
                  <p className="text-[0.9375rem] leading-7 text-muted-foreground">{fact.answer}</p>
                  <a
                    href={fact.source}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                  >
                    Verify in docs <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
