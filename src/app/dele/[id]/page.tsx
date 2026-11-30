import { notFound } from "next/navigation";
import ExamPlayer from "@/components/dele/ExamPlayer";
import { EXAMS, getExam } from "@/data/dele";

export function generateStaticParams() {
  return EXAMS.map((e) => ({ id: e.id }));
}

export default async function ExamPage({ params }: PageProps<"/dele/[id]">) {
  const exam = getExam((await params).id);
  if (!exam) notFound();
  return (
    <div>
      <div className="mb-6 text-sm text-muted">DELE A2</div>
      <h1 lang="es" className="mb-6 text-3xl font-bold">{exam.title}</h1>
      <ExamPlayer exam={exam} />
    </div>
  );
}
