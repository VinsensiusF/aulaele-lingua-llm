import type { UnitContent } from "@/lib/types";

export const a2u6: UnitContent = {
  unitId: "a2-u6",
  intro: "Buy and sell second-hand, write an ad, shop for food in quantities, and explain a recipe with the impersonal se.",
  grammar: [
    {
      id: "indefinidos",
      title: "Indefinite words: algo, nada, alguien, nadie, algún, ningún",
      explanation:
        "Things: algo (something) / nada (nothing). People: alguien (someone) / nadie (nobody). Before a noun: algún / alguna / algunos / algunas (some, any) and ningún / ninguna (no, not any).\n\nSpanish uses double negatives: no hay nada, no viene nadie, no tengo ningún libro. If the negative word goes first, drop no: nadie viene.\n\nAlguno and ninguno lose the -o before a masculine noun: ¿tienes algún plato? No, no tengo ninguno.",
      exercises: [
        { kind: "fill", id: "a1", prompt: "¿Quieres ___ de beber? — No, gracias, no quiero nada.", answers: ["algo"] },
        { kind: "fill", id: "a2", prompt: "¿Ha llamado alguien? — No, no ha llamado ___.", answers: ["nadie"] },
        { kind: "fill", id: "a3", prompt: "¿Hay ___ supermercado por aquí? (any, masc.)", answers: ["algún"] },
        { kind: "fill", id: "a4", prompt: "No tengo ___ idea. (no, fem.)", answers: ["ninguna"] },
        { kind: "choice", id: "a5", prompt: "Correct:", options: ["No hay nada en la nevera.", "No hay algo en la nevera.", "Hay nada en la nevera."], answer: 0 },
        { kind: "choice", id: "a6", prompt: "— ¿Tienes algún libro de cocina? — No, no tengo ___.", options: ["ninguno", "ningún", "nada"], answer: 0 },
      ],
    },
    {
      id: "cantidades",
      title: "Quantities and containers",
      explanation:
        "Food shopping uses quantity + de: un kilo de tomates, medio kilo de queso, cien gramos de jamón, un litro de leche, una docena de huevos, una barra de pan, una lata de atún, un paquete de arroz, una botella de aceite.\n\nAt the market: ¿me pone...? (could you give me...?), ¿algo más? (anything else?), nada más, gracias.",
      exercises: [
        { kind: "fill", id: "c1", prompt: "Una ___ de huevos. (12)", answers: ["docena"] },
        { kind: "fill", id: "c2", prompt: "Una ___ de pan.", answers: ["barra"] },
        { kind: "fill", id: "c3", prompt: "Una ___ de atún. (tin)", answers: ["lata"] },
        { kind: "choice", id: "c4", prompt: "Half a kilo:", options: ["medio kilo", "media kilo", "mitad kilo"], answer: 0 },
        { kind: "choice", id: "c5", prompt: "The shopkeeper asks \"¿Algo más?\". You're finished:", options: ["Nada más, gracias.", "Algo no.", "Ninguno más."], answer: 0 },
      ],
    },
    {
      id: "se-impersonal",
      title: "Impersonal se: instructions and recipes",
      explanation:
        "Se + verb (3rd person) describes how things are done without saying who: se corta la cebolla, se cortan los tomates (plural noun → plural verb). Recipes, instructions and rules often use it.\n\nAlso for general statements: en España se cena tarde; aquí se habla español.",
      exercises: [
        { kind: "fill", id: "s1", prompt: "Primero se ___ las patatas. (pelar)", answers: ["pelan"] },
        { kind: "fill", id: "s2", prompt: "Después se ___ el agua con la sal. (mezclar)", answers: ["mezcla"] },
        { kind: "fill", id: "s3", prompt: "En España se ___ muy tarde. (cenar)", answers: ["cena"] },
        { kind: "choice", id: "s4", prompt: "\"Rice is added\":", options: ["Se añade el arroz.", "Se añaden el arroz.", "Añade se el arroz."], answer: 0 },
        { kind: "choice", id: "s5", prompt: "\"Flats are sold\" (sign):", options: ["Se vende pisos.", "Se venden pisos.", "Venden se pisos."], answer: 1 },
      ],
    },
  ],
  reading: [
    {
      id: "anuncios",
      title: "Anuncios de segunda mano",
      text:
        "SE VENDE bicicleta de montaña, talla M, en muy buen estado. Solo tiene dos años. La vendo porque me voy a vivir al extranjero. Precio: 180 euros (nueva costó 450). Interesados, llamar a Javi por las tardes.\n\nSE VENDE mesa de comedor de madera con seis sillas. Tiene algunas marcas, pero ningún problema importante. Ideal para familias. 120 euros. Hay que recogerla en Zaragoza, no hago envíos.\n\nSE BUSCA libro de cocina «La cocina de mi abuela», primera edición. Alguien me lo regaló hace años y lo perdí en una mudanza. Pago bien. Escribir a lucia.libros@ejemplo.es.",
      glossary: [
        { es: "en buen estado", en: "in good condition" },
        { es: "el extranjero", en: "abroad" },
        { es: "la madera", en: "wood" },
        { es: "recoger", en: "to pick up" },
        { es: "el envío", en: "shipping, delivery" },
        { es: "la mudanza", en: "house move" },
      ],
      questions: [
        { kind: "choice", id: "q1", prompt: "¿Por qué vende Javi la bicicleta?", options: ["Porque está rota", "Porque se va a vivir fuera", "Porque es pequeña"], answer: 1 },
        { kind: "choice", id: "q2", prompt: "¿Cuánto costó la bicicleta nueva?", options: ["180 €", "450 €", "120 €"], answer: 1 },
        { kind: "choice", id: "q3", prompt: "¿Qué hay que hacer para comprar la mesa?", options: ["Recogerla en Zaragoza", "Pagar el envío", "Llamar por la mañana"], answer: 0 },
        { kind: "choice", id: "q4", prompt: "¿Qué busca Lucía?", options: ["Una mesa", "Un libro de cocina", "Una bicicleta"], answer: 1 },
      ],
    },
  ],
  writing: [
    {
      id: "anuncio",
      title: "Write an ad",
      instructions: "Write a second-hand ad to sell something you no longer use, and a short recipe of a dish from your country.",
      points: ["What you sell, condition and price", "Why you sell it and how to contact you", "Recipe: ingredients with quantities", "Steps using se (se corta, se añade...)"],
      minWords: 60,
      maxWords: 80,
    },
  ],
  speaking: [
    {
      id: "mercado",
      title: "At the market",
      goal: "Buy ingredients for a recipe at a market stall: ask for quantities, prices, and whether they have something.",
      tutorRole: "a chatty stallholder at the Mercado Central in Valencia selling fruit, vegetables, eggs and rice, using ¿algo más? and quantities",
      opener: "¡Buenos días! ¿Qué le pongo hoy?",
      targets: ["Cantidades", "Algo / nada / algún / ningún", "¿Me pone...?"],
    },
    {
      id: "compraventa",
      title: "Buy a second-hand bike",
      goal: "Call Javi about his bike ad. Ask about its condition, try to get a better price and arrange to see it.",
      tutorRole: "Javi, selling a mountain bike for 180 euros, willing to go down to 160 but not lower",
      opener: "¿Diga? Sí, soy Javi. ¿Llamas por la bici?",
      targets: ["Comprar y vender", "Pretérito perfecto / indefinido", "Indefinidos"],
    },
  ],
  vocab: [
    { es: "de segunda mano", en: "second-hand" },
    { es: "vender / comprar", en: "to sell / buy" },
    { es: "el anuncio", en: "advert" },
    { es: "en buen estado", en: "in good condition" },
    { es: "un kilo de", en: "a kilo of" },
    { es: "una docena de", en: "a dozen" },
    { es: "una lata de", en: "a tin of" },
    { es: "¿Me pone...?", en: "Can I have...? (shop)" },
    { es: "¿Algo más?", en: "Anything else?" },
    { es: "cortar / pelar", en: "to cut / peel" },
    { es: "hervir", en: "to boil" },
    { es: "añadir", en: "to add" },
    { es: "la dieta mediterránea", en: "Mediterranean diet" },
  ],
};
