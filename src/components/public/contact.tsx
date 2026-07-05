"use client";

import { useState, useTransition } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Section } from "@/components/ui/section";
import { SocialIcon } from "./social-icon";
import { isRealLink } from "@/lib/utils";
import { submitContact } from "@/app/actions/contact";
import type { Profile, SocialLink } from "@/lib/types";

export function Contact({
  profile,
  socials,
}: {
  profile: Profile;
  socials: SocialLink[];
}) {
  const [pending, startTransition] = useTransition();
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    startTransition(async () => {
      const res = await submitContact(formData);
      if (res.ok) {
        setSent(true);
        form.reset();
        toast.success("Message sent — I'll get back to you soon!");
      } else {
        toast.error(res.error ?? "Something went wrong.");
      }
    });
  }

  const contactItems = [
    profile.email && {
      icon: Mail,
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    profile.phone && {
      icon: Phone,
      label: "Phone",
      value: profile.phone,
      href: `tel:${profile.phone}`,
    },
    profile.location && {
      icon: MapPin,
      label: "Location",
      value: profile.location,
      href: null,
    },
  ].filter(Boolean) as {
    icon: typeof Mail;
    label: string;
    value: string;
    href: string | null;
  }[];

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={<>Let&apos;s build something great</>}
      description="Have a role, a project, or just want to say hi? My inbox is always open."
    >
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Left: contact details */}
        <div className="space-y-4">
          {contactItems.map((c) => {
            const inner = (
              <div className="glass flex items-center gap-4 p-5 transition-colors hover:border-accent/40">
                <span className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                  <c.icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">
                    {c.label}
                  </p>
                  <p className="truncate font-medium text-foreground">{c.value}</p>
                </div>
              </div>
            );
            return c.href ? (
              <a key={c.label} href={c.href} className="block">
                {inner}
              </a>
            ) : (
              <div key={c.label}>{inner}</div>
            );
          })}

          {socials.filter((s) => isRealLink(s.url)).length > 0 && (
            <div className="glass p-5">
              <p className="mb-3 text-xs uppercase tracking-wider text-muted-foreground">
                Find me online
              </p>
              <div className="flex flex-wrap gap-2">
                {socials
                  .filter((s) => isRealLink(s.url))
                  .map((s) => (
                    <a
                      key={s.id}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-3.5 py-2 text-sm text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:text-foreground"
                    >
                      <SocialIcon icon={s.icon} label={s.label} className="h-4 w-4" />
                      {s.label}
                    </a>
                  ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="glass p-6 sm:p-8"
        >
          {sent ? (
            <div className="flex flex-col items-center justify-center gap-4 py-10 text-center">
              <CheckCircle2 className="h-14 w-14 text-accent2" />
              <h3 className="font-display text-xl font-semibold">Message sent!</h3>
              <p className="max-w-sm text-sm text-muted-foreground">
                Thanks for reaching out. I&apos;ll get back to you as soon as I can.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="btn-outline mt-2"
              >
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              {/* Honeypot */}
              <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden
                className="hidden"
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="label">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    placeholder="Your name"
                    className="field"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="label">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="field"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="label">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me a bit about what you have in mind…"
                  className="field resize-none"
                />
              </div>
              <button type="submit" disabled={pending} className="btn-primary w-full">
                {pending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" /> Send message
                  </>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </Section>
  );
}
