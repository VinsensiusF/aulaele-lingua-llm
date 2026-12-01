"use client";

import Link from "next/link";
import { useState } from "react";
import { UNITS } from "@/data/curriculum";
import { download, notesToMarkdown, NOTES_KEY, type Note } from "@/lib/notes";
import { useStored } from "@/lib/store";
import NoteList from "./NoteList";
import { unitTitle } from "./UnitNotes";

export default function AllNotes() {
  const notes = useStored<Note[]>(NOTES_KEY, []);
  const [q, setQ] = useState("");
  const f = q.trim().toLowerCase();
  const shown = f ? notes.filter((n) => `${n.text} ${n.quote ?? ""}`.toLowerCase().includes(f)) : notes;
  // Course order, not the order the notes were written in.
  const units = UNITS.map((u) => u.id).filter((id) => shown.some((n) => n.unitId === id));
  const ordered = units.flatMap((id) => shown.filter((n) => n.unitId === id));
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">My notes</h1>
          <p className="text-muted">{notes.length} notes. Add them from the “My notes” tab of any unit, or by selecting text in a lesson.</p>
        </div>
        {notes.length > 0 && <button className="btn-secondary" onClick={() => download("spanish-notes.md", notesToMarkdown(ordered, unitTitle))}>Export all (.md)</button>}
      </div>
      {notes.length > 0 && <input className="input w-full" placeholder="Search notes" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search notes" />}
      {!notes.length && <p>No notes yet. <Link href="/#course" className="underline">Open a unit</Link> to start.</p>}
      {units.map((id) => (
        <section key={id} className="space-y-3">
          <h2 className="font-semibold"><Link href={`/unit/${id}`} className="hover:underline">{unitTitle(id)}</Link></h2>
          <NoteList notes={shown.filter((n) => n.unitId === id)} />
        </section>
      ))}
    </div>
  );
}
