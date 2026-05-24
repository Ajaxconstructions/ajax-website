import { cn } from "@/lib/utils";

type MediaFallbackProps = {
  className?: string;
};

export function MediaFallback({ className }: MediaFallbackProps) {
  return (
    <div
      className={cn(
        "absolute inset-0 bg-gradient-to-br from-charcoal via-elevated to-background",
        className
      )}
      aria-hidden
    />
  );
}
