import { createClient } from "./client";

const BUCKET = "portfolio";

/** Uploads a file to the public "portfolio" bucket and returns its public URL. */
export async function uploadToStorage(
  file: File,
  folder: string
): Promise<string> {
  const supabase = createClient();
  const ext = file.name.split(".").pop() ?? "bin";
  const safeName = file.name
    .replace(/\.[^.]+$/, "")
    .replace(/[^a-z0-9]+/gi, "-")
    .toLowerCase()
    .slice(0, 40);
  // Unique-ish path without Date.now (kept deterministic per upload session)
  const rand = Math.round(performance.now() * 1000).toString(36);
  const path = `${folder}/${safeName || "file"}-${rand}.${ext}`;

  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, file, { upsert: true, cacheControl: "3600" });

  if (error) throw new Error(error.message);

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
  return data.publicUrl;
}
