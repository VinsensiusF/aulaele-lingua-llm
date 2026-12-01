import Link from "next/link";
import CourseMap from "@/components/CourseMap";
import { UNITS } from "@/data/curriculum";
import { hasContent } from "@/data/units";

export default function Home() {
  const available = UNITS.filter((u) => hasContent(u.id)).map((u) => u.id);
  return (
    <div className="space-y-14">
      <section className="space-y-4 pt-6">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Learn Spanish, A1 to DELE A2. Free.</h1>
        <p className="max-w-2xl text-lg text-muted">
          Grammar you can practise, readings with audio, writing marked like the DELE, and real spoken conversations with an AI tutor that talks at your level.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/daily" className="btn-primary">⚡ Today&apos;s challenge</Link>
          <Link href="/placement" className="btn-secondary">Find my level (5 min)</Link>
          <a href="#course" className="btn-secondary">Browse all units</a>
          <Link href="/games" className="btn-secondary">Play games</Link>
        </div>
      </section>
      <section id="course" className="scroll-mt-4">
        <h2 className="mb-6 text-2xl font-semibold">Course</h2>
        <CourseMap available={available} />
      </section>
    </div>
  );
}
