"use client";

import { useState } from "react";
import type { UnitContent } from "@/lib/types";
import Grammar from "./Grammar";
import Reading from "./Reading";
import Writing from "./Writing";
import Speaking from "./Speaking";
import Vocab from "./Vocab";
import SelectionSaver from "./notes/SelectionSaver";
import UnitNotes from "./notes/UnitNotes";

const TABS = ["Grammar", "Reading", "Writing", "Speaking", "Vocabulary", "My notes"] as const;
type Tab = (typeof TABS)[number];

export default function UnitView({ content }: { content: UnitContent }) {
  const [tab, setTab] = useState<Tab>("Grammar");

  function choose(t: Tab) {
    setTab(t);
    history.replaceState(null, "", `#${t}`);
  }

  return (
    <div>
      <div role="tablist" className="sticky top-0 z-10 -mx-4 mb-8 flex gap-1 overflow-x-auto border-b border-line bg-background px-4">
        {TABS.map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} onClick={() => choose(t)}
            className={`whitespace-nowrap border-b-2 px-3 py-3 text-sm font-medium ${tab === t ? "border-accent text-accent" : "border-transparent text-muted hover:text-foreground"}`}>
            {t}
          </button>
        ))}
      </div>
      <SelectionSaver unitId={content.unitId}>
      <div role="tabpanel">
        {tab === "Grammar" && <Grammar lessons={content.grammar} unitId={content.unitId} />}
        {tab === "Reading" && <Reading readings={content.reading} unitId={content.unitId} />}
        {tab === "Writing" && <Writing tasks={content.writing} unitId={content.unitId} />}
        {tab === "Speaking" && <Speaking scenarios={content.speaking} unitId={content.unitId} />}
        {tab === "Vocabulary" && <Vocab items={content.vocab} unitId={content.unitId} />}
        {tab === "My notes" && <UnitNotes unitId={content.unitId} />}
      </div>
      </SelectionSaver>
    </div>
  );
}
