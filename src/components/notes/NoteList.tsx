"use client";

import { useState } from "react";
import { deleteNote, updateNote, type Note } from "@/lib/notes";

export default function NoteList({ notes }: { notes: Note[] }) {
  return (
    <ul className="space-y-3">
      {notes.map((n) => <NoteItem key={n.id} note={n} />)}
    </ul>
  );
}

function NoteItem({ note }: { note: Note }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(note.text);
  return (
    <li className="rounded-xl border border-line p-3" data-testid="note">
      {note.quote && <blockquote lang="es" className="mb-2 border-l-4 border-accent/60 pl-3 italic">{note.quote}</blockquote>}
      {editing ? (
        <div className="space-y-2">
          <textarea className="input min-h-20 w-full" value={text} onChange={(e) => setText(e.target.value)} autoFocus />
          <div className="flex gap-2">
            <button className="btn-primary !py-1.5" onClick={() => { updateNote(note.id, text.trim()); setEditing(false); }}>Save</button>
            <button className="btn-secondary !py-1.5" onClick={() => { setText(note.text); setEditing(false); }}>Cancel</button>
          </div>
        </div>
      ) : (
        note.text && <p className="whitespace-pre-wrap">{note.text}</p>
      )}
      {!editing && (
        <div className="mt-2 flex gap-3 text-xs text-muted">
          <span>{new Date(note.at).toLocaleDateString()}</span>
          <button className="underline" onClick={() => setEditing(true)}>{note.text ? "Edit" : "Add a comment"}</button>
          <button className="underline" onClick={() => deleteNote(note.id)}>Delete</button>
        </div>
      )}
    </li>
  );
}
