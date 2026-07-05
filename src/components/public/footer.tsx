import { ArrowUp, Heart, Lock } from "lucide-react";
import { SocialIcon } from "./social-icon";
import { isRealLink } from "@/lib/utils";
import type { Profile, SocialLink } from "@/lib/types";

export function Footer({
  profile,
  socials,
}: {
  profile: Profile;
  socials: SocialLink[];
}) {
  const year = new Date().getFullYear(); // always current (re-evaluated on each render/revalidate)

  return (
    <footer className="border-t border-border py-12">
      <div className="container-page flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
        <div className="text-center sm:text-left">
          <a href="#top" className="font-display text-lg font-bold">
            {profile.name}
          </a>
          <p className="mt-1 text-sm text-muted-foreground">
            {profile.title.split("·")[0]?.trim()}
          </p>
        </div>

        <div className="flex items-center gap-2">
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
          <a
            href="#top"
            aria-label="Back to top"
            className="ml-1 grid h-10 w-10 place-items-center rounded-full bg-accent-gradient text-white shadow-glow transition-transform hover:-translate-y-0.5"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="container-page mt-8 flex flex-col items-center gap-3 border-t border-border pt-6 text-center text-xs text-muted-foreground sm:flex-row sm:justify-between sm:gap-1">
        <p>
          © {year} {profile.name}. All rights reserved.
        </p>
        <p className="inline-flex items-center gap-1.5">
          Built with <Heart className="h-3 w-3 fill-accent text-accent" /> using Next.js
          &amp; Supabase
        </p>
        <a
          href="/admin"
          className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 transition-colors hover:border-accent/60 hover:text-foreground"
        >
          <Lock className="h-3 w-3" /> Admin
        </a>
      </div>
    </footer>
  );
}
