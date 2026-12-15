import { useState } from "react";
import { BookOpen, Menu, X } from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

type NavigationItem = {
  label: string;
  to: "/" | "/achievements" | "/research";
};

const navigationItems: NavigationItem[] = [
  { label: "Home", to: "/" },
  { label: "Achievements", to: "/achievements" },
  { label: "Research", to: "/research" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex min-h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          to="/"
          aria-label="PUIS PSDKU home"
          className="flex min-w-0 items-center gap-3"
          onClick={() => setMenuOpen(false)}
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-sm bg-brand-navy font-display text-sm font-bold text-primary-foreground">
            PU
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-bold text-foreground sm:text-base">
              PUIS PSDKU
            </span>
            <span className="hidden text-xs text-muted-foreground sm:block">Pekanbaru</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {navigationItems.map((item) => {
            const isActive =
              item.to === "/" ? pathname === "/" : pathname === item.to || pathname.startsWith(`${item.to}/`);

            return (
              <Button key={item.to} asChild variant={isActive ? "secondary" : "ghost"} size="sm">
                <Link to={item.to} aria-current={isActive ? "page" : undefined}>
                  {item.label}
                </Link>
              </Button>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 text-sm text-muted-foreground lg:flex">
          <BookOpen aria-hidden="true" className="size-4 text-primary" />
          <span>Information system</span>
        </div>

        <Button
          className="md:hidden"
          variant="outline"
          size="icon"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="grid gap-1 border-t border-border px-4 py-3 md:hidden sm:px-6"
        >
          {navigationItems.map((item) => {
            const isActive =
              item.to === "/" ? pathname === "/" : pathname === item.to || pathname.startsWith(`${item.to}/`);

            return (
              <Button
                key={item.to}
                asChild
                variant={isActive ? "secondary" : "ghost"}
                className="justify-start"
              >
                <Link
                  to={item.to}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </Button>
            );
          })}
        </nav>
      ) : null}
    </header>
  );
}