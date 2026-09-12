"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  projectFilters,
  projects,
  type Project,
  type ProjectCategory,
} from "@/lib/data/projects";
import { cn } from "@/lib/utils";

const MAX_TECH = 5;

function ProjectCard({ project }: { project: Project }) {
  const visibleTech = project.tech.slice(0, MAX_TECH);
  const extraTech = project.tech.length - visibleTech.length;

  return (
    <article className="group overflow-hidden rounded-xl border border-border bg-white shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-shadow hover:shadow-[0_12px_36px_rgba(37,99,235,0.12)]">
      <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={`${project.title} cover`}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {project.status ? (
          <span className="absolute left-3 top-3 z-10 rounded-md bg-white/95 px-2 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-foreground shadow-sm">
            {project.status}
          </span>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 p-4 sm:p-5">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-mono text-[11px] text-muted">{project.period}</p>
            <Badge tone="muted" className="px-2 py-0.5 capitalize tracking-normal">
              {project.category}
            </Badge>
          </div>
          <h3 className="font-display text-lg font-bold leading-snug text-foreground sm:text-xl">
            {project.title}
          </h3>
        </div>

        <p className="line-clamp-2 font-sans text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {visibleTech.map((item) => (
            <Badge
              key={item}
              tone="muted"
              className="px-2 py-0.5 normal-case tracking-normal"
            >
              {item}
            </Badge>
          ))}
          {extraTech > 0 ? (
            <Badge tone="muted" className="px-2 py-0.5 normal-case tracking-normal">
              +{extraTech}
            </Badge>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1 font-sans text-sm font-semibold text-accent transition-opacity hover:opacity-80"
          >
            View on GitHub
            <ArrowUpRight className="size-3.5" aria-hidden />
          </a>
          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-1 font-sans text-sm font-semibold text-foreground transition-opacity hover:opacity-70"
            >
              <Play className="size-3.5" aria-hidden />
              Watch demo
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function ProjectsBento() {
  const [active, setActive] = useState<"all" | ProjectCategory>("all");

  const filtered = useMemo(() => {
    if (active === "all") return projects;
    return projects.filter((project) => project.category === active);
  }, [active]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 border-t border-border bg-background px-6 py-20 lg:px-10 lg:py-28"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
        <SectionHeading
          eyebrow="Projects"
          title="Recent work"
          description="Full-stack, mobile, and AI systems — filter by University, Business, Personal, or Hackathon."
        />

        <div
          role="tablist"
          aria-label="Project categories"
          className="flex flex-wrap gap-2"
        >
          {projectFilters.map((filter) => {
            const isActive = active === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(filter.id)}
                className={cn(
                  "rounded-full border px-4 py-2 font-sans text-xs font-semibold uppercase tracking-[0.12em] transition-colors",
                  isActive
                    ? "border-accent bg-accent text-white"
                    : "border-border bg-white text-muted hover:border-accent/40 hover:text-foreground",
                )}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {filtered.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-dashed border-border bg-surface/60 px-6 py-10 text-center font-sans text-sm text-muted">
            No projects in this category yet. Add more in{" "}
            <span className="font-mono text-foreground">lib/data/projects.ts</span>
            .
          </p>
        )}
      </div>
    </section>
  );
}
