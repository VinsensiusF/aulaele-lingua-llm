"use client";

// Free speech in and out using the browser's Web Speech API.
// Recognition: Chrome, Edge, Safari (partly). Not Firefox → the UI falls back to typing.

export function speak(text: string, rate = 0.95) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "es-ES";
  u.rate = rate;
  const voices = window.speechSynthesis.getVoices();
  const voice = voices.find((v) => v.lang === "es-ES") ?? voices.find((v) => v.lang.startsWith("es"));
  if (voice) u.voice = voice;
  window.speechSynthesis.speak(u);
}

export function stopSpeaking() {
  if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
}

// Minimal typing for the non-standard SpeechRecognition API.
type Rec = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void;
  onend: () => void;
  onerror: (e: { error: string }) => void;
  start: () => void;
  stop: () => void;
};

export function recognitionSupported() {
  if (typeof window === "undefined") return false;
  const w = window as unknown as Record<string, unknown>;
  return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
}

export function createRecognizer(onText: (text: string, final: boolean) => void, onEnd: () => void, onError: (e: string) => void, continuous = false) {
  const w = window as unknown as Record<string, new () => Rec>;
  const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
  const rec = new Ctor();
  rec.lang = "es-ES";
  rec.interimResults = true;
  rec.continuous = continuous;
  rec.onresult = (e) => {
    let text = "";
    let final = false;
    for (let i = 0; i < e.results.length; i++) {
      text += e.results[i][0].transcript;
      final = e.results[i].isFinal;
    }
    onText(text, final);
  };
  rec.onend = onEnd;
  rec.onerror = (e) => onError(e.error);
  return rec;
}

/** Reads a dialogue aloud, giving speaker B a different voice or pitch. */
export function speakDialogue(lines: { speaker: "A" | "B"; text: string }[], onDone?: () => void) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return onDone?.();
  window.speechSynthesis.cancel();
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.startsWith("es"));
  const es = voices.filter((v) => v.lang === "es-ES");
  const pool = es.length ? es : voices;
  lines.forEach((l, i) => {
    const u = new SpeechSynthesisUtterance(l.text);
    u.lang = "es-ES";
    u.rate = 0.92;
    const v = pool.length > 1 ? pool[l.speaker === "A" ? 0 : 1] : pool[0];
    if (v) u.voice = v;
    if (pool.length < 2 && l.speaker === "B") u.pitch = 1.35;
    if (i === lines.length - 1 && onDone) u.onend = () => onDone();
    window.speechSynthesis.speak(u);
  });
}
