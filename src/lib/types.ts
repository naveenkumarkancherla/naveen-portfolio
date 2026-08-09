// Domain types mirroring the Supabase schema.

export type Profile = {
  id: string;
  name: string;
  title: string;
  tagline: string;
  bio: string;
  photo_url: string | null;
  resume_url: string | null;
  email: string | null;
  phone: string | null;
  location: string | null;
  languages: string[];
  updated_at?: string;
};

export type SkillCategory = "Languages" | "Frameworks" | "Technologies" | "Tools";

export type Skill = {
  id: string;
  category: string;
  name: string;
  proficiency: number;
  sort_order: number;
};

export type Experience = {
  id: string;
  company: string;
  role: string;
  start_date: string | null;
  end_date: string | null;
  location: string | null;
  work_type: string | null;
  bullets: string[];
  logo_url: string | null;
  sort_order: number;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  tech_tags: string[];
  source_url: string | null;
  demo_url: string | null;
  image_url: string | null;
  images?: string[]; // 0+ screenshots; >1 renders a carousel. image_url is the legacy single-image fallback.
  featured: boolean;
  sort_order: number;
};

export type Achievement = {
  id: string;
  title: string;
  year: string | null;
  description: string;
  sort_order: number;
};

export type Certification = {
  id: string;
  title: string;
  issuer_year: string | null;
  url: string | null;
  sort_order: number;
};

export type Education = {
  id: string;
  degree: string;
  institution: string;
  duration: string | null;
  score: string | null;
  sort_order: number;
};

export type SocialLink = {
  id: string;
  label: string;
  url: string;
  icon: string | null;
  sort_order: number;
};

export type Message = {
  id: string;
  name: string;
  email: string;
  message: string;
  is_read: boolean;
  created_at: string;
};

export type PortfolioData = {
  profile: Profile;
  skills: Skill[];
  experience: Experience[];
  projects: Project[];
  achievements: Achievement[];
  certifications: Certification[];
  education: Education[];
  socials: SocialLink[];
};
