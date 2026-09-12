import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: "accent" | "muted";
};

const toneClasses = {
  accent: "border-accent/30 bg-accent/10 text-accent",
  muted: "border-border bg-surface text-muted",
} as const;

export function Badge({
  className,
  tone = "accent",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1",
        "font-sans text-[11px] font-semibold uppercase tracking-[0.14em]",
        toneClasses[tone],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
