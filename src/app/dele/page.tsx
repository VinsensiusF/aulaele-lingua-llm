import Link from "next/link";
import { EXAMS } from "@/data/dele";
import DeleHistory from "@/components/dele/DeleHistory";

export const metadata = { title: "DELE A2 practice | AulaELE" };

const PAPERS = [
  ["Comprensión de lectura", "60 min", "4 tasks, 25 questions"],
  ["Comprensión auditiva", "40 min", "4 tasks, 25 questions"],
  ["Expresión e interacción escritas", "50 min", "2 tasks"],
  ["Expresión e interacción orales", "15 min + 15 min prep", "4 tasks"],
];

export default function DelePage() {
  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <h1 className="text-3xl font-bold">DELE A2 practice exams</h1>
        <p className="text-muted">Full mock exams in the DELE A2 format, written for this app. Each paper is worth 25 points. To pass you need at least 30/50 in reading + writing and 30/50 in listening + speaking.</p>
      </section>
      <table className="w-full text-sm">
        <thead><tr className="border-b border-line text-left"><th className="py-2">Paper</th><th>Time</th><th>Format</th></tr></thead>
        <tbody>{PAPERS.map(([n, t, f]) => <tr key={n} className="border-b border-line"><td lang="es" className="py-2">{n}</td><td>{t}</td><td>{f}</td></tr>)}</tbody>
      </table>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Mock exams</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {EXAMS.map((e) => (
            <li key={e.id}><Link href={`/dele/${e.id}`} className="block rounded-xl border border-line p-4 hover:border-accent"><div lang="es" className="font-semibold">{e.title}</div><div className="text-sm text-muted">All four papers</div></Link></li>
          ))}
        </ul>
        <p className="text-sm text-muted">Tip: finish A2 unit 10 first. The exam covers all A1 and A2 grammar.</p>
      </section>
      <DeleHistory />
    </div>
  );
}
