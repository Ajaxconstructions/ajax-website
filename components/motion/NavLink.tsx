"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE_PREMIUM } from "@/components/motion/motion-config";

type NavLinkProps = {
  label: string;
  onClick: () => void;
};

export function NavLink({ label, onClick }: NavLinkProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative py-1 text-sm text-muted transition-colors duration-500 hover:text-foreground"
    >
      <span className="relative z-10">{label}</span>
      {!prefersReducedMotion && (
        <motion.span
          className="absolute -bottom-0.5 left-0 h-px w-full origin-left bg-foreground/70"
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.45, ease: EASE_PREMIUM }}
        />
      )}
    </button>
  );
}
