import { useEffect, useRef, type ReactNode } from "react";

import { APP, DOCS, copy, type Locale } from "./copy";
import "./landing.css";

const CONTACT = "mailto:contact@culva.dev,contact@spmos.ai";

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            window.setTimeout(() => node.setAttribute("data-shown", "true"), delay);
            observer.unobserve(node);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.15 },
    );
    // Already on screen at mount: show it on the first frame instead of waiting
    // for a callback that arrives after paint.
    if (node.getBoundingClientRect().top < window.innerHeight * 0.9) {
      node.setAttribute("data-shown", "true");
    }
    observer.observe(node);
    // A reader whose observer never fires (headless capture, prerender, a
    // restored tab) must still get the page, so reveal on a timer as well.
    const safety = window.setTimeout(() => node.setAttribute("data-shown", "true"), 1400);
    return () => {
      observer.disconnect();
      window.clearTimeout(safety);
    };
  }, [delay]);

  return (
    <div ref={ref} className="gate-reveal">
      {children}
    </div>
  );
}

function Shell({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8">{children}</div>;
}

function SectionLabel({ index, children }: { index: string; children: ReactNode }) {
  return (
    <div className="flex items-baseline gap-3">
      <span className="gate-label gate-accent">{index}</span>
      <span className="gate-label">{children}</span>
    </div>
  );
}

export function Landing({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const other = copy[t.otherLang];

  return (
    <div className="gate-page min-h-dvh">
      <a
        href="#law"
        className="gate-label sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
      >
        {t.skip}
      </a>

      <header className="sticky top-0 z-40 border-b border-[var(--gate-line)] bg-[var(--gate-paper)]/92 backdrop-blur">
        <Shell>
          <div className="flex h-16 items-center justify-between gap-4">
            <a href={t.lang === "en" ? "/" : "/zh/"} className="flex items-baseline gap-2">
              <span className="gate-display text-[1.0625rem] leading-none">Culva</span>
              <span className="gate-label hidden sm:inline">Ledger</span>
            </a>

            <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
              {t.nav.map((item) => (
                <a key={item.id} href={`#${item.id}`} className="text-[0.8125rem] text-[var(--gate-muted)] transition-colors hover:text-[var(--gate-ink)]">
                  {item.label}
                </a>
              ))}
              <a href={DOCS} className="text-[0.8125rem] text-[var(--gate-muted)] transition-colors hover:text-[var(--gate-ink)]">
                {t.ctaSecondary}
              </a>
            </nav>

            <div className="flex items-center gap-3">
              <a
                href={t.otherHref}
                hrefLang={other.lang}
                className="gate-label border border-[var(--gate-line-strong)] px-2.5 py-1 transition-colors hover:border-[var(--gate-ink)]"
              >
                {t.otherLangLabel}
              </a>
              <a
                href={`${APP}/auth`}
                className="bg-[var(--gate-ink)] px-4 py-1.5 text-[0.75rem] font-medium text-[var(--gate-paper)] transition-transform hover:-translate-y-px"
              >
                {t.ctaPrimary}
              </a>
            </div>
          </div>
        </Shell>
      </header>

      <main>
        {/* hero ---------------------------------------------------------- */}
        <section className="border-b border-[var(--gate-line)]">
          <Shell>
            <div className="grid gap-12 pb-16 pt-14 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)] lg:items-start lg:pb-14 lg:pt-16">
              <div>
                <Reveal>
                  <span className="gate-label border border-[var(--gate-line)] px-2 py-1">{t.badge}</span>
                </Reveal>
                <Reveal delay={80}>
                  <h1 className="gate-display mt-7 text-[2.1rem] [text-wrap:initial] sm:text-[2.6rem] lg:text-[2.95rem]">
                    <span className="block">{t.title[0]}</span>
                    <span className="gate-accent">{t.title[1]}</span>
                  </h1>
                </Reveal>
                <Reveal delay={160}>
                  <p className="mt-7 max-w-[46ch] text-[0.9375rem] leading-[1.75] text-[var(--gate-muted)]">
                    {t.lede}
                  </p>
                </Reveal>
                <Reveal delay={240}>
                  <div className="mt-9 flex flex-wrap items-center gap-3">
                    <a
                      href="#install"
                      className="bg-[var(--gate-ink)] px-5 py-2.5 text-[0.8125rem] font-medium text-[var(--gate-paper)] transition-transform hover:-translate-y-px"
                    >
                      {t.ctaPrimary}
                    </a>
                    <a href={DOCS} className="gate-link px-1 py-2.5 text-[0.8125rem]">
                      {t.ctaSecondary}
                    </a>
                  </div>
                  <p className="gate-label mt-6 normal-case tracking-[0.04em]">{t.heroNote}</p>
                </Reveal>
              </div>

              <Reveal delay={200}>
                <figure>
                  <svg
                    className="gate-svg"
                    viewBox="0 0 460 300"
                    role="img"
                    aria-label={t.gateCaption}
                    preserveAspectRatio="xMidYMid meet"
                  >
                    <line className="g-rail" x1="0" y1="232" x2="460" y2="232" />
                    <rect className="g-mouth" x="176" y="64" width="108" height="168" />
                    <line className="g-post" x1="176" y1="64" x2="176" y2="232" />
                    <line className="g-post" x1="284" y1="64" x2="284" y2="232" />
                    <line className="g-post" x1="176" y1="64" x2="284" y2="64" />
                    <g className="g-chip">
                      <rect x="0" y="214" width="62" height="11" />
                      <text x="0" y="206">src#41</text>
                    </g>
                    <g className="g-chip g-chip--pass" style={{ animationDelay: "2.3s" }}>
                      <rect x="0" y="214" width="62" height="11" />
                      <text x="0" y="206">src#42</text>
                    </g>
                    <g className="g-chip g-chip--refuse" style={{ animationDelay: "4.6s" }}>
                      <rect x="0" y="214" width="62" height="11" />
                      <text x="0" y="206">src#43</text>
                    </g>
                    <text className="g-verdict" x="460" y="272" textAnchor="end">
                      {t.gateVerdict}
                    </text>
                  </svg>
                  <figcaption className="mt-4 max-w-[40ch] text-[0.75rem] leading-[1.7] text-[var(--gate-muted)]">
                    {t.gateCaption}
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </Shell>
        </section>

        {/* the law ------------------------------------------------------- */}
        <section id="law" className="border-b border-[var(--gate-line)]">
          <Shell>
            <div className="py-16 lg:py-24">
              <SectionLabel index="00">The law</SectionLabel>
              <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
                <Reveal>
                  <h2 className="gate-display max-w-[24ch] text-[1.9rem] sm:text-[2.4rem]">{t.lawTitle}</h2>
                </Reveal>
                <Reveal delay={80}>
                  <p className="max-w-[46ch] text-[0.9375rem] leading-[1.75] text-[var(--gate-muted)]">{t.lawLede}</p>
                </Reveal>
              </div>

              <div className="mt-12 border-t border-[var(--gate-line-strong)]">
                {t.law.map((item, index) => (
                  <Reveal key={item.n} delay={index * 90}>
                    <article className="grid gap-3 border-b border-[var(--gate-line)] py-7 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-8">
                      <span className="gate-label gate-accent pt-1">{item.n}</span>
                      <div className="grid gap-3 sm:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] sm:gap-8">
                        <div>
                          <h3 className="gate-display text-[1.6rem]">{item.name}</h3>
                          <p className="mt-1 text-[0.8125rem]">{item.claim}</p>
                        </div>
                        <p className="max-w-[46ch] self-end text-[0.875rem] leading-[1.75] text-[var(--gate-muted)]">
                          {item.body}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </Shell>
        </section>

        {/* memory -------------------------------------------------------- */}
        <section id="memory" className="border-b border-[var(--gate-line)]">
          <Shell>
            <div className="grid gap-12 py-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:py-24">
              <div>
                <SectionLabel index="01">Memory</SectionLabel>
                <Reveal>
                  <h2 className="gate-display mt-6 max-w-[20ch] text-[1.9rem] sm:text-[2.4rem]">{t.memoryTitle}</h2>
                </Reveal>
                <Reveal delay={80}>
                  <p className="mt-5 max-w-[46ch] text-[0.9375rem] leading-[1.75] text-[var(--gate-muted)]">{t.memoryBody}</p>
                </Reveal>
                <p className="gate-label mt-6">Deterministic context compression</p>
              </div>

              <div className="self-end">
                <dl className="divide-y divide-[var(--gate-line)] border-y border-[var(--gate-line)]">
                  {t.memoryPoints.map(([term, body], index) => (
                    <Reveal key={term} delay={index * 80}>
                      <div className="grid gap-2 py-5 sm:grid-cols-[minmax(0,0.6fr)_minmax(0,1fr)] sm:gap-6">
                        <dt className="text-[0.875rem] font-medium">{term}</dt>
                        <dd className="text-[0.8125rem] leading-[1.75] text-[var(--gate-muted)]">{body}</dd>
                      </div>
                    </Reveal>
                  ))}
                </dl>
                <p className="mt-5 text-[0.75rem] leading-[1.7] text-[var(--gate-muted)]">{t.memoryFooter}</p>
              </div>
            </div>
          </Shell>
        </section>

        {/* evidence ------------------------------------------------------ */}
        <section id="evidence" className="border-b border-[var(--gate-line)] bg-[var(--gate-panel)]">
          <Shell>
            <div className="grid gap-12 py-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:py-24">
              <div>
                <SectionLabel index="02">Evidence</SectionLabel>
                <Reveal>
                  <h2 className="gate-display mt-6 max-w-[18ch] text-[1.9rem] sm:text-[2.4rem]">{t.evidenceTitle}</h2>
                </Reveal>
                <Reveal delay={80}>
                  <p className="mt-5 max-w-[44ch] text-[0.9375rem] leading-[1.75] text-[var(--gate-muted)]">{t.evidenceBody}</p>
                </Reveal>
                <p className="gate-label mt-6">Evidence-gated recall</p>
              </div>

              <Reveal delay={60}>
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[var(--gate-line-strong)]">
                      {t.evidenceTableHead.map((head) => (
                        <th key={head} className="gate-label pb-2 font-normal">
                          {head}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {t.evidenceRows.map(([reason, meaning]) => (
                      <tr key={reason} className="border-b border-[var(--gate-line)] align-top">
                        <td className="py-4 pr-4 font-[var(--gate-mono)] text-[0.8125rem]">
                          <code>{reason}</code>
                        </td>
                        <td className="py-4 text-[0.8125rem] leading-[1.7] text-[var(--gate-muted)]">{meaning}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-5 text-[0.75rem] leading-[1.7] text-[var(--gate-muted)]">{t.evidenceFooter}</p>
              </Reveal>
            </div>
          </Shell>
        </section>

        {/* continuity ---------------------------------------------------- */}
        <section id="continuity" className="border-b border-[var(--gate-line)]">
          <Shell>
            <div className="py-16 lg:py-24">
              <SectionLabel index="03">Continuity</SectionLabel>
              <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
                <Reveal>
                  <h2 className="gate-display max-w-[18ch] text-[1.9rem] sm:text-[2.4rem]">{t.continuityTitle}</h2>
                </Reveal>
                <Reveal delay={80}>
                  <p className="max-w-[46ch] text-[0.9375rem] leading-[1.75] text-[var(--gate-muted)]">{t.continuityBody}</p>
                </Reveal>
              </div>

              <div className="mt-12 grid gap-px border border-[var(--gate-line)] bg-[var(--gate-line)] md:grid-cols-3">
                {t.continuityPoints.map(([term, body], index) => (
                  <Reveal key={term} delay={index * 80}>
                    <div className="h-full bg-[var(--gate-paper)] p-6">
                      <h3 className="text-[0.9375rem] font-medium">{term}</h3>
                      <p className="mt-3 text-[0.8125rem] leading-[1.75] text-[var(--gate-muted)]">{body}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </Shell>
        </section>

        {/* what we do not claim ------------------------------------------ */}
        <section className="border-b border-[var(--gate-line)] bg-[var(--gate-panel)]">
          <Shell>
            <div className="py-16 lg:py-20">
              <SectionLabel index="04">Boundaries</SectionLabel>
              <Reveal>
                <h2 className="gate-display mt-6 max-w-[20ch] text-[1.9rem] sm:text-[2.2rem]">{t.dontTitle}</h2>
              </Reveal>
              <div className="mt-10 grid gap-8 md:grid-cols-3">
                {t.dontItems.map(([head, body], index) => (
                  <Reveal key={head} delay={index * 80}>
                    <div className="border-t border-[var(--gate-line-strong)] pt-4">
                      <h3 className="text-[0.875rem] font-medium">{head}</h3>
                      <p className="mt-2 text-[0.8125rem] leading-[1.75] text-[var(--gate-muted)]">{body}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </Shell>
        </section>

        {/* install ------------------------------------------------------- */}
        <section id="install" className="border-b border-[var(--gate-line)]">
          <Shell>
            <div className="py-16 lg:py-24">
              <SectionLabel index="05">Install</SectionLabel>
              <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
                <Reveal>
                  <h2 className="gate-display max-w-[18ch] text-[1.9rem] sm:text-[2.4rem]">{t.installTitle}</h2>
                </Reveal>
                <Reveal delay={80}>
                  <p className="max-w-[42ch] self-end text-[0.9375rem] leading-[1.75] text-[var(--gate-muted)]">{t.installLede}</p>
                </Reveal>
              </div>

              <div className="mt-10 grid gap-px border border-[var(--gate-line)] bg-[var(--gate-line)] lg:grid-cols-3">
                {t.installs.map((install, index) => (
                  <Reveal key={install.tag} delay={index * 90}>
                    <article className="flex h-full flex-col bg-[var(--gate-paper)] p-6">
                      <span className="gate-label gate-accent">{install.tag}</span>
                      <h3 className="gate-display mt-3 text-[1.125rem]">{install.title}</h3>
                      <p className="mt-2 text-[0.8125rem] leading-[1.75] text-[var(--gate-muted)]">{install.body}</p>
                      <pre className="gate-code mt-4 p-3">
                        <code>{install.code}</code>
                      </pre>
                      <p className="gate-label mt-auto pt-4 normal-case tracking-[0.03em]">{install.note}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </Shell>
        </section>

        {/* status + facts ------------------------------------------------ */}
        <section id="official-facts" className="border-b border-[var(--gate-line)]">
          <Shell>
            <div className="grid gap-12 py-16 lg:grid-cols-2 lg:py-20">
              <div>
                <SectionLabel index="06">Status</SectionLabel>
                <Reveal>
                  <h2 className="gate-display mt-6 text-[1.6rem]">{t.statusTitle}</h2>
                  <p className="mt-4 max-w-[46ch] text-[0.875rem] leading-[1.75] text-[var(--gate-muted)]">{t.statusBody}</p>
                </Reveal>
                <dl className="mt-6 divide-y divide-[var(--gate-line)] border-y border-[var(--gate-line)]">
                  {t.statusItems.map(([term, body]) => (
                    <div key={term} className="grid grid-cols-[5rem_minmax(0,1fr)] gap-4 py-3">
                      <dt className="gate-label">{term}</dt>
                      <dd className="text-[0.8125rem] leading-[1.7] text-[var(--gate-muted)]">{body}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div>
                <SectionLabel index="07">Facts</SectionLabel>
                <Reveal>
                  <h2 className="gate-display mt-6 text-[1.6rem]">{t.factsTitle}</h2>
                </Reveal>
                <dl className="mt-5 divide-y divide-[var(--gate-line)] border-y border-[var(--gate-line)]">
                  {t.facts.map(([term, body]) => (
                    <div key={term} className="grid gap-2 py-4 sm:grid-cols-[minmax(0,0.5fr)_minmax(0,1fr)] sm:gap-5">
                      <dt className="text-[0.875rem] font-medium">{term}</dt>
                      <dd className="text-[0.8125rem] leading-[1.7] text-[var(--gate-muted)]">{body}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-[0.75rem] leading-[1.7] text-[var(--gate-muted)]">{t.factsNote}</p>
                <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[0.8125rem]">
                  <a className="gate-link" href={FACTS_JSON}>{t.factsLinks[0]}</a>
                  <a className="gate-link" href={SOURCES}>{t.factsLinks[1]}</a>
                  <a className="gate-link" href={SECURITY}>{t.factsLinks[2]}</a>
                </p>
              </div>
            </div>
          </Shell>
        </section>

        <footer>
          <Shell>
            <div className="grid gap-10 py-14 md:grid-cols-[minmax(0,1.2fr)_repeat(3,minmax(0,0.6fr))]">
              <div>
                <span className="gate-display text-[1.0625rem]">Culva.dev</span>
                <p className="mt-3 max-w-[30ch] text-[0.75rem] leading-[1.7] text-[var(--gate-muted)]">
                  {t.factsNote}
                </p>
                <a href={CONTACT} className="gate-link mt-4 inline-block text-[0.75rem]">
                  contact@culva.dev
                </a>
              </div>
              {t.footerCols.map((col) => (
                <div key={col.head}>
                  <p className="gate-label">{col.head}</p>
                  <ul className="mt-3 space-y-2 text-[0.8125rem]">
                    {col.links.map((link, index) => (
                      <li key={link}>
                        <a className="gate-link text-[var(--gate-muted)]" href={footerHref(col.head, index)}>
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--gate-line)] py-6">
              <p className="gate-label normal-case tracking-[0.04em]">{t.footerRights}</p>
              <p className="gate-label normal-case tracking-[0.04em]">Culva · Culva Ledger</p>
            </div>
          </Shell>
        </footer>
      </main>
    </div>
  );
}

const FACTS_JSON = "https://github.com/culva-dev/culva-official/blob/main/official-facts.json";
const SOURCES = "https://github.com/culva-dev/culva-official/blob/main/OFFICIAL-SOURCES.md";
const SECURITY = "https://github.com/culva-dev/culva-official/blob/main/SECURITY.md";

const FOOTER_TARGETS: Record<string, string[]> = {
  Product: ["#memory", "#evidence", "#continuity"],
  产品: ["#memory", "#evidence", "#continuity"],
  Build: [DOCS, "https://github.com/culva-dev/culva-lite", "https://github.com/culva-dev/culva-mcp"],
  构建: [DOCS, "https://github.com/culva-dev/culva-lite", "https://github.com/culva-dev/culva-mcp"],
  Company: [FACTS_JSON, "https://github.com/culva-dev/culva-official/blob/main/publications/2026-08-23/media-kit.md", CONTACT],
  公司: [FACTS_JSON, "https://github.com/culva-dev/culva-official/blob/main/publications/2026-08-23/media-kit.md", CONTACT],
};

function footerHref(head: string, index: number): string {
  return FOOTER_TARGETS[head]?.[index] ?? "#";
}
