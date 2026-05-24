"use client";

import { motion, useReducedMotion } from "framer-motion";
import { whyChooseUs } from "@/content/site";
import { EASE_PREMIUM } from "@/components/motion/motion-config";
import { SectionIntro } from "@/components/cinematic/CinematicBlock";

export function WhyChooseUs() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="why-choose-us" className="bg-background">
      <SectionIntro
        label="Why Choose Us"
        title="Built on precision and trust."
        className="pb-8"
      />

      <div className="divide-y divide-foreground/5">
        {whyChooseUs.map((item, index) => (
          <motion.div
            key={item.title}
            className="flex min-h-[70svh] items-center px-6 py-20 md:min-h-[75svh] md:px-12 md:py-28 lg:px-16"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.9, delay: index * 0.05, ease: EASE_PREMIUM }}
          >
            <div className="container-wide max-w-4xl">
              <h3 className="text-balance text-3xl font-light leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
                {item.title}
              </h3>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
                {item.statement}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
