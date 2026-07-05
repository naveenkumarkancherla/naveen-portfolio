"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2, Mail, MailOpen, Trash2, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import type { Message } from "@/lib/types";

export function MessagesView() {
  const supabase = createClient();
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) toast.error(error.message);
    setMessages((data as Message[]) ?? []);
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    load();
  }, [load]);

  async function toggleRead(m: Message) {
    const { error } = await supabase
      .from("messages")
      .update({ is_read: !m.is_read })
      .eq("id", m.id);
    if (error) return toast.error(error.message);
    load();
  }

  async function remove(m: Message) {
    if (!confirm("Delete this message?")) return;
    const { error } = await supabase.from("messages").delete().eq("id", m.id);
    if (error) return toast.error(error.message);
    toast.success("Message deleted");
    load();
  }

  const unread = messages.filter((m) => !m.is_read).length;

  return (
    <div>
      <div className="mb-6">
        <h2 className="font-display text-xl font-bold">Messages</h2>
        <p className="text-sm text-muted-foreground">
          {messages.length} total · {unread} unread
        </p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin" />
        </div>
      ) : messages.length === 0 ? (
        <div className="glass py-14 text-center text-muted-foreground">
          No messages yet.
        </div>
      ) : (
        <ul className="space-y-3">
          {messages.map((m) => (
            <li
              key={m.id}
              className={cn(
                "glass p-5 transition-colors",
                !m.is_read && "border-accent/40"
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-foreground">{m.name}</span>
                    {!m.is_read && (
                      <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-semibold uppercase text-accent">
                        New
                      </span>
                    )}
                  </div>
                  <a
                    href={`mailto:${m.email}`}
                    className="inline-flex items-center gap-1 text-sm text-accent hover:underline"
                  >
                    {m.email} <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <div className="flex flex-shrink-0 items-center gap-2">
                  <button
                    onClick={() => toggleRead(m)}
                    aria-label={m.is_read ? "Mark unread" : "Mark read"}
                    title={m.is_read ? "Mark unread" : "Mark read"}
                    className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-accent/60 hover:text-foreground"
                  >
                    {m.is_read ? (
                      <MailOpen className="h-4 w-4" />
                    ) : (
                      <Mail className="h-4 w-4" />
                    )}
                  </button>
                  <button
                    onClick={() => remove(m)}
                    aria-label="Delete"
                    className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-red-400/60 hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
                {m.message}
              </p>
              <p className="mt-3 font-mono text-xs text-muted-foreground/60">
                {new Date(m.created_at).toLocaleString()}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
