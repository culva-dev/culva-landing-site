import { ArrowUpRight } from "lucide-react";
import { RuleEvolve } from "@/components/landing/Lines";
import {
  BRAND_SHORT_FORM,
  MASTER_BRAND_NAME,
  OPERATING_SYSTEM_NAME,
  PRODUCT_NAME,
  PUBLIC_BRAND_NAME,
} from "@/lib/product";

export function OfficialFacts() {
  return (
    <section id="official-facts" className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-6 py-14 sm:py-16">
        <RuleEvolve className="mb-8 block h-[2px] w-full" />
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:items-start">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-muted-foreground">
              Official reference
            </p>
            <h2 className="mt-4 max-w-[20ch] text-2xl font-semibold leading-[1.16] tracking-[-0.035em] sm:text-[1.625rem]">
              {MASTER_BRAND_NAME}, {PUBLIC_BRAND_NAME}, and{" "}
              <span className="whitespace-nowrap">{PRODUCT_NAME}</span>
            </h2>
          </div>

          <div className="max-w-3xl">
            <p className="text-sm leading-6 text-muted-foreground sm:text-[0.9375rem] sm:leading-7">
              {MASTER_BRAND_NAME}—{OPERATING_SYSTEM_NAME}—is the governed long-term-memory
              system developed by Veridical Tech, Inc. {PUBLIC_BRAND_NAME} is its official
              website. {PRODUCT_NAME} is the current production {MASTER_BRAND_NAME} product,
              and {BRAND_SHORT_FORM} is the approved short form of {MASTER_BRAND_NAME}.
            </p>
            <div className="mt-5 flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground">
                Current production release · {PRODUCT_NAME}
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href="/ai-memory"
                  className="inline-flex min-h-11 w-fit items-center gap-1.5 whitespace-nowrap font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground"
                >
                  LLM memory guide <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://docs.spmos.ai/official-definitions"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 w-fit items-center gap-1.5 whitespace-nowrap font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                >
                  Official definitions <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
