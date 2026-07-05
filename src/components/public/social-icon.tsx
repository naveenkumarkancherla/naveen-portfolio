import {
  Github,
  Linkedin,
  Code,
  Code2,
  Mail,
  Globe,
  Twitter,
  Instagram,
  ExternalLink,
  type LucideIcon,
} from "lucide-react";

// Map a stored icon key (or link label) to a lucide icon.
const ICONS: Record<string, LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  code: Code, // LeetCode
  "code-2": Code2, // GeeksforGeeks
  leetcode: Code,
  geeksforgeeks: Code2,
  mail: Mail,
  email: Mail,
  globe: Globe,
  portfolio: Globe,
  website: Globe,
  twitter: Twitter,
  x: Twitter,
  instagram: Instagram,
};

export function SocialIcon({
  icon,
  label,
  className,
}: {
  icon?: string | null;
  label?: string;
  className?: string;
}) {
  const key = (icon || label || "").toLowerCase().replace(/\s+/g, "");
  const Icon = ICONS[key] ?? ICONS[(icon || "").toLowerCase()] ?? ExternalLink;
  return <Icon className={className} aria-hidden />;
}
