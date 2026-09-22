import { useEffect, useRef, useState, type CSSProperties } from "react";

/*
 * Tracing lines: the annotation layer of the instrument language.
 * Lines here only ever trace a real component. Corner brackets hug an
 * element's own frame; vertical rules run between two elements. Nothing
 * floats in whitespace and nothing crosses over content. Pure CSS, no SVG
 * measuring, no new dependencies; motion is transform/opacity only and
 * prefers-reduced-motion freezes every rule at its final state.
 * The trigger contract mirrors Reveal: one IntersectionObserver per element,
 * firing once when the element is roughly 40px inside the viewport.
 */

function useLineInView<T extends Element>(eager = false) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(eager);

  useEffect(() => {
    if (eager || inView) return;
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "-40px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [eager, inView]);

  return { ref, inView };
}

const CORNERS = ["tl", "tr", "br", "bl"] as const;
type Corner = (typeof CORNERS)[number];

/* Corner brackets around the parent element, offset outside its border: the
 * technical-drawing way of marking the instrument. Staggered clockwise.
 * Absolute-positioned, so the parent needs position relative. */
export function Brackets({
  className = "",
  size = 14,
  offset = 7,
  eager = false,
  corners = CORNERS,
}: {
  className?: string;
  size?: number;
  offset?: number;
  eager?: boolean;
  corners?: readonly Corner[];
}) {
  const { ref, inView } = useLineInView<HTMLDivElement>(eager);
  const style = {
    "--bracket-size": size + "px",
    "--bracket-offset": -offset + "px",
  } as CSSProperties;
  return (
    <div
      ref={ref}
      aria-hidden
      className={"brackets " + (inView ? "is-visible " : "") + className}
      style={style}
    >
      {corners.map((corner, index) => (
        <span
          key={corner}
          data-corner={corner}
          className="bracket"
          style={{ transitionDelay: index * 60 + "ms" }}
        />
      ))}
    </div>
  );
}

/* A vertical hairline that draws downward between two elements. */
export function RuleVertical({
  className = "",
  eager = false,
}: {
  className?: string;
  eager?: boolean;
}) {
  const { ref, inView } = useLineInView<HTMLDivElement>(eager);
  return (
    <div
      ref={ref}
      aria-hidden
      className={"rule-v " + (inView ? "is-visible " : "") + className}
    />
  );
}
