import { Award, BadgeCheck, ExternalLink, Trophy } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { isRealLink } from "@/lib/utils";
import type { Achievement, Certification } from "@/lib/types";

export function Achievements({
  achievements,
  certifications,
}: {
  achievements: Achievement[];
  certifications: Certification[];
}) {
  const ach = [...achievements].sort((a, b) => a.sort_order - b.sort_order);
  const certs = [...certifications].sort((a, b) => a.sort_order - b.sort_order);

  return (
    <Section
      id="achievements"
      eyebrow="Recognition"
      title={<>Achievements &amp; Certifications</>}
      description="Honors earned along the way and the credentials backing my work."
    >
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Achievements */}
        <div>
          <h3 className="mb-5 flex items-center gap-2 font-display text-lg font-semibold">
            <Trophy className="h-5 w-5 text-accent" /> Achievements
          </h3>
          <div className="space-y-4">
            {ach.map((a, i) => (
              <Reveal key={a.id} delay={i}>
                <div className="glass flex gap-4 p-5 transition-colors hover:border-accent/40">
                  <span className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-lg bg-accent/10 text-accent">
                    <Award className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-semibold text-foreground">{a.title}</h4>
                      {a.year && (
                        <span className="tag font-mono text-[10px]">{a.year}</span>
                      )}
                    </div>
                    {a.description && (
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {a.description}
                      </p>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h3 className="mb-5 flex items-center gap-2 font-display text-lg font-semibold">
            <BadgeCheck className="h-5 w-5 text-accent" /> Certifications
          </h3>
          <div className="space-y-4">
            {certs.map((c, i) => (
              <Reveal key={c.id} delay={i}>
                <div className="glass flex items-center justify-between gap-4 p-5 transition-colors hover:border-accent/40">
                  <div className="flex items-center gap-4">
                    <span className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-lg bg-accent2/10 text-accent2">
                      <BadgeCheck className="h-5 w-5" />
                    </span>
                    <div>
                      <h4 className="font-semibold text-foreground">{c.title}</h4>
                      {c.issuer_year && (
                        <p className="text-sm text-muted-foreground">{c.issuer_year}</p>
                      )}
                    </div>
                  </div>
                  {isRealLink(c.url) && (
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${c.title} credential`}
                      className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-accent/60 hover:text-foreground"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
