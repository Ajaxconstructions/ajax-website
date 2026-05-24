"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ReactNode, useRef, useEffect, useState } from "react";
import { EASE_PREMIUM } from "@/components/motion/motion-config";
import { MediaFallback } from "@/components/ui/MediaFallback";
import { SafeImage } from "@/components/ui/SafeImage";
import { cn } from "@/lib/utils";

type CinematicBlockProps = {
  image?: string;
  video?: string;
  alt?: string;
  heightClass?: string;
  children?: ReactNode;
  contentPosition?: "bottom" | "center" | "bottom-left";
  priority?: boolean;
  playVideo?: boolean;
  className?: string;
};

export function CinematicBlock({
  image,
  video,
  alt = "",
  heightClass = "h-[85svh] min-h-[520px] max-h-[920px]",
  children,
  contentPosition = "bottom",
  priority = false,
  playVideo = true,
  className,
}: CinematicBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const mediaScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.06, 1, 1.06]);

  useEffect(() => {
    if (!video || !playVideo || prefersReducedMotion || videoFailed) return;
    const el = videoRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => setVideoFailed(true));
        else el.pause();
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [video, playVideo, prefersReducedMotion, videoFailed]);

  const contentAlign =
    contentPosition === "center"
      ? "items-center justify-center text-center"
      : contentPosition === "bottom-left"
        ? "items-end justify-start"
        : "items-end justify-start";

  const showVideo = video && !videoFailed && !prefersReducedMotion && playVideo;

  return (
    <div
      ref={ref}
      className={cn("relative w-full overflow-hidden", heightClass, className)}
    >
      <div className="absolute inset-0 overflow-hidden">
        {prefersReducedMotion ? (
          <div className="absolute inset-0">
            <MediaFallback />
            {image && !video && (
              <SafeImage src={image} alt={alt} priority={priority} sizes="100vw" />
            )}
          </div>
        ) : (
          <motion.div
            className="absolute inset-0 will-change-transform"
            style={{ y: mediaY, scale: mediaScale }}
          >
            <MediaFallback />
            {showVideo ? (
              <video
                ref={videoRef}
                className="absolute inset-0 h-full w-full object-cover object-center"
                muted
                loop
                playsInline
                autoPlay
                preload="metadata"
                onError={() => setVideoFailed(true)}
              >
                <source src={video} type="video/mp4" />
              </video>
            ) : image ? (
              <SafeImage
                src={image}
                alt={alt}
                priority={priority}
                sizes="100vw"
              />
            ) : null}
          </motion.div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-background/15" />
        <div className="absolute inset-0 bg-black/35" />
      </div>

      {children && (
        <div
          className={cn(
            "relative z-10 flex h-full px-6 pb-14 pt-24 md:px-12 md:pb-16 lg:px-16",
            contentAlign
          )}
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.9, ease: EASE_PREMIUM }}
            className="max-w-3xl"
          >
            {children}
          </motion.div>
        </div>
      )}
    </div>
  );
}

export function SectionIntro({
  label,
  title,
  description,
  className,
}: {
  label: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("px-6 pb-16 pt-28 md:px-12 md:pb-20 md:pt-36 lg:px-16", className)}>
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.85, ease: EASE_PREMIUM }}
        className="container-wide max-w-3xl"
      >
        <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.14em] text-accent">
          {label}
        </p>
        <h2 className="text-balance text-3xl font-light tracking-tight text-foreground md:text-5xl lg:text-6xl">
          {title}
        </h2>
        {description && (
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            {description}
          </p>
        )}
      </motion.div>
    </div>
  );
}
