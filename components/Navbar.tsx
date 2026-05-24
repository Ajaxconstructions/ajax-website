"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { EASE_PREMIUM } from "@/components/motion/motion-config";
import { NavLink } from "@/components/motion/NavLink";
import { navLinks } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { useScrollToSection, useScrollY } from "@/components/SmoothScroll";

export function Navbar() {
  const scrollToSection = useScrollToSection();
  const scrollY = useScrollY();
  const [fallbackScrolled, setFallbackScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const scrolled = scrollY > 64 || fallbackScrolled;

  useEffect(() => {
    const onScroll = () => setFallbackScrolled(window.scrollY > 64);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    scrollToSection(href.replace("#", ""));
  };

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        initial={prefersReducedMotion ? false : { y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.85, ease: EASE_PREMIUM, delay: 0.1 }}
      >
        <motion.div
          className={cn(
            "border-b transition-[border-color,background-color,backdrop-filter,padding] duration-700 ease-premium",
            scrolled || menuOpen
              ? "border-border bg-background/92 backdrop-blur-xl"
              : "border-transparent bg-gradient-to-b from-black/30 to-transparent"
          )}
          animate={{ paddingTop: scrolled ? 0 : 4, paddingBottom: scrolled ? 0 : 4 }}
          transition={{ duration: 0.5, ease: EASE_PREMIUM }}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10 md:py-5 lg:px-16">
            <button
              type="button"
              onClick={() => scrollToSection("home")}
              className="group text-left"
              aria-label="Scroll to top"
            >
              <span className="block text-sm font-semibold tracking-[0.22em] text-foreground transition-opacity duration-500 group-hover:opacity-75">
                AJAX
              </span>
              <span className="block text-[10px] uppercase tracking-label text-muted">
                Construction
              </span>
            </button>

            <nav className="hidden items-center gap-10 md:flex" aria-label="Main">
              {navLinks.map((link) => (
                <NavLink
                  key={link.href}
                  label={link.label}
                  onClick={() => handleNav(link.href)}
                />
              ))}
            </nav>

            <div className="hidden md:block">
              <Button variant="outline" onClick={() => handleNav("#contact")}>
                Request Quote
              </Button>
            </div>

            <button
              type="button"
              className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <span
                className={cn(
                  "block h-px w-6 bg-foreground transition-all duration-500 ease-premium",
                  menuOpen && "translate-y-[3.5px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "block h-px w-6 bg-foreground transition-all duration-500 ease-premium",
                  menuOpen && "-translate-y-[3.5px] -rotate-45"
                )}
              />
            </button>
          </div>
        </motion.div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col bg-background/97 backdrop-blur-xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE_PREMIUM }}
          >
            <nav
              className="flex flex-1 flex-col items-center justify-center gap-10"
              aria-label="Mobile"
            >
              {navLinks.map((link, index) => (
                <motion.button
                  key={link.href}
                  type="button"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ delay: index * 0.07, duration: 0.5, ease: EASE_PREMIUM }}
                  onClick={() => handleNav(link.href)}
                  className="text-2xl font-light tracking-tight text-foreground"
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: navLinks.length * 0.07,
                  duration: 0.5,
                  ease: EASE_PREMIUM,
                }}
              >
                <Button variant="primary" onClick={() => handleNav("#contact")}>
                  Request Quote
                </Button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
