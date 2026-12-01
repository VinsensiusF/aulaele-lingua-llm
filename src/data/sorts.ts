// Original sorting sets for Group sort and Whack-a-word. Each item belongs to exactly one group.

export type SortSet = {
  id: string;
  level: "A1" | "A2";
  title: string;
  groups: { name: string; items: string[] }[];
};

export const SORTS: SortSet[] = [
  {
    id: "genero",
    level: "A1",
    title: "El or la?",
    groups: [
      { name: "el", items: ["problema", "día", "mapa", "coche", "idioma", "sofá", "planeta", "árbol", "lápiz"] },
      { name: "la", items: ["mano", "foto", "moto", "ciudad", "canción", "leche", "noche", "radio", "gente"] },
    ],
  },
  {
    id: "temas",
    level: "A1",
    title: "Clothes, home or body?",
    groups: [
      { name: "la ropa", items: ["camisa", "falda", "abrigo", "zapatos", "chaqueta", "pantalones"] },
      { name: "la casa", items: ["cocina", "salón", "dormitorio", "baño", "terraza", "pasillo"] },
      { name: "el cuerpo", items: ["cabeza", "brazo", "pierna", "espalda", "rodilla", "cuello"] },
    ],
  },
  {
    id: "comida",
    level: "A1",
    title: "Fruit, vegetables or drinks?",
    groups: [
      { name: "fruta", items: ["manzana", "plátano", "naranja", "fresa", "uva", "pera"] },
      { name: "verdura", items: ["lechuga", "zanahoria", "cebolla", "pimiento", "patata", "espinacas"] },
      { name: "bebida", items: ["agua", "zumo", "café", "vino", "cerveza", "té"] },
    ],
  },
  {
    id: "gustar",
    level: "A1",
    title: "Me gusta or me gustan?",
    groups: [
      { name: "me gusta", items: ["el chocolate", "bailar", "la música", "viajar", "el fútbol", "leer novelas", "mi barrio"] },
      { name: "me gustan", items: ["los perros", "las fresas", "los lunes", "las películas de miedo", "tus zapatos", "los museos", "las playas"] },
    ],
  },
  {
    id: "ser-estar",
    level: "A1",
    title: "Ser or estar?",
    groups: [
      { name: "ser", items: ["alto", "de Madrid", "profesora", "las tres", "simpático", "lunes", "de madera"] },
      { name: "estar", items: ["cansado", "en casa", "enfermo", "de vacaciones", "nervioso", "a 20 grados", "casado"] },
    ],
  },
  {
    id: "marcadores",
    level: "A2",
    title: "Which past tense goes with it?",
    groups: [
      { name: "pretérito perfecto", items: ["hoy", "esta semana", "este año", "ya", "todavía no", "alguna vez"] },
      { name: "indefinido", items: ["ayer", "el año pasado", "en 2010", "anoche", "de repente", "hace dos días"] },
      { name: "imperfecto", items: ["antes", "de pequeño", "siempre", "todos los veranos", "a menudo", "cuando era joven"] },
    ],
  },
  {
    id: "indefinido",
    level: "A2",
    title: "Regular or irregular (indefinido)?",
    groups: [
      { name: "regular", items: ["hablé", "comí", "viví", "trabajé", "salí", "compré", "bebiste", "abrió"] },
      { name: "irregular", items: ["fui", "tuve", "hice", "estuve", "dije", "puse", "vino", "pudo"] },
    ],
  },
  {
    id: "salud",
    level: "A2",
    title: "Symptom or remedy?",
    groups: [
      { name: "síntoma", items: ["tos", "fiebre", "dolor de cabeza", "mareo", "estornudos", "dolor de garganta"] },
      { name: "remedio", items: ["jarabe", "pastillas", "descansar", "beber agua", "ir al médico", "una tirita"] },
    ],
  },
];

export const sortsFor = (level: "A1" | "A2" | "all") => (level === "all" ? SORTS : SORTS.filter((s) => s.level === level));
