"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";

export default function HomeHero() {
  const { t } = useLang();
  return (
    <section className="space-y-4 pt-6">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{t("heroTitle")}</h1>
      <p className="max-w-2xl text-lg text-muted">{t("heroText")}</p>
      <div className="flex flex-wrap gap-3">
        <Link href="/daily" className="btn-primary">{t("daily")}</Link>
        <Link href="/placement" className="btn-secondary">{t("placement")}</Link>
        <a href="#course" className="btn-secondary">{t("browse")}</a>
        <Link href="/games" className="btn-secondary">{t("play")}</Link>
      </div>
    </section>
  );
}
