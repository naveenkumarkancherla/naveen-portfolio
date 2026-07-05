import { createClient } from "./supabase/server";
import { isSupabaseConfigured } from "./supabase/env";
import { fallbackData } from "./fallback";
import type {
  Achievement,
  Certification,
  Education,
  Experience,
  PortfolioData,
  Profile,
  Project,
  Skill,
  SocialLink,
} from "./types";

// Normalize a DB experience row (bullets can be jsonb) into our type.
function normalizeExperience(row: any): Experience {
  let bullets: string[] = [];
  if (Array.isArray(row.bullets)) bullets = row.bullets as string[];
  else if (typeof row.bullets === "string") {
    try {
      const parsed = JSON.parse(row.bullets);
      if (Array.isArray(parsed)) bullets = parsed;
    } catch {
      bullets = [];
    }
  }
  return { ...row, bullets };
}

/**
 * Loads all portfolio content for the public site.
 * Uses Supabase when configured; otherwise returns bundled fallback content so
 * the site always renders. Any query error also falls back gracefully.
 */
export async function getPortfolioData(): Promise<PortfolioData> {
  if (!isSupabaseConfigured) return fallbackData;

  try {
    const supabase = createClient();

    const [
      profileRes,
      skillsRes,
      experienceRes,
      projectsRes,
      achievementsRes,
      certificationsRes,
      educationRes,
      socialsRes,
    ] = await Promise.all([
      supabase.from("profile").select("*").limit(1).maybeSingle(),
      supabase.from("skills").select("*").order("category").order("sort_order"),
      supabase.from("experience").select("*").order("sort_order"),
      supabase.from("projects").select("*").order("sort_order"),
      supabase.from("achievements").select("*").order("sort_order"),
      supabase.from("certifications").select("*").order("sort_order"),
      supabase.from("education").select("*").order("sort_order"),
      supabase.from("social_links").select("*").order("sort_order"),
    ]);

    const profile = (profileRes.data as Profile | null) ?? fallbackData.profile;

    return {
      profile,
      skills: (skillsRes.data as Skill[] | null) ?? fallbackData.skills,
      experience:
        (experienceRes.data as any[] | null)?.map(normalizeExperience) ??
        fallbackData.experience,
      projects: (projectsRes.data as Project[] | null) ?? fallbackData.projects,
      achievements:
        (achievementsRes.data as Achievement[] | null) ?? fallbackData.achievements,
      certifications:
        (certificationsRes.data as Certification[] | null) ??
        fallbackData.certifications,
      education: (educationRes.data as Education[] | null) ?? fallbackData.education,
      socials: (socialsRes.data as SocialLink[] | null) ?? fallbackData.socials,
    };
  } catch {
    return fallbackData;
  }
}
