import { useState } from "react";
import { Menu, X } from "lucide-react";
import { LogoLockup } from "@/components/Logo";

type NavigationItem = {
  id: string;
  label: string;
  href?: string;
};

type LandingHeaderProps = {
  consoleUrl: string;
  docsUrl: string;
  navigation: readonly NavigationItem[];
};

export function LandingHeader({ consoleUrl, docsUrl, navigation }: LandingHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="/" className="shrink-0" aria-label="Culva.dev home">
          <LogoLockup className="h-10 sm:h-12" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 text-sm text-muted-foreground md:flex"
        >
          {navigation.map((item) => (
            <a
              key={item.id}
              href={item.href ?? `#${item.id}`}
              className="transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
          <a
            href={docsUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-foreground"
          >
            Docs
          </a>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <a
            href={consoleUrl}
            className="rounded-full bg-foreground px-3 py-2 text-xs font-medium text-background transition-opacity hover:opacity-80 sm:px-4"
          >
            <span className="sm:hidden">Console</span>
            <span className="hidden sm:inline">Open console</span>
          </a>
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((current) => !current)}
            className="grid h-11 w-11 place-items-center rounded-full text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="absolute inset-x-0 top-full animate-route-fade-in border-b border-border bg-background shadow-sm md:hidden"
        >
          <nav aria-label="Mobile navigation" className="px-4 py-2 sm:px-6">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={item.href ?? `#${item.id}`}
                onClick={closeMenu}
                className="flex min-h-11 items-center border-b border-border/70 text-sm font-medium text-foreground"
              >
                {item.label}
              </a>
            ))}
            <a
              href={docsUrl}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
              className="flex min-h-11 items-center text-sm font-medium text-foreground"
            >
              Docs
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
