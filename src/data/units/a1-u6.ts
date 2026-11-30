import type { UnitContent } from "@/lib/types";

export const a1u6: UnitContent = {
  unitId: "a1-u6",
  intro: "Get around your neighbourhood: buy a metro ticket, follow and give instructions, ask for favours, and describe where you live.",
  grammar: [
    {
      id: "imperativo-irregular",
      title: "Irregular commands",
      explanation:
        "Common irregular tú commands: ir → ve, venir → ven, hacer → haz, poner → pon, salir → sal, tener → ten, decir → di, cerrar → cierra, volver → vuelve.\n\nPronouns attach to the end of commands: siéntate, dámelo. The written accent keeps the stress where it was.",
      table: {
        head: ["Infinitive", "tú command", "Example"],
        rows: [
          ["ir", "ve", "Ve a la farmacia."],
          ["venir", "ven", "Ven aquí."],
          ["hacer", "haz", "Haz los deberes."],
          ["poner", "pon", "Pon la mesa."],
          ["cerrar", "cierra", "Cierra la ventana."],
          ["coger", "coge", "Coge la línea 2."],
        ],
      },
      exercises: [
        { kind: "fill", id: "i1", prompt: "___ la puerta, por favor. Hace frío. (cerrar)", answers: ["cierra"] },
        { kind: "fill", id: "i2", prompt: "___ a mi casa esta tarde. (venir)", answers: ["ven"] },
        { kind: "fill", id: "i3", prompt: "___ la línea 3 y baja en Sol. (coger)", answers: ["coge"] },
        { kind: "fill", id: "i4", prompt: "___ la música más baja, por favor. (poner)", answers: ["pon"] },
        { kind: "choice", id: "i5", prompt: "Command of \"hacer\" (tú):", options: ["hace", "haz", "haces"], answer: 1 },
        { kind: "choice", id: "i6", prompt: "Command of \"ir\" (tú):", options: ["va", "ve", "vas"], answer: 1 },
      ],
    },
    {
      id: "favores",
      title: "Asking for favours: ¿puede(s) + infinitive?",
      explanation:
        "To ask politely, use poder + infinitive as a question: ¿Puedes abrir la ventana? (to a friend) ¿Puede repetir, por favor? (usted).\n\nTo answer: sí, claro / por supuesto (yes, of course) or lo siento, es que... (sorry, the thing is...).",
      exercises: [
        { kind: "fill", id: "f1", prompt: "¿___ (tú) ayudarme con la maleta?", answers: ["puedes"] },
        { kind: "fill", id: "f2", prompt: "Perdone, ¿___ (usted) hablar más despacio?", answers: ["puede"] },
        { kind: "choice", id: "f3", prompt: "Polite yes:", options: ["Sí, claro.", "Lo siento.", "Es que no."], answer: 0 },
        { kind: "order", id: "f4", prompt: "Put the words in order.", words: ["¿Puedes", "cerrar", "la", "ventana?"], answer: "¿Puedes cerrar la ventana?" },
      ],
    },
    {
      id: "ser-estar",
      title: "Ser or estar? Describing a place",
      explanation:
        "Ser describes what something is like (characteristics): mi barrio es tranquilo, es antiguo, es muy bonito.\n\nEstar says where it is: mi barrio está en el centro, está cerca del río. Estar is also for temporary states: hoy la calle está muy sucia.",
      exercises: [
        { kind: "choice", id: "s1", prompt: "Mi barrio ___ muy tranquilo.", options: ["es", "está"], answer: 0 },
        { kind: "choice", id: "s2", prompt: "La estación ___ al final de la calle.", options: ["es", "está"], answer: 1 },
        { kind: "choice", id: "s3", prompt: "Las casas ___ muy antiguas.", options: ["son", "están"], answer: 0 },
        { kind: "choice", id: "s4", prompt: "Hoy el parque ___ lleno de gente.", options: ["es", "está"], answer: 1 },
        { kind: "fill", id: "s5", prompt: "Salamanca ___ una ciudad preciosa.", answers: ["es"] },
        { kind: "fill", id: "s6", prompt: "Salamanca ___ en el oeste de España.", answers: ["está"] },
      ],
    },
  ],
  reading: [
    {
      id: "barrio",
      title: "Mi barrio: Lavapiés",
      text:
        "Vivo en Lavapiés, un barrio del centro de Madrid. Es un barrio antiguo, con calles estrechas y edificios de colores. Es muy multicultural: aquí viven personas de más de ochenta países.\n\nEn mi calle hay un mercado, dos teatros pequeños y muchos restaurantes indios, senegaleses y chinos. Por la noche es un barrio muy animado, con mucha gente en los bares.\n\nLo malo: no es un barrio tranquilo y los pisos son pequeños. Lo bueno: está muy bien comunicado. La estación de metro está a dos minutos de mi casa y en quince minutos estoy en el trabajo.",
      glossary: [
        { es: "estrecho/a", en: "narrow" },
        { es: "animado/a", en: "lively" },
        { es: "lo malo / lo bueno", en: "the bad thing / the good thing" },
        { es: "bien comunicado", en: "well connected (transport)" },
      ],
      questions: [
        { kind: "choice", id: "q1", prompt: "¿Cómo son las calles de Lavapiés?", options: ["Anchas y modernas", "Estrechas y antiguas", "Tranquilas"], answer: 1 },
        { kind: "choice", id: "q2", prompt: "¿Qué hay en su calle?", options: ["Un hospital", "Un mercado y teatros", "Un parque grande"], answer: 1 },
        { kind: "choice", id: "q3", prompt: "¿Qué es lo malo del barrio?", options: ["Está lejos del centro", "No es tranquilo y los pisos son pequeños", "No hay restaurantes"], answer: 1 },
        { kind: "choice", id: "q4", prompt: "¿Dónde está el metro?", options: ["A dos minutos de su casa", "A quince minutos", "En otro barrio"], answer: 0 },
      ],
    },
  ],
  writing: [
    {
      id: "mi-barrio",
      title: "Describe your neighbourhood",
      instructions: "Write a short text for a city blog about the neighbourhood where you live.",
      points: ["Where it is", "What it is like", "What there is (shops, transport, places)", "The good and the bad things"],
      minWords: 50,
      maxWords: 70,
    },
  ],
  speaking: [
    {
      id: "metro",
      title: "At the metro ticket office",
      goal: "Buy a metro ticket in Madrid and ask how to get to the Prado Museum: which line, where to change, which stop.",
      tutorRole: "a metro ticket office employee in Madrid who explains tickets (single ticket 1.50 euros, 10-trip card 12.20 euros) and directions using commands like coge, cambia, baja",
      opener: "Buenos días, ¿qué desea?",
      targets: ["Imperativo", "¿Puede + infinitivo?", "Números"],
    },
    {
      id: "favores",
      title: "Favours with a flatmate",
      goal: "You are going away for the weekend. Ask your flatmate for some favours: water the plants, feed the cat, collect a package.",
      tutorRole: "a slightly lazy but friendly flatmate who agrees to some favours and makes excuses for others",
      opener: "¿Qué tal? Te veo con la maleta. ¿Te vas de viaje?",
      targets: ["¿Puedes + infinitivo?", "Imperativo", "Sí, claro / Lo siento, es que..."],
    },
  ],
  vocab: [
    { es: "el barrio", en: "neighbourhood" },
    { es: "la calle", en: "street" },
    { es: "la plaza", en: "square" },
    { es: "el metro", en: "underground" },
    { es: "la línea", en: "line" },
    { es: "la parada", en: "stop" },
    { es: "el billete", en: "ticket" },
    { es: "cambiar de línea", en: "to change lines" },
    { es: "bajar(se) en", en: "to get off at" },
    { es: "tranquilo/a", en: "quiet" },
    { es: "ruidoso/a", en: "noisy" },
    { es: "cerca de / lejos de", en: "near / far from" },
    { es: "¿Me puedes ayudar?", en: "Can you help me?" },
  ],
};
