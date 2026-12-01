"use client";

import { useEffect } from "react";
import { useStored, write } from "./store";

// Interface language for the menus, footer and home page. Lessons are always in Spanish,
// and their instructions stay in English, so a learner can switch the chrome to Spanish for immersion.

export type Lang = "en" | "es";
export const LANG_KEY = "st-lang";

const EN = {
  course: "Course",
  talk: "Talk",
  stories: "Stories",
  review: "Review",
  verbs: "Verbs",
  games: "Games",
  dele: "DELE",
  progress: "Progress",
  signIn: "Sign in",
  signOut: "Sign out",
  skip: "Skip to content",
  switchLabel: "Cambiar el menú a español",
  footer: "Free and open. Syllabus inspired by the A1-A2 Spanish curriculum; all lessons are original.",
  privacy: "Privacy",
  heroTitle: "Learn Spanish, A1 to DELE A2. Free.",
  heroText:
    "Grammar you can practise, readings with audio, writing marked like the DELE, and real spoken conversations with an AI tutor that talks at your level.",
  daily: "⚡ Today's challenge",
  placement: "Find my level (5 min)",
  browse: "Browse all units",
  play: "Play games",
};

export type Key = keyof typeof EN;

const ES: Record<Key, string> = {
  course: "Curso",
  talk: "Hablar",
  stories: "Historias",
  review: "Repasar",
  verbs: "Verbos",
  games: "Juegos",
  dele: "DELE",
  progress: "Progreso",
  signIn: "Entrar",
  signOut: "Salir",
  skip: "Ir al contenido",
  switchLabel: "Switch the menu to English",
  footer: "Gratis y abierto. Temario basado en el currículo de español A1-A2; todas las lecciones son originales.",
  privacy: "Privacidad",
  heroTitle: "Aprende español, del A1 al DELE A2. Gratis.",
  heroText:
    "Gramática para practicar, lecturas con audio, redacciones corregidas como en el DELE y conversaciones reales con un tutor de IA que habla a tu nivel.",
  daily: "⚡ El reto de hoy",
  placement: "Descubre tu nivel (5 min)",
  browse: "Ver todas las unidades",
  play: "Jugar",
};

export const DICT: Record<Lang, Record<Key, string>> = { en: EN, es: ES };

export function setLang(lang: Lang) {
  write(LANG_KEY, lang);
}

/** Current interface language plus a translator. Server render and first paint use English. */
export function useLang() {
  // Anything other than "es" (missing, old or hand-edited storage) falls back to English.
  const lang: Lang = useStored<unknown>(LANG_KEY, "en") === "es" ? "es" : "en";
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return { lang, t: (k: Key) => DICT[lang][k] };
}
