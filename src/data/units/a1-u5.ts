import type { UnitContent } from "@/lib/types";

export const a1u5: UnitContent = {
  unitId: "a1-u5",
  intro: "Order food in a restaurant, talk about what you like doing in your free time, and give simple instructions like a recipe.",
  grammar: [
    {
      id: "gustar",
      title: "Gustar",
      explanation:
        "Me gusta + one thing or an activity: me gusta el cine, me gusta nadar. Me gustan + several things: me gustan las películas de acción.\n\nWho likes it: me, te, le, nos, os, les. Negative: no me gusta. Stronger: me encanta (I love), no me gusta nada (I don't like it at all).",
      exercises: [
        { kind: "fill", id: "g1", prompt: "Me ___ el chocolate.", answers: ["gusta"] },
        { kind: "fill", id: "g2", prompt: "¿Te ___ los deportes?", answers: ["gustan"] },
        { kind: "fill", id: "g3", prompt: "A Carlos ___ gusta ir al cine.", answers: ["le"] },
        { kind: "fill", id: "g4", prompt: "A nosotros nos ___ bailar salsa.", answers: ["gusta"] },
        { kind: "choice", id: "g5", prompt: "\"I don't like museums at all\":", options: ["No me gustan nada los museos.", "No me gusta nada los museos.", "Me no gustan los museos."], answer: 0 },
        { kind: "order", id: "g6", prompt: "Put the words in order.", words: ["Me", "encanta", "leer", "en", "la", "playa"], answer: "Me encanta leer en la playa" },
      ],
    },
    {
      id: "imperativo",
      title: "Affirmative commands (tú)",
      explanation:
        "To tell a friend what to do, use the tú imperative. For regular verbs it equals the él/ella present form: cortar → corta, mezclar → mezcla, comer → come, abrir → abre.\n\nIn recipes and instructions you will see these a lot: pela las patatas, añade sal, mezcla bien.",
      exercises: [
        { kind: "fill", id: "i1", prompt: "___ las patatas en trozos pequeños. (cortar)", answers: ["corta"] },
        { kind: "fill", id: "i2", prompt: "___ un poco de sal. (añadir)", answers: ["añade"] },
        { kind: "fill", id: "i3", prompt: "___ los huevos con el azúcar. (mezclar)", answers: ["mezcla"] },
        { kind: "fill", id: "i4", prompt: "___ la ventana, por favor. Hace calor. (abrir)", answers: ["abre"] },
        { kind: "fill", id: "i5", prompt: "___ este libro, es muy bueno. (leer)", answers: ["lee"] },
      ],
    },
    {
      id: "restaurante",
      title: "Ordering in a restaurant",
      explanation:
        "The waiter asks: ¿Qué van a tomar? / ¿Qué le pongo? You answer: de primero, quiero una ensalada; de segundo, pescado; de postre, fruta. To drink: para beber, agua.\n\nUseful: ¿Me trae la carta, por favor? ¿Me trae la cuenta, por favor? ¿Qué lleva este plato? (What's in this dish?)",
      exercises: [
        { kind: "choice", id: "r1", prompt: "To ask for the bill:", options: ["¿Me trae la carta?", "¿Me trae la cuenta?", "¿Qué lleva?"], answer: 1 },
        { kind: "fill", id: "r2", prompt: "De ___, quiero un flan. (dessert)", answers: ["postre"] },
        { kind: "fill", id: "r3", prompt: "Para ___, una botella de agua.", answers: ["beber"] },
        { kind: "choice", id: "r4", prompt: "\"¿Qué lleva la paella?\" asks...", options: ["the price", "the ingredients", "the time"], answer: 1 },
      ],
    },
  ],
  reading: [
    {
      id: "receta",
      title: "Receta: tortilla de patatas",
      text:
        "Ingredientes para cuatro personas: cuatro patatas, cinco huevos, una cebolla, aceite de oliva y sal.\n\nPrimero, pela las patatas y la cebolla y córtalas en trozos finos. Después, fríe las patatas y la cebolla en una sartén con mucho aceite, a fuego medio, unos veinte minutos.\n\nMientras tanto, bate los huevos en un bol grande y añade sal. Saca las patatas de la sartén y mézclalas con los huevos.\n\nPon un poco de aceite en la sartén y echa la mezcla. Cocina la tortilla cinco minutos. Luego, dale la vuelta con un plato y cocínala dos o tres minutos más. ¡Ya está! Puedes comerla caliente o fría.",
      glossary: [
        { es: "pelar", en: "to peel" },
        { es: "freír (fríe)", en: "to fry" },
        { es: "la sartén", en: "frying pan" },
        { es: "batir", en: "to beat (eggs)" },
        { es: "dar la vuelta", en: "to flip" },
      ],
      questions: [
        { kind: "choice", id: "q1", prompt: "¿Cuántos huevos necesitas?", options: ["Cuatro", "Cinco", "Seis"], answer: 1 },
        { kind: "choice", id: "q2", prompt: "¿Qué haces primero?", options: ["Batir los huevos", "Pelar las patatas y la cebolla", "Dar la vuelta a la tortilla"], answer: 1 },
        { kind: "choice", id: "q3", prompt: "¿Cuánto tiempo fríes las patatas?", options: ["Unos cinco minutos", "Unos veinte minutos", "Dos minutos"], answer: 1 },
        { kind: "choice", id: "q4", prompt: "¿Para qué usas el plato?", options: ["Para batir los huevos", "Para dar la vuelta a la tortilla", "Para cortar"], answer: 1 },
        { kind: "choice", id: "q5", prompt: "Verdadero o falso: la tortilla solo se come caliente.", options: ["Verdadero", "Falso"], answer: 1 },
      ],
    },
  ],
  writing: [
    {
      id: "tiempo-libre",
      title: "A post about your free time",
      instructions: "Write a post for a language forum about what you like doing in your free time and your favourite food.",
      points: ["Two things you love doing and one you don't like", "Your favourite dish and what it has", "A restaurant you recommend"],
      minWords: 40,
      maxWords: 60,
    },
  ],
  speaking: [
    {
      id: "restaurante",
      title: "Order lunch",
      goal: "You are at a restaurant in Madrid with a fixed lunch menu (menú del día). Order a starter, main, drink and dessert, ask about a dish, and ask for the bill.",
      tutorRole: "a waiter in a busy traditional Madrid restaurant offering today's menú del día: starters gazpacho or ensalada mixta; mains merluza a la plancha or pollo asado; desserts flan or fruta; 14 euros",
      opener: "Hola, buenas. Aquí tiene el menú del día. ¿Qué va a tomar de primero?",
      targets: ["De primero / de segundo / de postre", "Quiero / me trae", "¿Qué lleva?"],
    },
  ],
  vocab: [
    { es: "la carta", en: "the menu" },
    { es: "el menú del día", en: "set lunch menu" },
    { es: "de primero", en: "for the starter" },
    { es: "de segundo", en: "for the main course" },
    { es: "de postre", en: "for dessert" },
    { es: "la cuenta", en: "the bill" },
    { es: "el pescado", en: "fish" },
    { es: "la carne", en: "meat" },
    { es: "las verduras", en: "vegetables" },
    { es: "el agua con gas / sin gas", en: "sparkling / still water" },
    { es: "nadar", en: "to swim" },
    { es: "bailar", en: "to dance" },
    { es: "el cine", en: "cinema" },
    { es: "encantar", en: "to love" },
  ],
};
