"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getSupabase } from "@/lib/supabase";
import { syncProgress } from "@/lib/progress";
import XpBadge from "./XpBadge";
import { setLang, useLang } from "@/lib/i18n";

export default function Header() {
  const [email, setEmail] = useState<string | null>(null);
  const sb = getSupabase();
  const { lang, t } = useLang();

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
      <a href="#main" className="sr-only rounded-lg bg-accent px-3 py-2 text-on-accent focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50">{t("skip")}</a>
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
        <Link href="/" className="mr-4 shrink-0 font-semibold">Aula<span className="text-accent">ELE</span></Link>
        <nav className="-mr-4 flex min-w-0 items-center gap-4 overflow-x-auto whitespace-nowrap pr-4 text-sm">
          <Link href="/#course" className="hover:underline">{t("course")}</Link>
          <Link href="/scenarios" className="hover:underline">{t("talk")}</Link>
          <Link href="/stories" className="hover:underline">{t("stories")}</Link>
          <Link href="/review" className="hover:underline">{t("review")}</Link>
          <Link href="/conjugate" className="hover:underline">{t("verbs")}</Link>
          <Link href="/games" className="hover:underline">{t("games")}</Link>
          <Link href="/dele" className="hover:underline">{t("dele")}</Link>
          <Link href="/progress" className="hover:underline">{t("progress")}</Link>
          <XpBadge />
          <button className="rounded-full border border-line px-2 py-0.5 text-xs hover:bg-soft" onClick={() => setLang(lang === "en" ? "es" : "en")} aria-label={t("switchLabel")} data-testid="lang-toggle">
            {lang === "en" ? "ES" : "EN"}
          </button>
          {sb && (email ? (
            <button className="hover:underline" onClick={() => sb.auth.signOut()} title={email}>{t("signOut")}</button>
          ) : (
            <Link href="/login" className="btn-primary !py-1.5">{t("signIn")}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
