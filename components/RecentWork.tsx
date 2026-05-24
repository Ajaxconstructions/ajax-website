"use client";

import { selectedWork } from "@/content/selected-work";
import {
  CinematicBlock,
  SectionIntro,
} from "@/components/cinematic/CinematicBlock";

export function RecentWork() {
  return (
    <section id="recent-work" className="bg-background">
      <SectionIntro
        label="Recent Work"
        title="Recent projects."
        description="Residential and commercial work across Melbourne."
      />

      <div className="space-y-1">
        {selectedWork.map((project, index) => (
          <CinematicBlock
            key={project.id}
            video={
              project.media.type === "video" ? project.media.src : undefined
            }
            image={
              project.media.type === "image" ? project.media.src : undefined
            }
            alt={
              project.media.type === "image"
                ? project.media.alt
                : project.jobName
            }
            priority={index === 0}
            heightClass="h-[85svh] min-h-[520px] max-h-[920px]"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-accent">
              {project.serviceTags.join(" · ")}
            </p>
            <h3 className="mt-4 text-3xl font-light tracking-tight text-foreground md:text-5xl lg:text-6xl">
              {project.jobName}
            </h3>
            <p className="mt-2 text-sm text-muted">
              {project.suburb}, {project.state}
            </p>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted/90 md:text-base">
              {project.scope}
            </p>
          </CinematicBlock>
        ))}
      </div>
    </section>
  );
}
