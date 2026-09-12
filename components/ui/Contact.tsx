"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUp,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { brand } from "@/lib/data/nav";
import { contact, footerSocials } from "@/lib/data/contact";
import { profile } from "@/lib/data/profile";
import { cn } from "@/lib/utils";

const channels = [
  {
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
    icon: Mail,
  },
  {
    label: "Phone",
    value: contact.phone,
    href: contact.phoneHref,
    icon: Phone,
  },
  {
    label: "Location",
    value: contact.location,
    href: undefined,
    icon: MapPin,
  },
] as const;

const fieldClassName =
  "w-full rounded-md border border-border bg-white px-3 py-3 font-sans text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/20";

export function Contact() {
  const year = new Date().getFullYear();
  const [result, setResult] = useState("");
  const [sending, setSending] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setResult("Contact form is not configured yet.");
      return;
    }

    setSending(true);
    setResult("Sending...");

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", accessKey);
    formData.append("subject", "Portfolio contact — Kajanthan");
    formData.append("from_name", "Portfolio Contact Form");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = (await response.json()) as {
        success: boolean;
        message?: string;
      };

      if (data.success) {
        setResult("Message sent successfully. I'll get back to you soon.");
        form.reset();
      } else {
        setResult(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setResult("Network error. Please email me directly instead.");
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="scroll-mt-24 border-t border-border bg-background px-6 py-20 lg:px-10 lg:py-28"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-12">
          <SectionHeading
            eyebrow="Contact"
            title={contact.headline}
            description={contact.description}
          />

          <div className="grid gap-6 lg:grid-cols-[1.35fr_0.85fr]">
            <GlassPanel className="p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-foreground">
                Send a message
              </h3>
              <p className="mt-2 font-sans text-sm text-muted">
                Use the form below for opportunities, collaborations, or
                questions about my work.
              </p>

              <form className="mt-6 space-y-4" onSubmit={onSubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block space-y-1.5">
                    <span className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                      Name
                    </span>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Your name"
                      className={fieldClassName}
                      autoComplete="name"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                      Email
                    </span>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="you@example.com"
                      className={fieldClassName}
                      autoComplete="email"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                    Message
                  </span>
                  <textarea
                    name="message"
                    required
                    rows={6}
                    placeholder="Tell me about the role or project..."
                    className={cn(fieldClassName, "resize-y")}
                  />
                </label>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button type="submit" disabled={sending}>
                    {sending ? "Sending..." : "Submit now"}
                    <ArrowRight className="size-4" aria-hidden />
                  </Button>
                  {result ? (
                    <p
                      className={cn(
                        "font-sans text-sm",
                        result.includes("successfully")
                          ? "text-emerald-600"
                          : "text-muted",
                      )}
                      role="status"
                    >
                      {result}
                    </p>
                  ) : null}
                </div>
              </form>
            </GlassPanel>

            <GlassPanel className="flex flex-col gap-6 p-6 sm:p-8">
              <p className="font-sans text-sm font-semibold uppercase tracking-[0.14em] text-accent">
                {profile.availability}
              </p>

              <ul className="space-y-5">
                {channels.map((channel) => {
                  const Icon = channel.icon;
                  const content = (
                    <>
                      <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                        <Icon className="size-4" aria-hidden />
                      </span>
                      <span>
                        <span className="block font-sans text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                          {channel.label}
                        </span>
                        <span className="mt-1 block font-sans text-sm font-medium text-foreground">
                          {channel.value}
                        </span>
                      </span>
                    </>
                  );

                  return (
                    <li key={channel.label}>
                      {channel.href ? (
                        <a
                          href={channel.href}
                          className="flex items-start gap-3 transition-opacity hover:opacity-80"
                        >
                          {content}
                        </a>
                      ) : (
                        <div className="flex items-start gap-3">{content}</div>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-auto flex gap-2 border-t border-border pt-5">
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-white text-foreground transition-all duration-200 hover:border-black hover:bg-black hover:text-white hover:shadow-sm"
                >
                  <Github className="size-4" aria-hidden />
                </a>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-white text-foreground transition-all duration-200 hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white hover:shadow-sm"
                >
                  <Linkedin className="size-4" aria-hidden />
                </a>
              </div>
            </GlassPanel>
          </div>
        </div>
      </section>

      <footer className="bg-[#0B1220] px-6 py-14 text-white lg:px-10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div className="max-w-lg space-y-4">
            <a
              href={brand.href}
              className="font-display text-2xl font-bold tracking-tight text-white"
            >
              {brand.name}
              <span className="text-red-500">.</span>
            </a>
            <p className="font-sans text-sm leading-relaxed text-slate-400">
              This website is operated and maintained by {profile.name}. The
              information provided by the content on this site is personal and
              educational only.
            </p>
            <p className="font-sans text-xs text-slate-500">
              Copyright © {year} — {profile.name}
            </p>
          </div>

          <div>
            <p className="font-display text-2xl font-bold tracking-tight text-white">
              Follow Me
            </p>
            <p className="mt-2 font-sans text-sm text-slate-400">
              Let us be social
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {footerSocials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target={social.href !== "#" ? "_blank" : undefined}
                  rel={social.href !== "#" ? "noopener noreferrer" : undefined}
                  aria-label={social.label}
                  className="inline-flex size-14 items-center justify-center transition-transform hover:scale-110 sm:size-16"
                  onClick={(event) => {
                    if (social.href === "#") event.preventDefault();
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={social.icon}
                    alt=""
                    className="size-full object-contain"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={cn(
          "fixed bottom-6 right-6 z-50 inline-flex size-11 items-center justify-center rounded-full bg-accent text-white shadow-lg transition-all",
          showTop
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0",
        )}
      >
        <ArrowUp className="size-5" aria-hidden />
      </button>
    </>
  );
}
