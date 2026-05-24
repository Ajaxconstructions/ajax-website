"use client";

import Lenis from "lenis";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useCallback,
  ReactNode,
  useState,
} from "react";

type LenisContextValue = {
  scrollTo: (target: string | number | HTMLElement, offset?: number) => void;
  scrollY: number;
};

const LenisContext = createContext<LenisContextValue | null>(null);

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.35,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      lerp: 0.08,
    });

    lenisRef.current = lenis;

    lenis.on("scroll", ({ scroll }: { scroll: number }) => {
      setScrollY(scroll);
    });

    let frame: number;

    function raf(time: number) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    }

    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback(
    (target: string | number | HTMLElement, offset = -88) => {
      const lenis = lenisRef.current;
      if (!lenis) {
        if (typeof target === "string") {
          document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
        }
        return;
      }

      if (typeof target === "string") {
        const element = document.getElementById(target);
        if (element) lenis.scrollTo(element, { offset, duration: 1.4 });
        return;
      }

      lenis.scrollTo(target, { offset, duration: 1.4 });
    },
    []
  );

  return (
    <LenisContext.Provider value={{ scrollTo, scrollY }}>
      {children}
    </LenisContext.Provider>
  );
}

export function useScrollToSection() {
  const context = useContext(LenisContext);

  return useCallback(
    (id: string) => {
      const element = document.getElementById(id);
      if (!element) return;

      if (context) {
        context.scrollTo(id);
        return;
      }

      element.scrollIntoView({ behavior: "smooth" });
    },
    [context]
  );
}

export function useScrollY() {
  const context = useContext(LenisContext);
  return context?.scrollY ?? 0;
}
