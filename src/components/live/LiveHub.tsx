"use client";

import { useState } from "react";
import LiveHost from "./LiveHost";
import LivePlayer from "./LivePlayer";

export default function LiveHub({ initialCode }: { initialCode: string }) {
  const [mode, setMode] = useState<"pick" | "host" | "join">(initialCode ? "join" : "pick");
  if (mode === "host") return <LiveHost />;
  if (mode === "join") return <LivePlayer initialCode={initialCode} />;
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Live quiz</h1>
        <p className="text-muted">Play together in class or on a call: one screen hosts, everyone answers from their phone, and the fastest right answers win.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <button onClick={() => setMode("host")} className="rounded-2xl border border-line p-6 text-left hover:border-accent">
          <div className="text-3xl">🖥️</div>
          <div className="mt-2 font-semibold">Host a game</div>
          <div className="text-sm text-muted">Pick the units, share the code, run the questions.</div>
        </button>
        <button onClick={() => setMode("join")} className="rounded-2xl border border-line p-6 text-left hover:border-accent">
          <div className="text-3xl">📱</div>
          <div className="mt-2 font-semibold">Join a game</div>
          <div className="text-sm text-muted">Enter the 6-digit code from the host&apos;s screen.</div>
        </button>
      </div>
    </div>
  );
}
