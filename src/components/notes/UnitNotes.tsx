"use client";

import Link from "next/link";
import { useState } from "react";
import { getUnit } from "@/data/curriculum";
import { addNote, download, notesToMarkdown, NOTES_KEY, type Note } from "@/lib/notes";
import { useStored } from "@/lib/store";
import NoteList from "./NoteList";

export const unitTitle = (id: string) => {
  const u = getUnit(id);
  return u ? `${u.level} · Unit ${u.number}: ${u.title}` : id;
};

export default function UnitNotes({ unitId }: { unitId: string }) {
  const notes = useStored<Note[]>(NOTES_KEY, []).filter((n) => n.unitId === unitId);
  const [text, setText] = useState("");
  return (
    <div className="space-y-5">
      <p className="text-muted">Write your own notes, or select any text in this unit and press <b>Save to notes</b>.</p>
      <form className="space-y-2" onSubmit={(e) => { e.preventDefault(); if (text.trim()) { addNote({ unitId, text: text.trim() }); setText(""); } }}>
        <textarea className="input min-h-24 w-full" value={text} onChange={(e) => setText(e.target.value)} placeholder="e.g. estaba + gerundio = background action, interrupted by the indefinido" aria-label="New note" />
        <button className="btn-primary" disabled={!text.trim()}>Add note</button>
      </form>
      {notes.length > 0 ? <NoteList notes={notes} /> : <p className="text-sm text-muted">No notes for this unit yet.</p>}
      <div className="flex flex-wrap gap-4 text-sm">
        {notes.length > 0 && <button className="underline" onClick={() => download(`notes-${unitId}.md`, notesToMarkdown(notes, unitTitle))}>Export this unit (.md)</button>}
        <Link href="/notes" className="underline">All my notes</Link>
      </div>
    </div>
  );
}
