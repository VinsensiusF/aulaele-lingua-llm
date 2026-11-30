import Link from "next/link";
import { notFound } from "next/navigation";
import UnitView from "@/components/UnitView";
import { getUnit, UNITS } from "@/data/curriculum";
import { getUnitContent, hasContent } from "@/data/units";

export function generateStaticParams() {
  return UNITS.filter((u) => hasContent(u.id)).map((u) => ({ id: u.id }));
}

export async function generateMetadata({ params }: PageProps<"/unit/[id]">) {
  const unit = getUnit((await params).id);
  return { title: unit ? `${unit.level} · ${unit.title} | AulaELE` : "AulaELE" };
}

export default async function UnitPage({ params }: PageProps<"/unit/[id]">) {
  const { id } = await params;
  const unit = getUnit(id);
  const content = getUnitContent(id);
  if (!unit || !content) notFound();

  return (
    <div>
      <Link href="/#course" className="text-sm text-muted hover:underline">← Course</Link>
      <div className="mb-6 mt-3">
        <div className="text-sm text-muted">Level {unit.level} · Unit {unit.number} · {unit.titleEn}</div>
        <h1 lang="es" className="text-3xl font-bold">{unit.title}</h1>
        <p className="mt-2 text-muted">{content.intro}</p>
        <p className="mt-2 text-xs text-muted">Have the textbook? This matches the unit starting on page {unit.bookPage}.</p>
      </div>
      <UnitView content={content} />
    </div>
  );
}
