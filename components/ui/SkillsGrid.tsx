import type { IconType } from "react-icons";
import {
  SiDocker,
  SiFastapi,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTypescript,
} from "react-icons/si";
import { Badge } from "@/components/ui/Badge";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { coreStack, skillGroups } from "@/lib/data/skills";

const iconMap: Record<string, IconType> = {
  react: SiReact,
  next: SiNextdotjs,
  ts: SiTypescript,
  node: SiNodedotjs,
  fastapi: SiFastapi,
  docker: SiDocker,
  mongodb: SiMongodb,
  reactnative: SiReact,
};

export function SkillsGrid() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 border-t border-border bg-surface/60 px-6 py-20 lg:px-10 lg:py-28"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12">
        <SectionHeading
          eyebrow="Skills"
          title="Tools I ship with"
          description="Core stack first, then the broader languages, frameworks, and databases behind the work."
        />

        <GlassPanel className="p-5 sm:p-6">
          <h3 className="font-display text-xl font-bold text-foreground">
            Core stack
          </h3>
          <ul className="mt-5 flex flex-wrap gap-3 sm:gap-4">
            {coreStack.map((item) => {
              const Icon = iconMap[item.id];
              if (!Icon) return null;

              return (
                <li
                  key={item.id}
                  className="flex w-[4.5rem] flex-col items-center gap-2 sm:w-20"
                >
                  <span
                    className="flex size-14 items-center justify-center rounded-xl shadow-sm sm:size-16"
                    style={{ backgroundColor: item.bg }}
                    title={item.name}
                  >
                    <Icon
                      className="size-7 sm:size-8"
                      style={{ color: item.color }}
                      aria-hidden
                    />
                  </span>
                  <span className="text-center font-sans text-[11px] font-medium leading-tight text-muted">
                    {item.name}
                  </span>
                </li>
              );
            })}
          </ul>
        </GlassPanel>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <GlassPanel key={group.id} className="flex flex-col gap-4 p-5 sm:p-6">
              <h3 className="font-display text-xl font-bold text-foreground">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Badge
                    key={item}
                    tone="muted"
                    className="normal-case tracking-normal"
                  >
                    {item}
                  </Badge>
                ))}
              </div>
            </GlassPanel>
          ))}
        </div>
      </div>
    </section>
  );
}
