"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download, Mail, MapPin, Sparkles } from "lucide-react";
import Image from "next/image";
import { SocialIcon } from "./social-icon";
import { isRealLink } from "@/lib/utils";
import type { Profile, SocialLink } from "@/lib/types";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] } },
};

export function Hero({
  profile,
  socials,
}: {
  profile: Profile;
  socials: SocialLink[];
}) {
  const [primaryRole] = profile.title.split("·");

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-16"
    >
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 -z-10 hero-glow" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid bg-grid-light" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-background to-transparent" />

      <div className="container-page grid items-center gap-12 py-16 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.div variants={item}>
            <span className="eyebrow">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              Available for impactful work
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            <span className="block">Hi, I&apos;m</span>
            <span className="animate-gradient-text">
              {profile.name.split(" ")[0]} {profile.name.split(" ").slice(1).join(" ")}
            </span>
          </motion.h1>

          <motion.p variants={item} className="mt-5">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-green-500/40 bg-green-500/10 px-4 py-1.5 font-mono text-sm font-semibold text-green-600 dark:text-green-400 sm:text-base">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
              </span>
              {primaryRole?.trim()}
            </span>
          </motion.p>

          <motion.p
            variants={item}
            className="mt-4 max-w-xl text-lg leading-relaxed text-foreground/90"
          >
            {profile.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            {profile.location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-accent" /> {profile.location}
              </span>
            )}
          </motion.div>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary">
              View Projects <ArrowDown className="h-4 w-4" />
            </a>
            {isRealLink(profile.resume_url) && (
              <a
                href={profile.resume_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <Download className="h-4 w-4" /> Resume
              </a>
            )}
            <a href="#contact" className="btn-ghost">
              <Mail className="h-4 w-4" /> Contact
            </a>
          </motion.div>

          {/* Social row */}
          <motion.div variants={item} className="mt-8 flex items-center gap-2">
            {socials
              .filter((s) => isRealLink(s.url))
              .map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card/50 text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:text-foreground"
                >
                  <SocialIcon icon={s.icon} label={s.label} className="h-4 w-4" />
                </a>
              ))}
          </motion.div>
        </motion.div>

        {/* Right: portrait + code card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="relative mx-auto hidden w-full max-w-sm lg:block"
        >
          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-accent-gradient opacity-20 blur-2xl" />
            <div className="glass overflow-hidden p-2 shadow-card">
              {profile.photo_url ? (
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                  <Image
                    src={profile.photo_url}
                    alt={profile.name}
                    fill
                    sizes="(max-width: 1024px) 0px, 384px"
                    className="object-cover"
                    priority
                  />
                </div>
              ) : (
                <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-muted to-background">
                  <span className="font-display text-7xl font-bold text-accent/30">
                    {profile.name
                      .split(" ")
                      .map((w) => w[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                </div>
              )}
            </div>

            {/* Floating code snippet */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="glass absolute -bottom-6 -left-8 w-64 p-4 shadow-card"
            >
              <div className="mb-2 flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
              </div>
              <pre className="font-mono text-[11px] leading-relaxed text-muted-foreground">
                <span className="text-accent">const</span> engineer = {"{"}
                {"\n"}  focus: <span className="text-accent2">&apos;WMS&apos;</span>,
                {"\n"}  stack: [<span className="text-accent2">&apos;Angular, Ionic, Django&apos;</span>],
                {"\n"}  shipping: <span className="text-accent">true</span>,
                {"\n"}
                {"}"}
              </pre>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="grid h-10 w-6 place-items-start rounded-full border border-border p-1.5"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        </motion.span>
      </motion.a>
    </section>
  );
}
