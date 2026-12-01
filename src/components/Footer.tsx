"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="border-t border-line py-6 text-center text-xs text-muted">
      {t("footer")} · <Link href="/privacy" className="underline">{t("privacy")}</Link>
    </footer>
  );
}
