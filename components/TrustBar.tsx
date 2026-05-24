"use client";

import { motion, useReducedMotion } from "framer-motion";
import { trustItems } from "@/content/site";
import { EASE_PREMIUM } from "@/components/motion/motion-config";

export function TrustBar() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Company credentials"
      className="bg-background px-6 py-14 md:px-12 lg:px-16"
    >
      <div className="container-wide">
        <div className="scrollbar-hide flex gap-12 overflow-x-auto md:grid md:grid-cols-5 md:gap-6 md:overflow-visible">
          {trustItems.map((item, index) => (
            <motion.p
              key={item}
              className="min-w-[140px] shrink-0 text-[11px] font-medium uppercase tracking-[0.14em] text-muted"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.06,
                duration: 0.7,
                ease: EASE_PREMIUM,
              }}
            >
              {item}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}
