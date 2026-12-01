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
        <Link href="/" className="font-semibold">Aula<span className="text-accent">ELE</span></Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/#course" className="hover:underline">Course</Link>
          <Link href="/placement" className="hover:underline">Level test</Link>
          <Link href="/dele" className="hover:underline">DELE</Link>
          <Link href="/games" className="hover:underline">Games</Link>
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
