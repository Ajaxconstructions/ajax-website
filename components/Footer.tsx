"use client";

import { navLinks, siteConfig } from "@/content/site";
import { useScrollToSection } from "@/components/SmoothScroll";

export function Footer() {
  const scrollToSection = useScrollToSection();
  return (
    <footer className="border-t border-border bg-background px-6 py-12 md:px-10 lg:px-16">
      <div className="container-wide flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold tracking-[0.2em] text-foreground">
            AJAX
          </p>
          <p className="text-[10px] uppercase tracking-label text-muted">
            Construction
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            Premium carpentry, cladding and construction support — residential
            and commercial across Melbourne.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-8 gap-y-3" aria-label="Footer">
          {navLinks.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => scrollToSection(link.href.replace("#", ""))}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="text-sm text-dim">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}</p>
          <p className="mt-1">Melbourne, Victoria</p>
        </div>
      </div>
    </footer>
  );
}
