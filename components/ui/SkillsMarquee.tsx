"use client";

import { techTicker } from "@/lib/data/skills";

function TickerTrack({ ariaHidden }: { ariaHidden?: boolean }) {
  return (
    <ul
      className="flex shrink-0 items-center gap-8 pr-8"
      aria-hidden={ariaHidden || undefined}
    >
      {techTicker.map((name) => (
        <li key={name} className="flex shrink-0 items-center gap-8">
          <span className="whitespace-nowrap font-sans text-sm font-medium tracking-wide text-muted sm:text-[15px]">
            {name}
          </span>
          <span
            aria-hidden
            className="size-1.5 shrink-0 rounded-full bg-teal-500/70"
          />
        </li>
      ))}
    </ul>
  );
}

export function SkillsMarquee() {
  return (
    <section
      aria-label="Technologies"
      className="relative overflow-hidden border-y border-border bg-surface"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-surface to-transparent sm:w-20" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-surface to-transparent sm:w-20" />

      <div className="skills-marquee flex w-max items-center py-4 sm:py-5">
        <TickerTrack />
        <TickerTrack ariaHidden />
      </div>
    </section>
  );
}
