/**
 * Motion primitives for the instrument language.
 *
 * Reduced from the RHINE LAB reference project (github.com/LBEILC/RhineLabUI,
 * MIT © 2026 LBEILC — see the licence header in that repository). The originals
 * animate a 3D archive wall; what is kept here is the physics, not the scene.
 *
 * Two ideas are worth preserving:
 *   - smooth() is a quintic ease-in-out. Its first and second derivatives vanish
 *     at both ends, so a move both starts and stops without a visible jerk.
 *   - damp() is a critically damped spring that keeps velocity. When the target
 *     changes mid-flight the motion continues from the current position and
 *     speed instead of restarting, which is what separates a live interface from
 *     a recorded one.
 *
 * Wave helpers return a *phase* per element. Neighbours get slightly different
 * phases so a row of cards reads as one travelling surface rather than a stack
 * of independent tweens.
 */

/** Quintic ease-in-out on [0,1]. */
export const smooth = (t: number): number => {
  const x = Math.max(0, Math.min(1, t));
  return x * x * x * (10 + x * (-15 + 6 * x));
};

/** Gaussian bump, used to give a travelling wave a crest and soft shoulders. */
export const bell = (x: number, width: number): number => Math.exp(-0.5 * (x / width) ** 2);

export interface Spring {
  value: number;
  velocity: number;
}

/**
 * Advance a critically damped spring by dt seconds towards target.
 * Mutates and returns the spring so it can live in a ref across frames.
 */
export function damp(spring: Spring, target: number, rate: number, dt: number): Spring {
  const delta = spring.value - target;
  const impulse = spring.velocity + rate * delta;
  const decay = Math.exp(-rate * dt);
  spring.value = target + (delta + impulse * dt) * decay;
  spring.velocity = (spring.velocity - rate * impulse * dt) * decay;
  return spring;
}

/**
 * Entrance phase for element `index` of `count`, in milliseconds.
 *
 * The delay follows a wave that travels left to right (the reference project
 * drives its archive crest the same way), clamped so the last element never
 * waits longer than `span`.
 */
export function waveDelay(index: number, count: number, span = 260): number {
  if (count <= 1) return 0;
  const progress = index / (count - 1);
  return Math.round(span * smooth(progress));
}

/**
 * Idle drift in world units: two incommensurate periods (8s and 13s) so the
 * pattern never repeats over a browsing session. The reference project keeps
 * this under 3% of a card's height; the scale here is the same idea.
 */
export function idleDrift(row: number, column: number, time: number): number {
  return (
    0.075 * Math.sin((time * Math.PI * 2) / 8 + row * 0.3 - column * 0.45) +
    0.027 * Math.sin((time * Math.PI * 2) / 13 - row * 0.17 + column * 0.3)
  );
}

