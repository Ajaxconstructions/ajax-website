"use client";

import { siteConfig } from "@/content/site";
import { CinematicBlock } from "@/components/cinematic/CinematicBlock";

export function About() {
  return (
    <section id="about" className="bg-background">
      <CinematicBlock
        image={siteConfig.aboutImage}
        alt="Ajax Construction on site"
        heightClass="h-[90svh] min-h-[560px] max-h-[960px]"
        contentPosition="bottom-left"
      >
        <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.14em] text-accent">
          About Ajax
        </p>
        <h2 className="text-balance text-3xl font-light tracking-tight text-foreground md:text-5xl lg:text-6xl">
          Craftsmanship you can see on site.
        </h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted/95 md:text-lg">
          Melbourne carpentry, cladding and construction support for residential
          and commercial projects.
        </p>
        <blockquote className="mt-8 max-w-lg text-lg font-light leading-relaxed text-foreground/90 md:text-xl">
          &ldquo;We don&rsquo;t cut corners — we build them properly.&rdquo;
        </blockquote>
      </CinematicBlock>
    </section>
  );
}
