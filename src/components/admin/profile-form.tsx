"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FileText, Loader2, Save, Upload, X } from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { uploadToStorage } from "@/lib/supabase/storage";
import type { Profile } from "@/lib/types";

const EMPTY: Partial<Profile> = {
  name: "",
  title: "",
  tagline: "",
  bio: "",
  email: "",
  phone: "",
  location: "",
  languages: [],
  photo_url: null,
  resume_url: null,
};

export function ProfileForm() {
  const supabase = createClient();
  const [profile, setProfile] = useState<Partial<Profile>>(EMPTY);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [uploadingResume, setUploadingResume] = useState(false);
  const photoRef = useRef<HTMLInputElement>(null);
  const resumeRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase
        .from("profile")
        .select("*")
        .limit(1)
        .maybeSingle();
      if (error) toast.error(error.message);
      if (data) setProfile(data as Profile);
      setLoading(false);
    })();
  }, [supabase]);

  function set<K extends keyof Profile>(key: K, value: Profile[K]) {
    setProfile((p) => ({ ...p, [key]: value }));
  }

  async function save() {
    if (!profile.name?.trim()) {
      toast.error("Name is required.");
      return;
    }
    setSaving(true);
    const payload = {
      name: profile.name ?? "",
      title: profile.title ?? "",
      tagline: profile.tagline ?? "",
      bio: profile.bio ?? "",
      email: profile.email ?? "",
      phone: profile.phone ?? "",
      location: profile.location ?? "",
      languages: profile.languages ?? [],
      photo_url: profile.photo_url ?? null,
      resume_url: profile.resume_url ?? null,
    };

    let error;
    if (profile.id) {
      ({ error } = await supabase.from("profile").update(payload).eq("id", profile.id));
    } else {
      const { data, error: insErr } = await supabase
        .from("profile")
        .insert(payload)
        .select()
        .single();
      error = insErr;
      if (data) setProfile(data as Profile);
    }
    setSaving(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Profile saved");
  }

  async function handlePhoto(file: File) {
    setUploadingPhoto(true);
    try {
      const url = await uploadToStorage(file, "profile");
      set("photo_url", url);
      toast.success("Photo uploaded");
    } catch (e: any) {
      toast.error(e?.message ?? "Upload failed");
    } finally {
      setUploadingPhoto(false);
    }
  }

  async function handleResume(file: File) {
    setUploadingResume(true);
    try {
      const url = await uploadToStorage(file, "resume");
      set("resume_url", url);
      toast.success("Resume uploaded");
    } catch (e: any) {
      toast.error(e?.message ?? "Upload failed");
    } finally {
      setUploadingResume(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16 text-muted-foreground">
        <Loader2 className="h-5 w-5 animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="font-display text-xl font-bold">Profile</h2>
        <p className="text-sm text-muted-foreground">
          Your identity, bio, photo, and resume — shown across the site.
        </p>
      </div>

      <div className="glass space-y-5 p-6">
        {/* Photo + resume */}
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label className="label">Profile photo</label>
            <div className="flex items-center gap-4">
              <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-2xl border border-border bg-muted">
                {profile.photo_url ? (
                  <Image
                    src={profile.photo_url}
                    alt="Profile"
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                    None
                  </div>
                )}
              </div>
              <div className="flex flex-col gap-2">
                <input
                  ref={photoRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handlePhoto(f);
                  }}
                />
                <button
                  type="button"
                  onClick={() => photoRef.current?.click()}
                  disabled={uploadingPhoto}
                  className="btn-outline h-9 px-3 py-0 text-xs"
                >
                  {uploadingPhoto ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" /> Uploading…
                    </>
                  ) : (
                    <>
                      <Upload className="h-3.5 w-3.5" /> Upload
                    </>
                  )}
                </button>
                {profile.photo_url && (
                  <button
                    type="button"
                    onClick={() => set("photo_url", null)}
                    className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-3 w-3" /> Remove
                  </button>
                )}
              </div>
            </div>
          </div>

          <div>
            <label className="label">Resume (PDF)</label>
            <div className="flex flex-col gap-2">
              <input
                ref={resumeRef}
                type="file"
                accept="application/pdf"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleResume(f);
                }}
              />
              <button
                type="button"
                onClick={() => resumeRef.current?.click()}
                disabled={uploadingResume}
                className="btn-outline h-10 justify-start px-4 py-0 text-sm"
              >
                {uploadingResume ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Uploading…
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4" /> Upload PDF
                  </>
                )}
              </button>
              {profile.resume_url && (
                <a
                  href={profile.resume_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-accent hover:underline"
                >
                  <FileText className="h-3.5 w-3.5" /> View current resume
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">Name *</label>
            <input
              className="field"
              value={profile.name ?? ""}
              onChange={(e) => set("name", e.target.value)}
            />
          </div>
          <div>
            <label className="label">Title</label>
            <input
              className="field"
              value={profile.title ?? ""}
              onChange={(e) => set("title", e.target.value)}
              placeholder="Use · to separate segments"
            />
          </div>
        </div>

        <div>
          <label className="label">Tagline</label>
          <input
            className="field"
            value={profile.tagline ?? ""}
            onChange={(e) => set("tagline", e.target.value)}
          />
        </div>

        <div>
          <label className="label">Bio</label>
          <textarea
            rows={6}
            className="field resize-none"
            value={profile.bio ?? ""}
            onChange={(e) => set("bio", e.target.value)}
            placeholder="Use blank lines to separate paragraphs."
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="label">Email</label>
            <input
              className="field"
              value={profile.email ?? ""}
              onChange={(e) => set("email", e.target.value)}
            />
          </div>
          <div>
            <label className="label">Phone</label>
            <input
              className="field"
              value={profile.phone ?? ""}
              onChange={(e) => set("phone", e.target.value)}
            />
          </div>
          <div>
            <label className="label">Location</label>
            <input
              className="field"
              value={profile.location ?? ""}
              onChange={(e) => set("location", e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="label">Languages</label>
          <input
            className="field"
            placeholder="Comma-separated, e.g. English, Hindi, Telugu"
            value={(profile.languages ?? []).join(", ")}
            onChange={(e) =>
              set(
                "languages",
                e.target.value
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean)
              )
            }
          />
        </div>

        <div className="flex justify-end border-t border-border pt-5">
          <button onClick={save} disabled={saving} className="btn-primary">
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Saving…
              </>
            ) : (
              <>
                <Save className="h-4 w-4" /> Save profile
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
