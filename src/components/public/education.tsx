import { GraduationCap } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import type { Education as EducationType } from "@/lib/types";

export function Education({ items }: { items: EducationType[] }) {
  const sorted = [...items].sort((a, b) => a.sort_order - b.sort_order);
  return (
    <Section
      id="education"
      eyebrow="Education"
      title={<>Academic background</>}
    >
      <div className="grid gap-4">
        {sorted.map((edu, i) => (
          <Reveal key={edu.id} delay={i}>
            <div className="glass flex flex-col gap-3 p-5 transition-colors hover:border-accent/40 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-foreground">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-muted-foreground">{edu.institution}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 pl-14 sm:pl-0 sm:text-right">
                {edu.duration && (
                  <span className="font-mono text-xs text-muted-foreground">
                    {edu.duration}
                  </span>
                )}
                {edu.score && (
                  <span className="rounded-full bg-accent-gradient px-3 py-1 text-xs font-semibold text-white">
                    {edu.score}
                  </span>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
