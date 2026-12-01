"use client";

import { read, write } from "./store";

export type Note = { id: string; unitId: string; text: string; quote?: string; at: number };
export const NOTES_KEY = "st-notes-v1";

export const getNotes = () => read<Note[]>(NOTES_KEY, []);

export function addNote(n: { unitId: string; text: string; quote?: string }) {
  const note: Note = { ...n, id: Math.random().toString(36).slice(2, 10), at: Date.now() };
  write(NOTES_KEY, [note, ...getNotes()]);
  return note;
}

export function updateNote(id: string, text: string) {
  write(NOTES_KEY, getNotes().map((n) => (n.id === id ? { ...n, text } : n)));
}

export function deleteNote(id: string) {
  write(NOTES_KEY, getNotes().filter((n) => n.id !== id));
}

/** Markdown export, grouped by unit in the order given. */
export function notesToMarkdown(notes: Note[], unitTitle: (id: string) => string) {
  const groups = new Map<string, Note[]>();
  for (const n of notes) groups.set(n.unitId, [...(groups.get(n.unitId) ?? []), n]);
  let md = "# My Spanish notes\n";
  for (const [unit, list] of groups) {
    md += `\n## ${unitTitle(unit)}\n\n`;
    for (const n of [...list].sort((a, b) => a.at - b.at)) {
      if (n.quote) md += `> ${n.quote.replace(/\n+/g, " ")}\n\n`;
      if (n.text) md += `${n.text}\n\n`;
    }
  }
  return md;
}

export function download(filename: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: "text/markdown;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
