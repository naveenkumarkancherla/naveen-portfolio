import Image from "next/image";
import { Building2, MapPin } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { dateRange } from "@/lib/utils";
import type { Experience as ExperienceType } from "@/lib/types";

function TimelineItem({ item, index }: { item: ExperienceType; index: number }) {
  const isCurrent = !item.end_date || item.end_date.trim() === "";
  return (
    <Reveal delay={index} className="relative pl-10 sm:pl-14">
      {/* Node */}
      <span className="absolute left-0 top-1.5 grid h-8 w-8 place-items-center rounded-full border border-border bg-card sm:h-10 sm:w-10">
        {item.logo_url ? (
          <Image
            src={item.logo_url}
            alt={item.company}
            width={24}
            height={24}
            className="rounded-full object-contain"
          />
        ) : (
          <Building2 className="h-4 w-4 text-accent" />
        )}
        {isCurrent && (
          <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent2 opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-accent2" />
          </span>
        )}
      </span>

      <div className="glass p-5 transition-colors hover:border-accent/40 sm:p-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="font-display text-lg font-semibold text-foreground">
              {item.role}
            </h3>
            <p className="text-accent">{item.company}</p>
          </div>
          <div className="text-sm text-muted-foreground sm:text-right">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/50 px-2.5 py-1 font-mono text-xs">
              {dateRange(item.start_date, item.end_date)}
            </span>
          </div>
        </div>

        {(item.location || item.work_type) && (
          <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            {item.location && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" /> {item.location}
              </span>
            )}
            {item.work_type && <span className="tag">{item.work_type}</span>}
          </p>
        )}

        {item.bullets.length > 0 && (
          <ul className="mt-4 space-y-2">
            {item.bullets.map((b, i) => (
              <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent-gradient" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Reveal>
  );
}

export function Experience({ items }: { items: ExperienceType[] }) {
  const sorted = [...items].sort((a, b) => a.sort_order - b.sort_order);
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title={<>Where I&apos;ve made an impact</>}
      description="Building and scaling the Shipsy Warehouse Management System, from intern to L1."
    >
      <div className="relative space-y-8">
        {/* Vertical line */}
        <span className="absolute left-4 top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-accent/60 via-border to-transparent sm:left-5" />
        {sorted.map((item, i) => (
          <TimelineItem key={item.id} item={item} index={i} />
        ))}
      </div>
    </Section>
  );
}
