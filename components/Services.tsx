"use client";

import { services } from "@/content/services";
import {
  CinematicBlock,
  SectionIntro,
} from "@/components/cinematic/CinematicBlock";

export function Services() {
  return (
    <section id="services" className="bg-background">
      <SectionIntro
        label="Services"
        title="Modern residential and commercial construction."
        description="Premium carpentry, cladding and construction support across Melbourne."
      />

      <div className="space-y-1">
        {services.map((service, index) => (
          <CinematicBlock
            key={service.id}
            image={service.image}
            alt={service.imageAlt}
            priority={index < 2}
            heightClass="h-[80svh] min-h-[480px] max-h-[860px]"
          >
            <h3 className="text-3xl font-light tracking-tight text-foreground md:text-5xl lg:text-6xl">
              {service.title}
            </h3>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted/95 md:text-base">
              {service.description}
            </p>
          </CinematicBlock>
        ))}
      </div>
    </section>
  );
}
