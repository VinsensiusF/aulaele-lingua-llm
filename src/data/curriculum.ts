import type { UnitMeta } from "@/lib/types";

// Syllabus structure follows the unit order of Nuevo Español en marcha 1 (A1) and 2 (A2).
// Only themes, goals and grammar points are listed here; all lesson content in this app is original.
export const UNITS: UnitMeta[] = [
  { id: "a1-u0", level: "A1", number: 0, title: "Antes de empezar", titleEn: "Before you start", canDo: ["Greet and say your name", "Spell words", "Say where you are from"], grammar: ["El alfabeto", "Pronunciación", "Gentilicios"], bookPage: 8 },
  { id: "a1-u1", level: "A1", number: 1, title: "Saludos", titleEn: "Greetings", canDo: ["Introduce someone", "Talk about jobs", "Give your phone number and address"], grammar: ["Género de los adjetivos de nacionalidad", "Presente regular", "Ser y tener", "Tú y usted", "Números 0-20"], bookPage: 15 },
  { id: "a1-u2", level: "A1", number: 2, title: "Familias", titleEn: "Families", canDo: ["Present your family", "Say where things are", "Tell the time"], grammar: ["Plural de los nombres", "Marcadores de lugar", "Posesivos", "Demostrativos", "Números 21-5000"], bookPage: 25 },
  { id: "a1-u3", level: "A1", number: 3, title: "El trabajo", titleEn: "Work", canDo: ["Describe your daily routine", "Talk about work and schedules", "Talk about breakfast"], grammar: ["Verbos reflexivos", "Presente irregular (empezar, volver, ir, salir)", "Preposiciones de tiempo"], bookPage: 35 },
  { id: "a1-u4", level: "A1", number: 4, title: "La casa", titleEn: "The home", canDo: ["Describe a home", "Book a hotel room"], grammar: ["Ordinales", "Artículos determinados e indeterminados", "Hay / está(n)"], bookPage: 45 },
  { id: "a1-u5", level: "A1", number: 5, title: "Comer", titleEn: "Eating", canDo: ["Order in a restaurant", "Talk about free time", "Give and follow instructions"], grammar: ["Verbo gustar", "Imperativo afirmativo regular"], bookPage: 55 },
  { id: "a1-u6", level: "A1", number: 6, title: "El barrio", titleEn: "The neighbourhood", canDo: ["Buy a metro ticket", "Give directions", "Ask for favours"], grammar: ["Imperativo irregular", "¿Puede + infinitivo?", "Ser y estar"], bookPage: 65 },
  { id: "a1-u7", level: "A1", number: 7, title: "Salir con los amigos", titleEn: "Going out with friends", canDo: ["Make plans by phone", "Accept or decline invitations", "Describe people"], grammar: ["Estar + gerundio"], bookPage: 75 },
  { id: "a1-u8", level: "A1", number: 8, title: "De vacaciones", titleEn: "On holiday", canDo: ["Ask the way", "Talk about what you did", "Talk about the weather"], grammar: ["Pretérito indefinido regular", "Indefinido de ir, ser, estar", "Meses y estaciones"], bookPage: 85 },
  { id: "a1-u9", level: "A1", number: 9, title: "Compras", titleEn: "Shopping", canDo: ["Go shopping", "Describe clothes", "Compare cities"], grammar: ["Pronombres de objeto directo", "Concordancia de colores", "Comparativos"], bookPage: 95 },
  { id: "a1-u10", level: "A1", number: 10, title: "Salud y enfermedad", titleEn: "Health and illness", canDo: ["Talk about illness and remedies", "Describe past habits", "Talk about plans"], grammar: ["Verbo doler", "Pretérito imperfecto", "Ir a + infinitivo"], bookPage: 105 },
  { id: "a2-u1", level: "A2", number: 1, title: "Presentar y saludar", titleEn: "Introductions", canDo: ["Introduce yourself and others", "Say what you like", "Describe your routine", "Talk about a past holiday"], grammar: ["Verbo gustar", "Verbos reflexivos", "Pretérito indefinido"], bookPage: 11 },
  { id: "a2-u2", level: "A2", number: 2, title: "Biografías", titleEn: "Biographies", canDo: ["Ask questions", "Tell a life story", "Talk about dates"], grammar: ["Pronombres interrogativos", "Pretérito indefinido"], bookPage: 21 },
  { id: "a2-u3", level: "A2", number: 3, title: "Costumbres", titleEn: "Customs", canDo: ["Describe family and character", "Talk about recent experiences", "Express rules and obligation"], grammar: ["Ser y estar + adjetivos", "Pretérito perfecto", "Hay que / (no) se puede"], bookPage: 31 },
  { id: "a2-u4", level: "A2", number: 4, title: "Tiempo libre", titleEn: "Free time", canDo: ["Describe your ideal home", "Express wishes", "Talk about weekends and gifts"], grammar: ["Me gustaría + infinitivo", "Indefinido / perfecto", "Pronombres de objeto directo e indirecto"], bookPage: 41 },
  { id: "a2-u5", level: "A2", number: 5, title: "Antes y ahora", titleEn: "Then and now", canDo: ["Describe past habits", "Make comparisons", "Get around a city"], grammar: ["Pretérito imperfecto", "Comparativos y superlativos"], bookPage: 51 },
  { id: "a2-u6", level: "A2", number: 6, title: "Cocinar", titleEn: "Cooking", canDo: ["Write an ad", "Buy and sell", "Give a recipe"], grammar: ["Indefinidos (algo, nada, alguien, nadie, ningún)", "Impersonal con se"], bookPage: 61 },
  { id: "a2-u7", level: "A2", number: 7, title: "Consejos", titleEn: "Advice", canDo: ["Give advice and instructions", "Talk about moods", "Express wishes"], grammar: ["Imperativo afirmativo y negativo", "Ser / estar", "Presente de subjuntivo"], bookPage: 71 },
  { id: "a2-u8", level: "A2", number: 8, title: "El periódico", titleEn: "The newspaper", canDo: ["Talk about working conditions", "Report news", "Make excuses"], grammar: ["Estaba + gerundio", "Estilo indirecto"], bookPage: 81 },
  { id: "a2-u9", level: "A2", number: 9, title: "Predicciones", titleEn: "Predictions", canDo: ["Say how long you have done something", "Make predictions", "Give opinions"], grammar: ["Llevar + gerundio", "Futuro imperfecto", "Oraciones condicionales", "Opinar"], bookPage: 91 },
  { id: "a2-u10", level: "A2", number: 10, title: "Planes", titleEn: "Plans", canDo: ["Talk about plans", "Talk about future time", "Define objects and places"], grammar: ["Voy a / pienso + infinitivo", "Cuando + indicativo o subjuntivo", "Oraciones de relativo"], bookPage: 101 },
];

export function getUnit(id: string) {
  return UNITS.find((u) => u.id === id);
}

export function unitsByLevel(level: UnitMeta["level"]) {
  return UNITS.filter((u) => u.level === level);
}

/** Grammar the learner has seen up to and including this unit, used to keep the AI tutor at their level. */
export function grammarUpTo(id: string): string[] {
  const idx = UNITS.findIndex((u) => u.id === id);
  return UNITS.slice(0, idx + 1).flatMap((u) => u.grammar);
}
