import { About } from "@/components/ui/About";
import { Contact } from "@/components/ui/Contact";
import { HeroOverlay } from "@/components/ui/HeroOverlay";
import { Navbar } from "@/components/ui/Navbar";
import { ProjectsBento } from "@/components/ui/ProjectsBento";
import { SkillsGrid } from "@/components/ui/SkillsGrid";
import { SkillsMarquee } from "@/components/ui/SkillsMarquee";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="relative bg-background">
        <div className="relative min-h-screen overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              backgroundImage: [
                "radial-gradient(circle at 32% 58%, transparent 0 18%, rgba(0,0,0,0.035) 18.5%, transparent 19%)",
                "radial-gradient(circle at 32% 58%, transparent 0 28%, rgba(0,0,0,0.03) 28.5%, transparent 29%)",
                "radial-gradient(circle at 32% 58%, transparent 0 40%, rgba(0,0,0,0.025) 40.5%, transparent 41%)",
                "radial-gradient(circle at 32% 58%, transparent 0 54%, rgba(0,0,0,0.02) 54.5%, transparent 55%)",
                "radial-gradient(circle at 32% 58%, transparent 0 70%, rgba(0,0,0,0.015) 70.5%, transparent 71%)",
              ].join(","),
            }}
          />
          <HeroOverlay />
        </div>

        <SkillsMarquee />
        <About />
        <ProjectsBento />
        <SkillsGrid />
        <Contact />
      </main>
    </>
  );
}
