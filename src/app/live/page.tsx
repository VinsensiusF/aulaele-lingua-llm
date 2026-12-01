import { Suspense } from "react";
import LiveHub from "@/components/live/LiveHub";

export const metadata = { title: "Live quiz | AulaELE" };

// The join link carries ?code=123456; reading it is request-time data, so it streams inside Suspense.
async function WithCode({ searchParams }: { searchParams: PageProps<"/live">["searchParams"] }) {
  const { code } = await searchParams;
  return <LiveHub initialCode={typeof code === "string" ? code.replace(/\D/g, "").slice(0, 6) : ""} />;
}

export default function LivePage({ searchParams }: PageProps<"/live">) {
  return (
    <Suspense>
      <WithCode searchParams={searchParams} />
    </Suspense>
  );
}
