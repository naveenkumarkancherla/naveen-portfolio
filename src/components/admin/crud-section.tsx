"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, Pencil, Plus, Trash2, X, Save, GripVertical } from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { FieldInput } from "./field-input";
import { emptyRecord, type EntityConfig } from "./entities";
import { cn } from "@/lib/utils";

type Row = Record<string, any> & { id: string };

export function CrudSection({ config }: { config: EntityConfig }) {
  const supabase = createClient();
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Row | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from(config.table)
      .select("*")
      .order(config.orderBy ?? "sort_order", { ascending: true });
    if (error) toast.error(error.message);
    setRows((data as Row[]) ?? []);
    setLoading(false);
  }, [config.table, config.orderBy, supabase]);

  useEffect(() => {
    load();
  }, [load]);

  function startNew() {
    const base = emptyRecord(config);
    base.sort_order = rows.length + 1;
    setEditing({ ...base, id: "" });
    setIsNew(true);
  }

  function startEdit(row: Row) {
    setEditing({ ...row });
    setIsNew(false);
  }

  function closeEditor() {
    setEditing(null);
    setIsNew(false);
  }

  async function save() {
    if (!editing) return;
    // Required-field validation
    for (const f of config.fields) {
      if (f.required && !String(editing[f.key] ?? "").trim()) {
        toast.error(`${f.label} is required.`);
        return;
      }
    }
    setSaving(true);
    const payload: Record<string, any> = {};
    for (const f of config.fields) payload[f.key] = editing[f.key];

    let error;
    if (isNew) {
      ({ error } = await supabase.from(config.table).insert(payload));
    } else {
      ({ error } = await supabase
        .from(config.table)
        .update(payload)
        .eq("id", editing.id));
    }
    setSaving(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success(isNew ? `${config.singular} added` : `${config.singular} updated`);
    closeEditor();
    load();
  }

  async function remove(row: Row) {
    if (!confirm(`Delete this ${config.singular.toLowerCase()}? This cannot be undone.`))
      return;
    const { error } = await supabase.from(config.table).delete().eq("id", row.id);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success(`${config.singular} deleted`);
    load();
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-bold">{config.plural}</h2>
          <p className="text-sm text-muted-foreground">
            {rows.length} {rows.length === 1 ? "entry" : "entries"}
          </p>
        </div>
        <button onClick={startNew} className="btn-primary h-9 px-4 py-0 text-sm">
          <Plus className="h-4 w-4" /> Add {config.singular.toLowerCase()}
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin" />
        </div>
      ) : rows.length === 0 ? (
        <div className="glass flex flex-col items-center gap-3 py-14 text-center text-muted-foreground">
          <p>No {config.plural.toLowerCase()} yet.</p>
          <button onClick={startNew} className="btn-outline h-9 px-4 py-0 text-sm">
            <Plus className="h-4 w-4" /> Add the first one
          </button>
        </div>
      ) : (
        <ul className="space-y-3">
          {rows.map((row) => (
            <li
              key={row.id}
              className="glass flex items-center gap-3 p-4 transition-colors hover:border-accent/40"
            >
              <GripVertical className="h-4 w-4 flex-shrink-0 text-muted-foreground/40" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-foreground">
                  {String(row[config.titleKey] || "Untitled")}
                  {row.featured ? (
                    <span className="ml-2 rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-semibold uppercase text-accent">
                      Featured
                    </span>
                  ) : null}
                </p>
                {config.subtitleKey && (
                  <p className="truncate text-sm text-muted-foreground">
                    {String(row[config.subtitleKey] || "")}
                  </p>
                )}
              </div>
              <span className="hidden font-mono text-xs text-muted-foreground/60 sm:inline">
                #{row.sort_order}
              </span>
              <button
                onClick={() => startEdit(row)}
                aria-label="Edit"
                className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-accent/60 hover:text-foreground"
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button
                onClick={() => remove(row)}
                aria-label="Delete"
                className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-red-400/60 hover:text-red-400"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Editor drawer */}
      <AnimatePresence>
        {editing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm"
            onClick={closeEditor}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="flex h-full w-full max-w-lg flex-col border-l border-border bg-background shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-border p-5">
                <h3 className="font-display text-lg font-bold">
                  {isNew ? `Add ${config.singular}` : `Edit ${config.singular}`}
                </h3>
                <button
                  onClick={closeEditor}
                  className="grid h-9 w-9 place-items-center rounded-lg text-muted-foreground hover:bg-muted"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5">
                <div className="grid grid-cols-2 gap-4">
                  {config.fields.map((f) => (
                    <div
                      key={f.key}
                      className={cn(f.colSpan === 1 ? "col-span-1" : "col-span-2")}
                    >
                      <label className="label">
                        {f.label}
                        {f.required && <span className="text-accent"> *</span>}
                      </label>
                      <FieldInput
                        field={f}
                        value={editing[f.key]}
                        onChange={(v) =>
                          setEditing((prev) => (prev ? { ...prev, [f.key]: v } : prev))
                        }
                      />
                      {f.help && (
                        <p className="mt-1 text-xs text-muted-foreground">{f.help}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-border p-5">
                <button onClick={closeEditor} className="btn-ghost">
                  Cancel
                </button>
                <button onClick={save} disabled={saving} className="btn-primary">
                  {saving ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Saving…
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4" /> Save
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
