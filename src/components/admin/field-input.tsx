"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Loader2, Upload, X } from "lucide-react";
import { toast } from "sonner";
import { uploadToStorage } from "@/lib/supabase/storage";
import { cn } from "@/lib/utils";
import type { FieldDef } from "./entities";

export function FieldInput({
  field,
  value,
  onChange,
}: {
  field: FieldDef;
  value: any;
  onChange: (v: any) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  async function handleFile(file: File) {
    setUploading(true);
    try {
      const url = await uploadToStorage(file, field.uploadFolder ?? "misc");
      onChange(url);
      toast.success("Uploaded");
    } catch (e: any) {
      toast.error(e?.message ?? "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  async function handleFiles(files: File[]) {
    setUploading(true);
    try {
      // ponytail: sequential upload — a handful of screenshots, parallelism not worth the noise.
      const urls: string[] = [];
      for (const file of files) {
        urls.push(await uploadToStorage(file, field.uploadFolder ?? "misc"));
      }
      onChange([...(Array.isArray(value) ? value : []), ...urls]);
      toast.success(`Uploaded ${urls.length} image${urls.length === 1 ? "" : "s"}`);
    } catch (e: any) {
      toast.error(e?.message ?? "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  switch (field.type) {
    case "textarea":
      return (
        <textarea
          rows={4}
          className="field resize-none"
          placeholder={field.placeholder}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
        />
      );

    case "number":
      return (
        <input
          type="number"
          className="field"
          placeholder={field.placeholder}
          value={value ?? 0}
          onChange={(e) => onChange(e.target.value === "" ? 0 : Number(e.target.value))}
        />
      );

    case "boolean":
      return (
        <button
          type="button"
          role="switch"
          aria-checked={!!value}
          onClick={() => onChange(!value)}
          className={cn(
            "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
            value ? "bg-accent" : "bg-muted"
          )}
        >
          <span
            className={cn(
              "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
              value ? "translate-x-6" : "translate-x-1"
            )}
          />
        </button>
      );

    case "tags":
      return (
        <input
          className="field"
          placeholder={field.placeholder ?? "Comma-separated"}
          value={Array.isArray(value) ? value.join(", ") : ""}
          onChange={(e) =>
            onChange(
              e.target.value
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean)
            )
          }
        />
      );

    case "list":
      return (
        <textarea
          rows={4}
          className="field resize-none"
          placeholder={field.placeholder ?? "One item per line"}
          value={Array.isArray(value) ? value.join("\n") : ""}
          onChange={(e) =>
            onChange(
              e.target.value
                .split("\n")
                .map((s) => s.trim())
                .filter(Boolean)
            )
          }
        />
      );

    case "image":
      return (
        <div className="flex items-center gap-4">
          <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl border border-border bg-muted">
            {value ? (
              <Image src={value} alt="" fill className="object-cover" sizes="80px" />
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                None
              </div>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleFile(f);
              }}
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={uploading}
              className="btn-outline h-9 px-3 py-0 text-xs"
            >
              {uploading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" /> Uploading…
                </>
              ) : (
                <>
                  <Upload className="h-3.5 w-3.5" /> Upload image
                </>
              )}
            </button>
            {value && (
              <button
                type="button"
                onClick={() => onChange("")}
                className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
              >
                <X className="h-3 w-3" /> Remove
              </button>
            )}
          </div>
        </div>
      );

    case "images": {
      const urls: string[] = Array.isArray(value) ? value : [];
      return (
        <div className="flex flex-col gap-3">
          {urls.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {urls.map((url, i) => (
                <div
                  key={`${url}-${i}`}
                  className="relative h-20 w-20 overflow-hidden rounded-xl border border-border bg-muted"
                >
                  <Image src={url} alt="" fill className="object-cover" sizes="80px" />
                  <button
                    type="button"
                    onClick={() => onChange(urls.filter((_, j) => j !== i))}
                    aria-label="Remove image"
                    className="absolute right-1 top-1 grid h-5 w-5 place-items-center rounded-full bg-background/80 text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
          <div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                const files = Array.from(e.target.files ?? []);
                if (files.length) handleFiles(files);
                e.target.value = "";
              }}
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={uploading}
              className="btn-outline h-9 px-3 py-0 text-xs"
            >
              {uploading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" /> Uploading…
                </>
              ) : (
                <>
                  <Upload className="h-3.5 w-3.5" /> Upload images
                </>
              )}
            </button>
          </div>
        </div>
      );
    }

    case "url":
    case "text":
    default:
      return (
        <input
          className="field"
          placeholder={field.placeholder}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
        />
      );
  }
}
