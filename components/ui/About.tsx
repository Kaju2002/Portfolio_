import {
  Brain,
  Briefcase,
  Code2,
  ExternalLink,
  GraduationCap,
  MapPin,
  Server,
  Smartphone,
} from "lucide-react";
import { about } from "@/lib/data/about";
import { experience } from "@/lib/data/experience";
import { cn } from "@/lib/utils";

const focusIcons = {
  code: Code2,
  brain: Brain,
  mobile: Smartphone,
  server: Server,
} as const;

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 border-t border-border bg-background px-6 py-20 lg:px-10 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 xl:gap-20">
        {/* Left — About */}
        <div className="flex flex-col gap-8 lg:sticky lg:top-28 lg:self-start">
          <div className="space-y-4">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              {about.eyebrow}
            </p>
            <h2
              id="about-heading"
              className="font-display text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              {about.title}
            </h2>
            {about.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="font-sans text-base leading-relaxed text-muted"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            {about.focus.map((item) => {
              const Icon = focusIcons[item.icon as keyof typeof focusIcons] || Code2;
              return (
                <div
                  key={item.id}
                  className="group rounded-xl border border-border bg-surface/70 p-3.5 transition-all hover:border-accent/40 hover:bg-white hover:shadow-[0_4px_16px_rgba(37,99,235,0.06)]"
                >
                  <div className="flex items-center gap-2">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                      <Icon className="size-3.5" aria-hidden />
                    </span>
                    <p className="font-sans text-xs font-bold uppercase tracking-wider text-foreground">
                      {item.label}
                    </p>
                  </div>
                  <p className="mt-2 font-sans text-xs leading-snug text-muted">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="space-y-2 border-t border-border pt-5">
            <p className="font-sans text-sm font-medium text-accent">
              {about.availability}
            </p>
            <p className="inline-flex items-center gap-1.5 font-sans text-sm text-muted">
              <MapPin className="size-3.5 shrink-0" aria-hidden />
              {about.location}
            </p>
          </div>
        </div>

        {/* Right — Intern + Education */}
        <div id="experience" className="scroll-mt-28 space-y-4">
          <div className="mb-2 flex items-baseline justify-between gap-3">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-muted">
              Experience & education
            </p>
            <p className="font-mono text-[11px] text-muted">
              {experience.length} entries
            </p>
          </div>

          <ol className="relative space-y-4 before:absolute before:bottom-4 before:left-[19px] before:top-4 before:w-px before:bg-border">
            {experience.map((item) => {
              const Icon = item.type === "work" ? Briefcase : GraduationCap;
              const isWork = item.type === "work";

              return (
                <li key={item.id} className="relative pl-12">
                  <span
                    className={cn(
                      "absolute left-0 top-5 flex size-10 items-center justify-center rounded-full border bg-white shadow-sm",
                      isWork
                        ? "border-accent/25 text-accent"
                        : "border-border text-muted",
                    )}
                    aria-hidden
                  >
                    <Icon className="size-4" />
                  </span>

                  <article
                    className={cn(
                      "rounded-2xl border bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:p-6",
                      isWork ? "border-accent/20" : "border-border",
                    )}
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <p
                            className={cn(
                              "font-sans text-[11px] font-semibold uppercase tracking-[0.14em]",
                              isWork ? "text-accent" : "text-muted",
                            )}
                          >
                            {isWork ? "Internship" : "Education"}
                          </p>
                          {item.gpa ? (
                            <span className="inline-flex items-center rounded-md border border-accent/25 bg-accent/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-accent">
                              GPA {item.gpa}
                            </span>
                          ) : null}
                        </div>
                        <h3 className="font-display text-lg font-bold leading-snug text-foreground sm:text-xl">
                          {item.role}
                        </h3>
                        <p className="font-sans text-sm font-medium text-foreground">
                          {item.company}
                        </p>
                      </div>
                      <p className="shrink-0 font-mono text-xs text-muted sm:pt-1 sm:text-right">
                        {item.period}
                      </p>
                    </div>

                    <p className="mt-2 inline-flex items-center gap-1.5 font-sans text-xs text-muted">
                      <MapPin className="size-3 shrink-0" aria-hidden />
                      {item.location}
                    </p>

                    {item.productName && item.productUrl ? (
                      <a
                        href={item.productUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[#1a73e8] transition-opacity hover:opacity-80"
                      >
                        {item.productName}
                        <ExternalLink className="size-3.5" aria-hidden />
                      </a>
                    ) : null}

                    {item.summary ? (
                      <p className="mt-3 font-sans text-sm leading-relaxed text-muted">
                        {item.summary}
                      </p>
                    ) : null}

                    {item.highlights.length > 0 ? (
                      <ul className="mt-4 space-y-2 border-t border-border pt-4">
                        {item.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="relative pl-3.5 font-sans text-sm leading-relaxed text-muted before:absolute before:left-0 before:top-[0.55em] before:size-1.5 before:rounded-full before:bg-accent/70"
                          >
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
