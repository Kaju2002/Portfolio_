import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type GlassPanelProps = HTMLAttributes<HTMLDivElement> & {
  as?: "div" | "section" | "article";
};

export function GlassPanel({
  as: Comp = "div",
  className,
  children,
  ...props
}: GlassPanelProps) {
  return (
    <Comp
      className={cn(
        "rounded-xl border border-border bg-white/80 backdrop-blur-md",
        "shadow-[0_8px_30px_rgba(0,0,0,0.04)]",
        className,
      )}
      {...props}
    >
      {children}
    </Comp>
  );
}
