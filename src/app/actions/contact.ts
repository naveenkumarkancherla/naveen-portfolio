"use server";

import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export type ContactResult = { ok: boolean; error?: string };

export async function submitContact(formData: FormData): Promise<ContactResult> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  // Honeypot — bots fill hidden fields; humans don't.
  const honeypot = String(formData.get("company") ?? "").trim();

  if (honeypot) return { ok: true }; // silently drop bots

  if (!name || !email || !message) {
    return { ok: false, error: "Please fill in all fields." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (message.length > 4000) {
    return { ok: false, error: "Message is too long." };
  }

  if (!isSupabaseConfigured) {
    return {
      ok: false,
      error:
        "Messaging isn't connected yet. Please email me directly for now.",
    };
  }

  try {
    const supabase = createClient();
    const { error } = await supabase
      .from("messages")
      .insert({ name, email, message });
    if (error) {
      return { ok: false, error: "Something went wrong. Please try again." };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "Something went wrong. Please try again." };
  }
}
