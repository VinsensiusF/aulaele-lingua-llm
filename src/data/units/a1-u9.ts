import type { UnitContent } from "@/lib/types";

export const a1u9: UnitContent = {
  unitId: "a1-u9",
  intro: "Go shopping: ask for prices and sizes, describe clothes and colours, and compare cities.",
  grammar: [
    {
      id: "od",
      title: "Direct object pronouns: lo, la, los, las",
      explanation:
        "To avoid repeating a thing, replace it with lo (masc.), la (fem.), los, las. The pronoun goes before the verb: ¿El jersey? Lo compro. ¿Las botas? No las quiero.\n\nWith an infinitive it can go at the end: me lo voy a probar = voy a probármelo. Me, te, nos, os work the same way for people: ¿Me ayudas?",
      exercises: [
        { kind: "fill", id: "o1", prompt: "— ¿Te gusta esta camisa? — Sí, ___ compro.", answers: ["la"] },
        { kind: "fill", id: "o2", prompt: "— ¿Dónde están mis zapatos? — No ___ sé.", answers: ["lo"], explain: "\"No lo sé\" is fixed: lo refers to the whole idea." },
        { kind: "fill", id: "o3", prompt: "— ¿Compras los pantalones? — No, no ___ compro, son caros.", answers: ["los"] },
        { kind: "fill", id: "o4", prompt: "— ¿Tienes las entradas? — Sí, ___ tengo aquí.", answers: ["las"] },
        { kind: "choice", id: "o5", prompt: "— ¿Puedo probarme este abrigo? — Sí, claro, puede ___.", options: ["probárselo", "probarlo se", "lo probar"], answer: 0 },
      ],
    },
    {
      id: "colores",
      title: "Clothes and colours: agreement",
      explanation:
        "Colours are adjectives and go after the noun. Colours ending in -o change for gender and number: una falda roja, unos zapatos negros. Colours ending in -e or a consonant only change for number: una camisa verde, unas camisas azules.\n\nColours from nouns (naranja, rosa) usually stay the same: unas camisetas naranja.",
      exercises: [
        { kind: "fill", id: "c1", prompt: "Llevo una chaqueta ___. (negro)", answers: ["negra"] },
        { kind: "fill", id: "c2", prompt: "Me gustan esos zapatos ___. (marrón)", answers: ["marrones"] },
        { kind: "fill", id: "c3", prompt: "Busco unas camisas ___. (blanco)", answers: ["blancas"] },
        { kind: "fill", id: "c4", prompt: "Tiene los ojos ___. (azul)", answers: ["azules"] },
        { kind: "choice", id: "c5", prompt: "Correct:", options: ["un jersey amarilla", "un jersey amarillo", "un amarillo jersey"], answer: 1 },
      ],
    },
    {
      id: "comparativos",
      title: "Comparisons and demonstratives",
      explanation:
        "más + adjective + que (more... than), menos + adjective + que (less... than), tan + adjective + como (as... as): Madrid es más grande que Toledo. Irregular: mejor (better), peor (worse), mayor (older), menor (younger).\n\nDemonstratives by distance: este (here, near me), ese (near you), aquel (over there). ¿Cuánto cuesta esta camiseta? ¿Y esos pantalones?",
      exercises: [
        { kind: "fill", id: "m1", prompt: "Toledo es ___ pequeño que Madrid.", answers: ["más"] },
        { kind: "fill", id: "m2", prompt: "Este hotel es ___ caro como el otro. (as)", answers: ["tan"] },
        { kind: "fill", id: "m3", prompt: "La paella de mi madre es ___ que la del restaurante. (better)", answers: ["mejor"] },
        { kind: "choice", id: "m4", prompt: "My sister is older than me:", options: ["Mi hermana es más mayor que yo.", "Mi hermana es mayor que yo.", "Mi hermana es mayor como yo."], answer: 1 },
        { kind: "choice", id: "m5", prompt: "The shoes over there:", options: ["estos zapatos", "esos zapatos", "aquellos zapatos"], answer: 2 },
      ],
    },
  ],
  reading: [
    {
      id: "rebajas",
      title: "Foro: ¿Barcelona o Buenos Aires para ir de compras?",
      text:
        "Usuario Sole_92: Viví dos años en Barcelona y ahora vivo en Buenos Aires. Para mí, Buenos Aires es mejor para comprar ropa. Es más barata que en Barcelona y hay muchas ferias de diseño en Palermo los fines de semana.\n\nUsuario Jordi_bcn: No estoy de acuerdo. Barcelona es más pequeña que Buenos Aires, pero tiene tiendas para todos: en el Born hay tiendas de diseñadores jóvenes y en enero las rebajas son increíbles. ¡Compré un abrigo negro de lana por cuarenta euros!\n\nUsuario Sole_92: Es verdad, las rebajas en España son muy buenas. Pero en Buenos Aires las tiendas están abiertas hasta muy tarde, ¡hasta las nueve o las diez de la noche!",
      glossary: [
        { es: "la ropa", en: "clothes" },
        { es: "la feria", en: "fair, market" },
        { es: "las rebajas", en: "the sales" },
        { es: "estar de acuerdo", en: "to agree" },
        { es: "la lana", en: "wool" },
      ],
      questions: [
        { kind: "choice", id: "q1", prompt: "Según Sole, la ropa en Buenos Aires es...", options: ["más cara que en Barcelona", "más barata que en Barcelona", "tan cara como en Barcelona"], answer: 1 },
        { kind: "choice", id: "q2", prompt: "¿Qué hay en Palermo los fines de semana?", options: ["Rebajas", "Ferias de diseño", "Tiendas cerradas"], answer: 1 },
        { kind: "choice", id: "q3", prompt: "¿Qué compró Jordi?", options: ["Un abrigo negro", "Un jersey de lana", "Unos zapatos"], answer: 0 },
        { kind: "choice", id: "q4", prompt: "¿Qué ventaja tienen las tiendas de Buenos Aires según Sole?", options: ["Tienen rebajas en enero", "Cierran muy tarde", "Son más pequeñas"], answer: 1 },
      ],
    },
  ],
  writing: [
    {
      id: "compras",
      title: "Compare two cities",
      instructions: "Write a forum post comparing your city with another city you know for shopping or going out.",
      points: ["Which city is bigger, cheaper, better", "A shop or market you recommend", "Something you bought there (colour, price)"],
      minWords: 50,
      maxWords: 70,
    },
  ],
  speaking: [
    {
      id: "tienda",
      title: "In a clothes shop",
      goal: "Buy a jacket for a party. Ask for your size and a colour, try it on, ask the price and pay.",
      tutorRole: "a helpful shop assistant in a clothes shop in Barcelona during the January sales, using usted; jackets cost 60 euros, now 40",
      opener: "Hola, buenas tardes. ¿Le puedo ayudar en algo?",
      targets: ["¿Cuánto cuesta?", "Colores", "Lo / la / los / las", "Este / ese / aquel"],
    },
  ],
  vocab: [
    { es: "la camisa", en: "shirt" },
    { es: "la camiseta", en: "T-shirt" },
    { es: "el jersey", en: "jumper, sweater" },
    { es: "los pantalones", en: "trousers" },
    { es: "la falda", en: "skirt" },
    { es: "el vestido", en: "dress" },
    { es: "el abrigo", en: "coat" },
    { es: "los zapatos", en: "shoes" },
    { es: "la talla", en: "clothes size" },
    { es: "el probador", en: "fitting room" },
    { es: "¿Cuánto cuesta?", en: "How much is it?" },
    { es: "barato / caro", en: "cheap / expensive" },
    { es: "pagar con tarjeta", en: "to pay by card" },
  ],
};
