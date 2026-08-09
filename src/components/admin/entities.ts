// Declarative config that drives the generic admin CRUD UI.

export type FieldType =
  | "text"
  | "textarea"
  | "number"
  | "boolean"
  | "tags" // -> text[]
  | "list" // -> jsonb string[]
  | "image" // -> upload, stores public URL
  | "images" // -> multi-upload, stores text[] of public URLs
  | "url";

export type FieldDef = {
  key: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  required?: boolean;
  help?: string;
  colSpan?: 1 | 2;
  uploadFolder?: string; // for image fields
};

export type EntityConfig = {
  table: string;
  singular: string;
  plural: string;
  titleKey: string;
  subtitleKey?: string;
  fields: FieldDef[];
  orderBy?: string;
};

const SORT_FIELD: FieldDef = {
  key: "sort_order",
  label: "Sort order",
  type: "number",
  help: "Lower numbers appear first.",
  colSpan: 1,
};

export const ENTITIES: Record<string, EntityConfig> = {
  skills: {
    table: "skills",
    singular: "Skill",
    plural: "Skills",
    titleKey: "name",
    subtitleKey: "category",
    orderBy: "sort_order",
    fields: [
      { key: "name", label: "Name", type: "text", required: true, colSpan: 1 },
      {
        key: "category",
        label: "Category",
        type: "text",
        required: true,
        colSpan: 1,
        placeholder: "Languages / Frameworks / Technologies / Tools",
      },
      {
        key: "proficiency",
        label: "Proficiency (0–100)",
        type: "number",
        colSpan: 1,
      },
      SORT_FIELD,
    ],
  },

  experience: {
    table: "experience",
    singular: "Experience",
    plural: "Experience",
    titleKey: "role",
    subtitleKey: "company",
    orderBy: "sort_order",
    fields: [
      { key: "role", label: "Role", type: "text", required: true, colSpan: 1 },
      { key: "company", label: "Company", type: "text", required: true, colSpan: 1 },
      { key: "start_date", label: "Start date", type: "text", placeholder: "May 2024", colSpan: 1 },
      { key: "end_date", label: "End date", type: "text", placeholder: "Leave blank for Present", colSpan: 1 },
      { key: "location", label: "Location", type: "text", colSpan: 1 },
      { key: "work_type", label: "Work type", type: "text", placeholder: "On-site / Remote / Hybrid", colSpan: 1 },
      { key: "logo_url", label: "Company logo", type: "image", uploadFolder: "logos", colSpan: 2 },
      { key: "bullets", label: "Achievements", type: "list", help: "One bullet point per line.", colSpan: 2 },
      SORT_FIELD,
    ],
  },

  projects: {
    table: "projects",
    singular: "Project",
    plural: "Projects",
    titleKey: "title",
    subtitleKey: "description",
    orderBy: "sort_order",
    fields: [
      { key: "title", label: "Title", type: "text", required: true, colSpan: 2 },
      { key: "description", label: "Description", type: "textarea", colSpan: 2 },
      { key: "tech_tags", label: "Tech tags", type: "tags", help: "Comma-separated.", colSpan: 2 },
      { key: "source_url", label: "Source URL", type: "url", colSpan: 1 },
      { key: "demo_url", label: "Demo URL", type: "url", colSpan: 1 },
      { key: "images", label: "Screenshots", type: "images", uploadFolder: "projects", colSpan: 2, help: "Upload one or more. Two or more show as a carousel on the site." },
      { key: "featured", label: "Featured", type: "boolean", help: "Show as a large card.", colSpan: 1 },
      SORT_FIELD,
    ],
  },

  achievements: {
    table: "achievements",
    singular: "Achievement",
    plural: "Achievements",
    titleKey: "title",
    subtitleKey: "year",
    orderBy: "sort_order",
    fields: [
      { key: "title", label: "Title", type: "text", required: true, colSpan: 2 },
      { key: "year", label: "Year", type: "text", colSpan: 1 },
      { key: "description", label: "Description", type: "textarea", colSpan: 2 },
      SORT_FIELD,
    ],
  },

  certifications: {
    table: "certifications",
    singular: "Certification",
    plural: "Certifications",
    titleKey: "title",
    subtitleKey: "issuer_year",
    orderBy: "sort_order",
    fields: [
      { key: "title", label: "Title", type: "text", required: true, colSpan: 2 },
      { key: "issuer_year", label: "Issuer / Year", type: "text", colSpan: 1 },
      { key: "url", label: "Credential URL", type: "url", colSpan: 2 },
      SORT_FIELD,
    ],
  },

  education: {
    table: "education",
    singular: "Education",
    plural: "Education",
    titleKey: "degree",
    subtitleKey: "institution",
    orderBy: "sort_order",
    fields: [
      { key: "degree", label: "Degree", type: "text", required: true, colSpan: 2 },
      { key: "institution", label: "Institution", type: "text", required: true, colSpan: 2 },
      { key: "duration", label: "Duration", type: "text", placeholder: "2021 – 2025", colSpan: 1 },
      { key: "score", label: "Score", type: "text", placeholder: "CGPA 9.0", colSpan: 1 },
      SORT_FIELD,
    ],
  },

  social_links: {
    table: "social_links",
    singular: "Link",
    plural: "Social & Contact Links",
    titleKey: "label",
    subtitleKey: "url",
    orderBy: "sort_order",
    fields: [
      { key: "label", label: "Label", type: "text", required: true, colSpan: 1, placeholder: "GitHub" },
      {
        key: "icon",
        label: "Icon key",
        type: "text",
        colSpan: 1,
        placeholder: "github / linkedin / code / code-2 / globe",
        help: "Matches an icon; falls back to a generic link icon.",
      },
      { key: "url", label: "URL", type: "url", required: true, colSpan: 2 },
      SORT_FIELD,
    ],
  },
};

/** Blank record for a new entity, respecting field types. */
export function emptyRecord(config: EntityConfig): Record<string, any> {
  const rec: Record<string, any> = {};
  for (const f of config.fields) {
    switch (f.type) {
      case "number":
        rec[f.key] = f.key === "proficiency" ? 60 : 0;
        break;
      case "boolean":
        rec[f.key] = false;
        break;
      case "tags":
      case "list":
      case "images":
        rec[f.key] = [];
        break;
      default:
        rec[f.key] = "";
    }
  }
  return rec;
}
