import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import { waveDelay } from "@/design/motion";

/**
 * Scroll-reveal wrapper: fades/translates children in on first intersection.
 * Honors prefers-reduced-motion via the .reveal CSS rules in styles.css.
 *
 * `phase` opts into the wave entrance: pass the element's index and the sibling
 * count and the delay is derived from the travelling wave instead of a fixed
 * offset, so a group reads as one surface.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  eager = false,
  phase,
  rise,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Render above-the-fold content immediately instead of waiting for an observer callback. */
  eager?: boolean;
  /** [index, count] — derive the delay from the entrance wave. */
  phase?: readonly [number, number];
  /** Override the travel distance in px (default 14). */
  rise?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(eager);
  const resolvedDelay = phase ? waveDelay(phase[0], phase[1]) : delay;

  useEffect(() => {
    if (eager) return;
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "-40px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [eager]);

  return (
    <div
      ref={ref}
      style={
        {
          "--wave-delay": visible ? `${resolvedDelay}ms` : "0ms",
          ...(rise === undefined ? {} : { "--reveal-rise": `${rise}px` }),
        } as CSSProperties
      }
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

