"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getSupabase } from "@/lib/supabase";
import { syncProgress } from "@/lib/progress";
import XpBadge from "./XpBadge";

export default function Header() {
  const [email, setEmail] = useState<string | null>(null);
  const sb = getSupabase();

  useEffect(() => {
    if (!sb) return;
    sb.auth.getUser().then(({ data }) => {
      setEmail(data.user?.email ?? null);
      if (data.user) syncProgress();
    });
    const { data } = sb.auth.onAuthStateChange((_e, session) => setEmail(session?.user.email ?? null));
    return () => data.subscription.unsubscribe();
  }, [sb]);

  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
        <Link href="/" className="mr-4 shrink-0 font-semibold">Aula<span className="text-accent">ELE</span></Link>
        <nav className="-mr-4 flex min-w-0 items-center gap-4 overflow-x-auto whitespace-nowrap pr-4 text-sm">
          <Link href="/#course" className="hover:underline">Course</Link>
          <Link href="/scenarios" className="hover:underline">Talk</Link>
          <Link href="/stories" className="hover:underline">Stories</Link>
          <Link href="/review" className="hover:underline">Review</Link>
          <Link href="/conjugate" className="hover:underline">Verbs</Link>
          <Link href="/games" className="hover:underline">Games</Link>
          <Link href="/dele" className="hover:underline">DELE</Link>
          <Link href="/progress" className="hover:underline">Progress</Link>
          <XpBadge />
          {sb && (email ? (
            <button className="hover:underline" onClick={() => sb.auth.signOut()} title={email}>Sign out</button>
          ) : (
            <Link href="/login" className="btn-primary !py-1.5">Sign in</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
