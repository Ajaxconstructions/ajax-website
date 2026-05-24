"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { EASE_CINEMATIC, EASE_PREMIUM } from "@/components/motion/motion-config";
import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { MediaFallback } from "@/components/ui/MediaFallback";
import { useScrollToSection } from "@/components/SmoothScroll";

export function Hero() {
  const scrollToSection = useScrollToSection();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video || prefersReducedMotion || videoFailed) return;
    video.play().catch(() => setVideoFailed(true));
  }, [prefersReducedMotion, videoFailed, videoReady]);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.16, delayChildren: 0.35 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.95, ease: EASE_CINEMATIC },
    },
  };

  const showVideo = !prefersReducedMotion && !videoFailed;

  return (
    <section
      id="home"
      className="relative isolate h-svh max-h-svh overflow-hidden bg-background"
    >
      <div className="absolute inset-0 overflow-hidden">
        <MediaFallback />
        {showVideo && (
          <div
            className={`absolute inset-0 ${!prefersReducedMotion ? "animate-hero-zoom" : ""}`}
          >
            <video
              ref={videoRef}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${
                videoReady ? "opacity-100" : "opacity-0"
              }`}
              muted
              loop
              playsInline
              autoPlay
              preload="auto"
              onCanPlay={() => setVideoReady(true)}
              onLoadedData={() => setVideoReady(true)}
              onError={() => setVideoFailed(true)}
            >
              <source src={siteConfig.heroVideo} type="video/mp4" />
            </video>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/65 to-background/20" />
        <div className="absolute inset-0 bg-black/45" />
      </div>

      <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-24 pt-28 md:px-12 md:pb-28 lg:px-16 lg:pb-32">
        <div className="max-w-4xl">
          {prefersReducedMotion ? (
            <HeroContent onNavigate={scrollToSection} />
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.p
                variants={itemVariants}
                className="mb-5 text-[11px] font-medium uppercase tracking-[0.14em] text-accent"
              >
                AJAX CONSTRUCTION · MELBOURNE
              </motion.p>
              <motion.h1
                variants={itemVariants}
                className="text-balance text-4xl font-light leading-[1.02] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-[4.75rem]"
              >
                {siteConfig.tagline}
              </motion.h1>
              <motion.p
                variants={itemVariants}
                className="mt-6 max-w-xl text-base leading-relaxed text-muted/95 md:text-lg"
              >
                {siteConfig.heroSubheading}
              </motion.p>
              <motion.div
                variants={itemVariants}
                className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
              >
                <Button
                  variant="outline"
                  onClick={() => scrollToSection("recent-work")}
                >
                  View Work
                </Button>
                <Button
                  variant="primary"
                  onClick={() => scrollToSection("contact")}
                >
                  Request Quote
                </Button>
              </motion.div>
            </motion.div>
          )}
        </div>

        {!prefersReducedMotion && (
          <motion.button
            type="button"
            onClick={() => scrollToSection("services")}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.8, ease: EASE_PREMIUM }}
            aria-label="Scroll to services"
          >
            <div className="flex flex-col items-center gap-3">
              <span className="text-[10px] uppercase tracking-[0.16em] text-muted/70">
                Scroll
              </span>
              <div className="flex h-10 w-5 items-start justify-center rounded-full border border-foreground/15 p-1">
                <motion.span
                  className="block h-1.5 w-1 rounded-full bg-foreground/60"
                  animate={{ y: [0, 10, 0], opacity: [0.9, 0.3, 0.9] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </div>
          </motion.button>
        )}
      </div>
    </section>
  );
}

function HeroContent({ onNavigate }: { onNavigate: (id: string) => void }) {
  return (
    <>
      <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.14em] text-accent">
        AJAX CONSTRUCTION · MELBOURNE
      </p>
      <h1 className="text-balance text-4xl font-light leading-[1.02] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-[4.75rem]">
        {siteConfig.tagline}
      </h1>
      <p className="mt-6 max-w-xl text-base leading-relaxed text-muted/95 md:text-lg">
        {siteConfig.heroSubheading}
      </p>
      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button variant="outline" onClick={() => onNavigate("recent-work")}>
          View Work
        </Button>
        <Button variant="primary" onClick={() => onNavigate("contact")}>
          Request Quote
        </Button>
      </div>
    </>
  );
}
