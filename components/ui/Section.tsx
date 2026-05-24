import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SectionReveal, FadeUp } from "@/components/motion/FadeUp";

type SectionHeadingProps = {
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  label,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <FadeUp
      y={40}
      duration={0.9}
      className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}
    >
      <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.14em] text-accent">
        {label}
      </p>
      <h2 className="text-balance text-3xl font-light tracking-tight text-foreground md:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
        {title}
      </h2>
      {description && (
        <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">
          {description}
        </p>
      )}
    </FadeUp>
  );
}

export function Section({
  id,
  children,
  className,
  dark = false,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        "section-padding",
        dark ? "bg-background" : "bg-subtle/40",
        className
      )}
    >
      <SectionReveal>
        <div className="container-wide">{children}</div>
      </SectionReveal>
    </section>
  );
}
