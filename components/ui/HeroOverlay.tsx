"use client";

import { useState } from "react";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { profile } from "@/lib/data/profile";

export function HeroOverlay() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-screen items-center px-6 pb-16 pt-28 lg:px-10"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-6">
        <div className="relative mx-auto flex w-full max-w-md items-end justify-center lg:mx-0 lg:max-w-none">
          {!imageFailed ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={profile.image}
              alt={profile.name}
              className="h-auto w-full max-w-[420px] object-contain object-bottom"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div className="flex aspect-[3/4] w-full max-w-[380px] flex-col items-center justify-center rounded-sm border border-dashed border-border bg-surface px-6 text-center">
              <p className="font-sans text-sm font-semibold text-foreground">
                Add your portrait
              </p>
              <p className="mt-2 font-sans text-xs leading-relaxed text-muted">
                Save your photo as{" "}
                <span className="font-mono text-foreground">
                  public/images/profile.png
                </span>
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-col items-start gap-5 lg:pl-4">
          <p className="font-sans text-sm font-extrabold uppercase tracking-[0.12em] text-foreground">
            {profile.eyebrow}
          </p>

          <h1 className="font-display text-4xl font-bold leading-[1.15] tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem]">
            <span className="block">{profile.firstName}</span>
            <span className="block">{profile.lastName}</span>
          </h1>

          <p className="max-w-md font-sans text-base leading-relaxed text-muted">
            {profile.bio}
          </p>

          <div className="mt-2 flex flex-wrap gap-3">
            <Button href={profile.cta.href}>
              {profile.cta.label}
              <ArrowRight className="size-4" aria-hidden />
            </Button>
            <a
              href={profile.resume.href}
              target="_blank"
              rel="noopener noreferrer"
              download="Ulakeswaran_Kajanthan_Resume.pdf"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-border bg-transparent px-6 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
            >
              {profile.resume.label}
              <Download className="size-4" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
