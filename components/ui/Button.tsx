import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

const variantClasses = {
  primary:
    "border-transparent bg-[linear-gradient(90deg,#2563eb_0%,#60a5fa_100%)] text-white shadow-[0_10px_24px_rgba(37,99,235,0.28)] hover:brightness-105",
  ghost:
    "border-transparent bg-transparent text-muted hover:bg-surface hover:text-foreground",
  outline:
    "border-border bg-transparent text-foreground hover:border-accent hover:text-accent",
} as const;

const sizeClasses = {
  sm: "h-9 px-3 text-sm",
  md: "h-11 px-6 text-sm",
} as const;

type Variant = keyof typeof variantClasses;
type Size = keyof typeof sizeClasses;

function buttonClassName(
  variant: Variant = "primary",
  size: Size = "md",
  className?: string,
) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-md border font-semibold",
    "transition-[filter,colors] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50",
    "disabled:pointer-events-none disabled:opacity-50",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );
}

type ButtonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  href?: string;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export function Button({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  const classes = buttonClassName(variant, size, className);

  if (href) {
    const isExternal = /^https?:\/\//i.test(href);

    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
