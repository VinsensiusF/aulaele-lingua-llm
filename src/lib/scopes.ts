import { UNITS } from "@/data/curriculum";

/** Unit groups the games can draw questions from. */
export const SCOPES = [
  { id: "A1", label: "All A1", ids: UNITS.filter((u) => u.level === "A1").map((u) => u.id) },
  { id: "A2", label: "All A2", ids: UNITS.filter((u) => u.level === "A2").map((u) => u.id) },
  { id: "all", label: "Everything", ids: UNITS.map((u) => u.id) },
  ...UNITS.map((u) => ({ id: u.id, label: `${u.level} · ${u.number}. ${u.title}`, ids: [u.id] })),
];

export const scopeIds = (id: string) => (SCOPES.find((s) => s.id === id) ?? SCOPES[1]).ids;
