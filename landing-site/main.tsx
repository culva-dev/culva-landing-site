import { createRoot } from "react-dom/client";
import { Landing } from "@/landing/Landing";
import "@/styles.css";

// Chrome full-page translation rewrites text nodes in place (wrapping them in
// <font> elements). When React later re-renders — e.g. the hero terminal's
// typing animation — it calls removeChild/insertBefore on nodes the translator
// moved, which throws NotFoundError and blanks the whole page. Tolerate the
// translator's DOM edits instead of crashing.
// https://github.com/facebook/react/issues/11538
function toleratePageTranslation() {
  const proto = Node.prototype as Node & { __translateSafe?: boolean };
  if (proto.__translateSafe) return;
  proto.__translateSafe = true;

  const originalRemoveChild = proto.removeChild;
  proto.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) return child;
    return originalRemoveChild.call(this, child) as T;
  };

  const originalInsertBefore = proto.insertBefore;
  proto.insertBefore = function <T extends Node>(this: Node, node: T, refChild: Node | null): T {
    if (refChild && refChild.parentNode !== this) return node;
    return originalInsertBefore.call(this, node, refChild) as T;
  };
}

toleratePageTranslation();

const locale = document.documentElement.lang.toLowerCase().startsWith("zh") ? "zh" : "en";

createRoot(document.getElementById("root")!).render(<Landing locale={locale} />);
