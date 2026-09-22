import { useEffect, useLayoutEffect, useRef, useState } from "react";

/**
 * Geometry lines — the schematic layer of the instrument language.
 *
 * Pure SVG + CSS, no new dependencies. Everything here is aria-hidden
 * decoration: lines never carry meaning and text always wins.
 *
 * Two contracts keep this layer honest:
 *
 * 1. Geometry is authored in device pixels. Each component measures its own
 *    box (ResizeObserver) and draws into a viewBox of exactly that size, so a
 *    1px hairline is 1px at any container width and no stroke needs
 *    vector-effect="non-scaling-stroke". The alternative — a normalized
 *    viewBox stretched with preserveAspectRatio="none" — reads thinner here
 *    than it looks: Chromium evaluates stroke-dasharray in *screen* space when
 *    non-scaling-stroke is on (verified in Chromium 153: a 1104px rule drew
 *    five 100px dashes instead of one hairline), so the draw-on animation
 *    settles into a dashed line instead of a solid one. Authoring in pixels
 *    keeps the dash array normalized against pathLength, which is what makes
 *    the line resolve solid, and gives the split true round elbows instead of
 *    horizontally stretched ones.
 * 2. Motion is limited to transform, opacity and stroke-dashoffset; the rules
 *    in styles.css freeze everything at its final state under
 *    prefers-reduced-motion.
 *
 * The trigger contract mirrors Reveal: one IntersectionObserver per element,
 * firing once when the element is ~40px inside the viewport.
 */

const round = (value: number) => Math.round(value * 100) / 100;

/**
 * Measure the element's own box and flag the first time it enters the
 * viewport. Sizes are rounded to whole pixels: sub-pixel churn would otherwise
 * re-render on every scroll and blur the hairlines.
 */
function useSchematic<T extends Element>(eager = false) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(eager);
  const [box, setBox] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const measure = () => {
      const rect = element.getBoundingClientRect();
      const width = Math.round(rect.width);
      const height = Math.round(rect.height);
      setBox((previous) =>
        previous.width === width && previous.height === height
          ? previous
          : { width, height },
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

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

  return [ref, box, inView] as const;
}

/** The amber terminator is 2px square, flush with the end of the hairline. */
const TICK = 2;

/**
 * A hairline that draws itself from its origin when it enters the viewport and
 * finishes in a 2px amber tick. Horizontal by default (left to right); the
 * vertical variant draws top to bottom. Length and placement come from the
 * calling site, thickness does not: the hairline is 1px and the tick 2px on
 * every screen.
 */
export function RuleEvolve({
  orientation = "horizontal",
  eager = false,
  className = "",
}: {
  orientation?: "horizontal" | "vertical";
  eager?: boolean;
  className?: string;
}) {
  const [ref, box, inView] = useSchematic<SVGSVGElement>(eager);
  const vertical = orientation === "vertical";
  const length = vertical ? box.height : box.width;
  const depth = vertical ? box.width : box.height;
  const ready = length >= 1 && depth >= 1;
  const axis = round(depth / 2);

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      viewBox={`0 0 ${Math.max(box.width, 1)} ${Math.max(box.height, 1)}`}
      preserveAspectRatio="none"
      shapeRendering="crispEdges"
      className={`rule-evolve ${inView ? "is-visible" : ""} ${className}`}
    >
      {ready && (
        <>
          <line
            className="rule-evolve-stroke"
            x1={vertical ? axis : 0}
            y1={vertical ? 0 : axis}
            x2={vertical ? axis : length}
            y2={vertical ? length : axis}
            pathLength={100}
            strokeDasharray={100}
          />
          <rect
            className="rule-evolve-tick"
            x={vertical ? round(axis - TICK / 2) : Math.max(length - TICK, 0)}
            y={vertical ? Math.max(length - TICK, 0) : round(axis - TICK / 2)}
            width={TICK}
            height={TICK}
          />
        </>
      )}
    </svg>
  );
}

/** Vertical position of the fan's shared rail, as a fraction of the box. */
const RAIL_RATIO = 0.45;
/** Corner radius of the elbows, in device pixels. */
const ELBOW = 6;

/**
 * One branch of the bus: down from the trunk, a rounded turn onto the rail, a
 * run to the endpoint's column, and a rounded turn back down into it. A branch
 * that lands on the trunk drops straight through instead.
 */
function branchPath(trunk: number, endX: number, railY: number, height: number): string {
  const delta = endX - trunk;
  const elbow = Math.min(ELBOW, Math.max(0, Math.abs(delta) / 2 - 0.5));
  if (elbow < 0.5) return `M ${round(trunk)} 0 V ${round(height)}`;

  const direction = delta > 0 ? 1 : -1;
  return [
    `M ${round(trunk)} 0`,
    `V ${round(railY - elbow)}`,
    `Q ${round(trunk)} ${round(railY)} ${round(trunk + direction * elbow)} ${round(railY)}`,
    `H ${round(endX - direction * elbow)}`,
    `Q ${round(endX)} ${round(railY)} ${round(endX)} ${round(railY + elbow)}`,
    `V ${round(height)}`,
  ].join(" ");
}

/**
 * One line splitting into N branches, like a bus fanning out: a shared trunk
 * drops from the top centre, turns with rounded elbows onto a rail and feeds N
 * endpoints at the centre of each of N equal columns. Branches draw in
 * sequence with a 70ms stagger; every branch has pathLength=100, so they all
 * finish together no matter how far they travel.
 */
export function LineSplit({
  branches = 2,
  eager = false,
  className = "",
}: {
  branches?: number;
  eager?: boolean;
  className?: string;
}) {
  const [ref, box, inView] = useSchematic<SVGSVGElement>(eager);
  const count = Math.max(1, Math.round(branches));
  const trunk = round(box.width / 2);
  const railY = round(box.height * RAIL_RATIO);
  const endpoints = Array.from({ length: count }, (_, index) =>
    round(((index + 0.5) / count) * box.width),
  );
  const ready = box.width >= 1 && box.height >= 1;

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      viewBox={`0 0 ${Math.max(box.width, 1)} ${Math.max(box.height, 1)}`}
      preserveAspectRatio="none"
      shapeRendering="crispEdges"
      className={`line-split ${inView ? "is-visible" : ""} ${className}`}
    >
      {ready &&
        endpoints.map((endX, index) => (
          <path
            key={index}
            className="line-split-branch"
            style={{ transitionDelay: inView ? `${140 + index * 70}ms` : "0ms" }}
            d={branchPath(trunk, endX, railY, box.height)}
            pathLength={100}
            strokeDasharray={100}
          />
        ))}
    </svg>
  );
}

/**
 * Technical-drawing ruler: one hairline with a row of ticks rising from it, a
 * taller and slightly stronger tick every fourth cell. Drawn with repeating
 * gradients (CSS, no SVG) so it stays crisp at any width, needs no measurement
 * and no observer — it is the one element in this file that does not evolve.
 */
export function TickRule({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`tick-rule ${className}`} />;
}

/** Drafting registration mark (+) at a corner or edge. Static, 10px. */
export function Crosshair({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 10 10"
      shapeRendering="crispEdges"
      className={`crosshair ${className}`}
    >
      <line x1="5" y1="0" x2="5" y2="10" />
      <line x1="0" y1="5" x2="10" y2="5" />
    </svg>
  );
}

/**
 * Instrument scan: a single amber hairline drifting across its container and
 * back, evoking a measurement sweep. The beam is a full-width element whose
 * left 1px is colored, so translateX percentages stay container-relative; it
 * never reaches the border, so the line reads as a beam inside the frame. One
 * pass is 4.4s and a full round trip 8.8s; under reduced motion it rests at
 * its starting position.
 */
export function ScanLine({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`scanline ${className}`}>
      <div className="scanline-beam" />
    </div>
  );
}
