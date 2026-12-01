import { Suspense } from "react";
import Conjugator from "@/components/tools/Conjugator";

export const metadata = { title: "Verb conjugator | AulaELE" };

async function WithVerb({ searchParams }: { searchParams: PageProps<"/conjugate">["searchParams"] }) {
  const { v } = await searchParams;
  return <Conjugator initial={typeof v === "string" ? v.slice(0, 40).toLowerCase() : ""} />;
}

export default function ConjugatePage({ searchParams }: PageProps<"/conjugate">) {
  return (
    <Suspense>
      <WithVerb searchParams={searchParams} />
    </Suspense>
  );
}
