"use client";

import { useEffect, useRef, useState } from "react";
import { addNote } from "@/lib/notes";

/** Select any text inside the wrapped area and a "Save to notes" button pops up above it, like a highlighter. */
export default function SelectionSaver({ unitId, children }: { unitId: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [sel, setSel] = useState<{ text: string; x: number; y: number } | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const onChange = () => {
      const s = window.getSelection();
      const text = s?.toString().trim() ?? "";
      if (!s || !text || !s.rangeCount || !ref.current?.contains(s.anchorNode)) return setSel(null);
      const r = s.getRangeAt(0).getBoundingClientRect();
      setSel({ text: text.slice(0, 600), x: r.left + r.width / 2, y: r.top });
    };
    document.addEventListener("selectionchange", onChange);
    return () => document.removeEventListener("selectionchange", onChange);
  }, []);

  function save() {
    if (!sel) return;
    addNote({ unitId, text: "", quote: sel.text });
    window.getSelection()?.removeAllRanges();
    setSel(null);
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  }

  return (
    <div ref={ref}>
      {children}
      {sel && (
        <button
          // mousedown would clear the selection before the click lands
          onMouseDown={(e) => e.preventDefault()}
          onClick={save}
          className="btn-primary fixed z-30 -translate-x-1/2 -translate-y-full !px-3 !py-1.5 text-sm shadow-lg"
          style={{ left: Math.max(70, Math.min(sel.x, window.innerWidth - 70)), top: Math.max(48, sel.y - 8) }}
        >
          ✎ Save to notes
        </button>
      )}
      {saved && <div role="status" className="fixed bottom-4 left-1/2 z-30 -translate-x-1/2 rounded-full bg-foreground px-4 py-2 text-sm text-background">Saved to My notes</div>}
    </div>
  );
}
