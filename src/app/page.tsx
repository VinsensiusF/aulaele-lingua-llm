import HomeHero from "@/components/HomeHero";
import CourseMap from "@/components/CourseMap";
import { UNITS } from "@/data/curriculum";
import { hasContent } from "@/data/units";

export default function Home() {
  const available = UNITS.filter((u) => hasContent(u.id)).map((u) => u.id);
  return (
    <div className="space-y-14">
      <HomeHero />
      <section id="course" className="scroll-mt-4">
        <h2 className="mb-6 text-2xl font-semibold">Course</h2>
        <CourseMap available={available} />
      </section>
    </div>
  );
}
