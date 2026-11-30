"use client";

import { useSyncExternalStore } from "react";
import { getAttempts } from "@/lib/dele-store";

const subscribe = () => () => {};

export default function DeleHistory() {
  const raw = useSyncExternalStore(subscribe, () => JSON.stringify(getAttempts()), () => "[]");
  const attempts = JSON.parse(raw) as ReturnType<typeof getAttempts>;
  if (!attempts.length) return null;
  const f = (n?: number) => (n === undefined ? "–" : n);
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold">Your attempts</h2>
      <table className="w-full text-sm">
        <thead><tr className="border-b border-line text-left"><th className="py-2">Date</th><th>Reading</th><th>Listening</th><th>Writing</th><th>Speaking</th></tr></thead>
        <tbody>
          {attempts.map((a) => (
            <tr key={a.at} className="border-b border-line"><td className="py-2">{new Date(a.at).toLocaleDateString()}</td><td>{f(a.reading)}</td><td>{f(a.listening)}</td><td>{f(a.writing)}</td><td>{f(a.speaking)}</td></tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
