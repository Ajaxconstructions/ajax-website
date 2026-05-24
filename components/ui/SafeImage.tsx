"use client";

import Image from "next/image";
import { useState } from "react";
import { MediaFallback } from "@/components/ui/MediaFallback";
import { cn } from "@/lib/utils";

type SafeImageProps = {
  src: string;
  alt: string;
  fill?: boolean;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

export function SafeImage({
  src,
  alt,
  fill = true,
  className,
  priority,
  sizes,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return <MediaFallback />;
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      priority={priority}
      sizes={sizes}
      className={cn("object-cover", className)}
      onError={() => setFailed(true)}
    />
  );
}
