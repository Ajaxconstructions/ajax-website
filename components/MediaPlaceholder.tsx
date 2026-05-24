"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { MediaFallback } from "@/components/ui/MediaFallback";
import { cn } from "@/lib/utils";
import type { SelectedWorkMedia } from "@/content/selected-work";
import { SafeImage } from "@/components/ui/SafeImage";

type MediaPlaceholderProps = {
  media: SelectedWorkMedia;
  className?: string;
  priority?: boolean;
  playOnHover?: boolean;
  playWhenVisible?: boolean;
};

export function MediaPlaceholder({
  media,
  className,
  priority = false,
  playOnHover = false,
  playWhenVisible = true,
}: MediaPlaceholderProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (media.type !== "video" || !playWhenVisible) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.35 }
    );

    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [media.type, playWhenVisible]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || media.type !== "video" || videoFailed) return;

    const shouldPlay =
      !prefersReducedMotion &&
      (playWhenVisible ? isVisible : true) &&
      (playOnHover ? isHovered : true);

    if (shouldPlay) {
      video.play().catch(() => setVideoFailed(true));
    } else {
      video.pause();
    }
  }, [
    isVisible,
    isHovered,
    media.type,
    playOnHover,
    playWhenVisible,
    prefersReducedMotion,
    videoFailed,
  ]);

  const showVideo =
    media.type === "video" && !videoFailed && !prefersReducedMotion;

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative h-full w-full overflow-hidden bg-elevated",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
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
          <source src={media.src} type="video/mp4" />
        </video>
      ) : media.type === "image" ? (
        <SafeImage
          src={media.src}
          alt={media.alt}
          priority={priority}
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      ) : null}
    </div>
  );
}
