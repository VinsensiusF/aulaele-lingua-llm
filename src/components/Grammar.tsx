import type { GrammarLesson } from "@/lib/types";
import Exercises from "./Exercises";

export default function Grammar({ lessons, unitId }: { lessons: GrammarLesson[]; unitId: string }) {
  return (
    <div className="space-y-12">
      {lessons.map((l) => (
        <section key={l.id} aria-labelledby={`g-${l.id}`}>
          <h3 id={`g-${l.id}`} className="mb-3 text-xl font-semibold">{l.title}</h3>
          <div className="mb-4 space-y-3 leading-relaxed">
            {l.explanation.split("\n\n").map((p, i) => <p key={i}>{p}</p>)}
          </div>
          {l.table && (
            <div className="mb-6 overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>{l.table.head.map((h, i) => <th key={i} className="border-b border-line px-3 py-2 text-left font-semibold">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {l.table.rows.map((r, i) => (
                    <tr key={i}>{r.map((c, j) => <td key={j} className={`border-b border-line px-3 py-2 ${j === 0 ? "text-muted" : ""}`}>{c}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <h4 className="mb-3 font-semibold">Practice</h4>
          <Exercises items={l.exercises} unitId={unitId} section={`grammar-${l.id}`} />
        </section>
      ))}
    </div>
  );
}
