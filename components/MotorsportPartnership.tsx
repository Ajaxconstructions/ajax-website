"use client";

import { motorsportPartnership } from "@/content/site";
import { CinematicBlock } from "@/components/cinematic/CinematicBlock";

export function MotorsportPartnership() {
  const [mainImage, sideImage] = motorsportPartnership.images;

  return (
    <section id="motorsport" className="bg-background">
      <div className="space-y-1">
        <CinematicBlock
          image={mainImage.src}
          alt={mainImage.alt}
          heightClass="h-[85svh] min-h-[520px] max-h-[920px]"
        >
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.14em] text-accent">
            {motorsportPartnership.label}
          </p>
          <h2 className="text-balance text-3xl font-light tracking-tight text-foreground md:text-5xl lg:text-6xl">
            {motorsportPartnership.title}
          </h2>
        </CinematicBlock>

        <CinematicBlock
          image={sideImage.src}
          alt={sideImage.alt}
          heightClass="h-[85svh] min-h-[520px] max-h-[920px]"
        >
          <p className="max-w-2xl text-base leading-relaxed text-muted/95 md:text-lg">
            {motorsportPartnership.description}
          </p>
        </CinematicBlock>
      </div>
    </section>
  );
}
