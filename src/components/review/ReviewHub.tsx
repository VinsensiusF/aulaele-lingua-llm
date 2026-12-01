"use client";

import { useState } from "react";
import Review from "./Review";
import MistakeNotebook from "./MistakeNotebook";

export default function ReviewHub() {
  const [tab, setTab] = useState<"review" | "mistakes">("review");
  return (
    <div className="space-y-6">
      <div className="flex gap-1 border-b border-line" role="tablist">
        {([["review", "Review"], ["mistakes", "Mistake notebook"]] as const).map(([id, label]) => (
          <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={`border-b-2 px-3 py-3 text-sm font-medium ${tab === id ? "border-accent text-accent" : "border-transparent text-muted"}`}>{label}</button>
        ))}
      </div>
      {tab === "review" ? <Review /> : <MistakeNotebook />}
    </div>
  );
}
