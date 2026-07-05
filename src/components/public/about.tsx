import { Languages, MapPin, Briefcase, GraduationCap } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import type { Profile } from "@/lib/types";

export function About({
  profile,
  yearsExperience,
  projectCount,
}: {
  profile: Profile;
  yearsExperience: string;
  projectCount: number;
}) {
  const stats = [
    { icon: Briefcase, label: "Experience", value: yearsExperience },
    { icon: GraduationCap, label: "B.Tech CGPA", value: "9.0" },
    { icon: MapPin, label: "Based in", value: "Bengaluru" },
    { icon: Languages, label: "Projects", value: `${projectCount}+` },
  ];

  return (
    <Section
      id="about"
      eyebrow="About"
      title={<>Engineer with a bias for <span className="gradient-text">clean, shipping code</span></>}
    >
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
            {profile.bio.split("\n").map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            {profile.languages.length > 0 && (
              <p className="flex flex-wrap items-center gap-2 pt-2">
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
                  <Languages className="h-4 w-4 text-accent" /> Languages:
                </span>
                {profile.languages.map((lang) => (
                  <span key={lang} className="tag">
                    {lang}
                  </span>
                ))}
              </p>
            )}
          </div>
        </Reveal>

        <Reveal delay={1}>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass group flex flex-col gap-2 p-5 transition-colors hover:border-accent/40"
              >
                <stat.icon className="h-5 w-5 text-accent" />
                <span className="font-display text-2xl font-bold">{stat.value}</span>
                <span className="text-xs uppercase tracking-wider text-muted-foreground">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
