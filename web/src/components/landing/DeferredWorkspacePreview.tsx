import { lazy, Suspense, useEffect, useRef, useState } from "react";

const WorkspacePreview = lazy(() =>
  import("@/components/landing/WorkspacePreview").then((module) => ({
    default: module.WorkspacePreview,
  })),
);

function WorkspacePreviewPlaceholder() {
  return (
    <section
      aria-label="Loading product workspace preview"
      className="selection-on-dark min-h-[44rem] border-y border-[var(--band-hairline)] bg-[#070707]"
    >
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="h-3 w-32 rounded-full bg-[var(--band-hairline)]" />
        <div className="mt-4 h-8 w-full max-w-lg rounded bg-[#111]" />
        <div className="mt-10 h-[30rem] rounded-lg border border-[#252525] bg-[#0b0b0b]" />
      </div>
    </section>
  );
}

export function DeferredWorkspacePreview() {
  const [shouldLoad, setShouldLoad] = useState(false);
  const boundaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const boundary = boundaryRef.current;
    if (!boundary || shouldLoad) return;

    if (!("IntersectionObserver" in window)) {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px 0px" },
    );

    observer.observe(boundary);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div id="workspace" ref={boundaryRef} className="scroll-mt-24" aria-busy={!shouldLoad}>
      {shouldLoad ? (
        <Suspense fallback={<WorkspacePreviewPlaceholder />}>
          <WorkspacePreview />
        </Suspense>
      ) : (
        <WorkspacePreviewPlaceholder />
      )}
    </div>
  );
}
