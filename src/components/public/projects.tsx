"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Github, ExternalLink, Folder, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { cn, isRealLink } from "@/lib/utils";
import type { Project } from "@/lib/types";

/** All screenshots for a project: images[] when present, else the legacy single image_url. */
function projectImages(project: Project): string[] {
  if (project.images?.length) return project.images;
  return project.image_url ? [project.image_url] : [];
}

function ProjectGallery({ images, title }: { images: string[]; title: string }) {
  const [i, setI] = useState(0);
  const go = (delta: number) => setI((prev) => (prev + delta + images.length) % images.length);

  return (
    <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-muted to-background">
      {images.map((src, idx) => (
        <Image
          key={src}
          src={src}
          alt={images.length > 1 ? `${title} — screenshot ${idx + 1}` : title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className={cn(
            "object-cover transition-opacity duration-500",
            idx === i ? "opacity-100" : "opacity-0"
          )}
        />
      ))}
      {images.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous image"
            onClick={() => go(-1)}
            className="absolute left-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-background/70 text-foreground backdrop-blur transition-colors hover:bg-background"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={() => go(1)}
            className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-background/70 text-foreground backdrop-blur transition-colors hover:bg-background"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5">
            {images.map((src, idx) => (
              <button
                key={src}
                type="button"
                aria-label={`Go to image ${idx + 1}`}
                onClick={() => setI(idx)}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  idx === i ? "w-4 bg-accent" : "w-1.5 bg-background/70 hover:bg-background"
                )}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex items-center gap-2">
      {isRealLink(project.source_url) && (
        <a
          href={project.source_url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} source code`}
          className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card/60 text-muted-foreground transition-colors hover:border-accent/60 hover:text-foreground"
        >
          <Github className="h-4 w-4" />
        </a>
      )}
      {isRealLink(project.demo_url) && (
        <a
          href={project.demo_url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} live demo`}
          className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card/60 text-muted-foreground transition-colors hover:border-accent/60 hover:text-foreground"
        >
          <ExternalLink className="h-4 w-4" />
        </a>
      )}
    </div>
  );
}

function TechTags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((t) => (
        <span key={t} className="tag">
          {t}
        </span>
      ))}
    </div>
  );
}

function FeaturedCard({ project, index }: { project: Project; index: number }) {
  const images = projectImages(project);
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="glass group relative flex flex-col overflow-hidden transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-glow"
    >
      <div className="relative">
        {images.length > 0 ? (
          <ProjectGallery images={images} title={project.title} />
        ) : (
          <div className="flex aspect-[16/9] items-center justify-center bg-gradient-to-br from-muted to-background">
            <Folder className="h-12 w-12 text-accent/25" />
          </div>
        )}
        <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-background/80 px-2.5 py-1 text-xs font-medium text-accent backdrop-blur">
          <Star className="h-3 w-3 fill-accent" /> Featured
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-semibold">{project.title}</h3>
          <ProjectLinks project={project} />
        </div>
        <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>
        <TechTags tags={project.tech_tags} />
      </div>
    </motion.article>
  );
}

function CompactCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      className="glass group flex flex-col gap-3 p-5 transition-all hover:-translate-y-1 hover:border-accent/40"
    >
      <div className="flex items-start justify-between gap-2">
        <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent/10 text-accent">
          <Folder className="h-5 w-5" />
        </span>
        <ProjectLinks project={project} />
      </div>
      <h3 className="font-display text-base font-semibold">{project.title}</h3>
      <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
        {project.description}
      </p>
      <TechTags tags={project.tech_tags} />
    </motion.article>
  );
}

export function Projects({ projects }: { projects: Project[] }) {
  const sorted = [...projects].sort((a, b) => a.sort_order - b.sort_order);
  const featured = sorted.filter((p) => p.featured);
  const rest = sorted.filter((p) => !p.featured);

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title={<>Things I&apos;ve built</>}
      description="A mix of production-grade side projects and experiments — from AI chat apps to full e-commerce and streaming platforms."
    >
      {featured.length > 0 && (
        <div className={cn("grid gap-6", featured.length >= 3 ? "lg:grid-cols-3" : "sm:grid-cols-2")}>
          {featured.map((p, i) => (
            <FeaturedCard key={p.id} project={p} index={i} />
          ))}
        </div>
      )}

      {rest.length > 0 && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p, i) => (
            <CompactCard key={p.id} project={p} index={i} />
          ))}
        </div>
      )}
    </Section>
  );
}
