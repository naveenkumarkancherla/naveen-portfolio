"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  User,
  Code2,
  Briefcase,
  FolderKanban,
  Trophy,
  BadgeCheck,
  GraduationCap,
  Link2,
  Inbox,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { ThemeToggle } from "@/components/theme-toggle";
import { CrudSection } from "./crud-section";
import { ProfileForm } from "./profile-form";
import { MessagesView } from "./messages-view";
import { ENTITIES } from "./entities";
import { cn } from "@/lib/utils";

type TabId =
  | "profile"
  | "skills"
  | "experience"
  | "projects"
  | "achievements"
  | "certifications"
  | "education"
  | "social_links"
  | "messages";

const TABS: { id: TabId; label: string; icon: typeof User }[] = [
  { id: "profile", label: "Profile", icon: User },
  { id: "skills", label: "Skills", icon: Code2 },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "achievements", label: "Achievements", icon: Trophy },
  { id: "certifications", label: "Certifications", icon: BadgeCheck },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "social_links", label: "Links", icon: Link2 },
  { id: "messages", label: "Messages", icon: Inbox },
];

export function AdminDashboard({ email }: { email: string }) {
  const [tab, setTab] = useState<TabId>("profile");
  const [navOpen, setNavOpen] = useState(false);
  const router = useRouter();

  async function logout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    toast.success("Signed out");
    router.replace("/admin/login");
    router.refresh();
  }

  function renderContent() {
    switch (tab) {
      case "profile":
        return <ProfileForm />;
      case "messages":
        return <MessagesView />;
      default:
        return <CrudSection config={ENTITIES[tab]} />;
    }
  }

  return (
    <div className="min-h-screen">
      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="flex h-16 items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setNavOpen((v) => !v)}
              className="grid h-9 w-9 place-items-center rounded-lg border border-border lg:hidden"
              aria-label="Toggle navigation"
            >
              {navOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <div>
              <p className="font-display text-sm font-bold leading-none">
                Portfolio Admin
              </p>
              <p className="hidden text-xs text-muted-foreground sm:block">{email}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline h-9 px-3 py-0 text-xs"
            >
              <ExternalLink className="h-3.5 w-3.5" /> View site
            </a>
            <ThemeToggle />
            <button onClick={logout} className="btn-ghost h-9 px-3 py-0 text-xs">
              <LogOut className="h-3.5 w-3.5" /> Logout
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl">
        {/* Sidebar */}
        <aside
          className={cn(
            "fixed inset-y-16 left-0 z-20 w-60 transform border-r border-border bg-background p-4 transition-transform lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:translate-x-0",
            navOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <nav className="space-y-1">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  setTab(t.id);
                  setNavOpen(false);
                }}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                  tab === t.id
                    ? "bg-accent/10 text-accent"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <t.icon className="h-4 w-4" />
                {t.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Overlay for mobile */}
        {navOpen && (
          <div
            className="fixed inset-0 z-10 bg-black/40 lg:hidden"
            onClick={() => setNavOpen(false)}
          />
        )}

        {/* Content */}
        <main className="w-full flex-1 px-4 py-8 sm:px-6 lg:px-10">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
