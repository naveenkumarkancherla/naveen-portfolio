import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge conditional class names with Tailwind conflict resolution. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Human-friendly date range for experience entries. */
export function dateRange(start?: string | null, end?: string | null) {
  const s = (start ?? "").trim();
  const e = (end ?? "").trim();
  if (!s && !e) return "";
  return `${s || "—"} — ${e || "Present"}`;
}

/** Safe external link check (real URL, not a "#" placeholder). */
export function isRealLink(url?: string | null): url is string {
  if (!url) return false;
  const t = url.trim();
  return t.length > 0 && t !== "#";
}
