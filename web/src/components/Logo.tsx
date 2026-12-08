import { cn } from "@/lib/utils";

const BRAND_ASSET_REVISION = "20260822.1";

/**
 * Culva (StellarPath Memory Operating System) brand assets.
 *
 * Sources (from the delivered logo pack):
 *   public/orbit-light-transparent.webp — transparent full lockup for light surfaces
 *   public/orbit_dark_upscaled.webp   — full lockup, light artwork, for dark surfaces
 *   public/orbit-mark-light.webp      — orbit mark only, dark artwork
 *   public/orbit-mark-dark.webp       — orbit mark only, light artwork
 */

export function LogoMark({
  className,
  title = "Culva — StellarPath Memory Operating System",
  tone = "light",
}: {
  className?: string;
  title?: string;
  /** "light" = for light surfaces (dark artwork); "dark" = for dark surfaces. */
  tone?: "light" | "dark";
}) {
  return (
    <img
      src={
        tone === "light"
          ? `/orbit-mark-light.webp?v=${BRAND_ASSET_REVISION}`
          : `/orbit-mark-dark.webp?v=${BRAND_ASSET_REVISION}`
      }
      alt={title}
      width={256}
      height={256}
      decoding="async"
      className={cn("h-8 w-8 shrink-0 object-contain", className)}
    />
  );
}

/** Nav lockup: orbit mark + Culva wordmark (crisp at small sizes). */
export function Logo({
  className,
  tone = "light",
  withSubtitle = false,
  size = "default",
}: {
  className?: string;
  tone?: "light" | "dark";
  /** Stack the full "StellarPath Memory Operating System" subtitle under the wordmark. */
  withSubtitle?: boolean;
  /** Match the roomier lockup used in the production workspace sidebar. */
  size?: "default" | "workspace";
}) {
  const workspace = size === "workspace";

  return (
    <span className={cn("inline-flex items-center", workspace ? "gap-2" : "gap-2.5", className)}>
      <LogoMark className={workspace ? "h-11 w-11" : "h-7 w-7"} tone={tone} />
      <span className="flex flex-col justify-center">
        <img
          src={
            tone === "light"
              ? `/orbit-wordmark-light.webp?v=${BRAND_ASSET_REVISION}`
              : `/orbit-wordmark-dark.webp?v=${BRAND_ASSET_REVISION}`
          }
          alt="Culva"
          width={384}
          height={91}
          decoding="async"
          className={cn("w-auto object-contain", workspace ? "h-6" : "h-5")}
        />
        {withSubtitle && (
          // Sized so the subtitle never outruns the Culva wordmark above it
          // (25 chars x 0.6em ≈ 82px at 5.5px, wordmark ≈ 85px wide).
          <span
            className={cn(
              "mt-px font-mono uppercase leading-none text-muted-foreground",
              workspace ? "text-[5.75px] tracking-[0.035em]" : "text-[5.5px] tracking-[0.02em]",
            )}
          >
            StellarPath Memory Operating System
          </span>
        )}
      </span>
    </span>
  );
}

/** Full delivered lockup: orbit + Culva + StellarPath Memory Operating System subtitle. */
export function LogoLockup({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <img
      src={
        tone === "light"
          ? `/orbit-light-transparent.webp?v=${BRAND_ASSET_REVISION}`
          : `/orbit_dark_upscaled.webp?v=${BRAND_ASSET_REVISION}`
      }
      alt="Culva — StellarPath Memory Operating System"
      width={480}
      height={227}
      decoding="async"
      className={cn("w-auto shrink-0 object-contain object-left", className)}
    />
  );
}

/** Veridical Tech, Inc. corporate lockup (triangle mark + wordmark, for light surfaces). */
export function VeridicalTechMark({
  className,
  title = "Veridical Tech, Inc.",
}: {
  className?: string;
  title?: string;
}) {
  return (
    <img
      src={`/veridicaltech-lockup.webp?v=${BRAND_ASSET_REVISION}`}
      alt={title}
      width={768}
      height={192}
      decoding="async"
      className={cn("h-8 w-auto shrink-0 object-contain", className)}
    />
  );
}
