"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Trash2, ArrowUp, ArrowDown, User, Phone } from "lucide-react";

const emptyContact = () => ({ name: "", nameMr: "", phone: "" });

/**
 * An editable list of contact persons: name (English), name (Marathi,
 * optional) and phone. Used for the centre-wide contacts in Site Settings
 * and for the per-programme contacts in Announcements.
 */
export default function ContactsEditor({ value, onChange, addLabel = "Add contact person" }) {
  const list = Array.isArray(value) ? value : [];

  const update = (i, key, v) =>
    onChange(list.map((c, idx) => (idx === i ? { ...c, [key]: v } : c)));
  const remove = (i) => onChange(list.filter((_, idx) => idx !== i));
  const move = (i, dir) => {
    const j = i + dir;
    if (j < 0 || j >= list.length) return;
    const next = [...list];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };

  return (
    <div className="space-y-3">
      {list.map((c, i) => (
        <div
          key={i}
          className="grid gap-2 md:grid-cols-[1fr_1fr_1fr_auto] items-center rounded-xl border border-border/60 bg-muted/10 p-3"
        >
          <div className="relative">
            <User className="h-3.5 w-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Name (English)"
              value={c.name || ""}
              onChange={(e) => update(i, "name", e.target.value)}
              className="rounded-xl pl-8"
            />
          </div>
          <Input
            placeholder="नाव (मराठी) — optional"
            value={c.nameMr || ""}
            onChange={(e) => update(i, "nameMr", e.target.value)}
            className="rounded-xl marathi"
          />
          <div className="relative">
            <Phone className="h-3.5 w-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="tel"
              inputMode="tel"
              placeholder="+91 98228 91717"
              value={c.phone || ""}
              onChange={(e) => update(i, "phone", e.target.value)}
              className="rounded-xl pl-8"
            />
          </div>
          <div className="flex gap-1 justify-end">
            <Button type="button" variant="ghost" size="icon" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up">
              <ArrowUp className="h-4 w-4" />
            </Button>
            <Button type="button" variant="ghost" size="icon" onClick={() => move(i, 1)} disabled={i === list.length - 1} aria-label="Move down">
              <ArrowDown className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => remove(i)}
              className="text-destructive hover:bg-destructive/10"
              aria-label="Remove contact"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      ))}

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => onChange([...list, emptyContact()])}
        className="rounded-xl border-primary/25 text-primary hover:bg-primary/5"
      >
        <Plus className="h-3.5 w-3.5 mr-1" /> {addLabel}
      </Button>
    </div>
  );
}
