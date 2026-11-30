import type { UnitContent } from "@/lib/types";

export const a1u4: UnitContent = {
  unitId: "a1-u4",
  intro: "Describe your home, its rooms and furniture, and book a hotel room.",
  grammar: [
    {
      id: "articulos",
      title: "Articles: el, la, un, una",
      explanation:
        "Definite articles (the): el (masc.), la (fem.), los, las. Indefinite (a, some): un, una, unos, unas.\n\nUse un / una to introduce something new; use el / la when it is already known or unique: en mi casa hay un salón; el salón es grande.\n\nMost nouns ending in -o are masculine, in -a feminine. Learn exceptions: el sofá, el día, la mano. Nouns in -ción are feminine: la habitación.",
      exercises: [
        { kind: "fill", id: "a1", prompt: "En mi piso hay ___ terraza pequeña.", answers: ["una"] },
        { kind: "fill", id: "a2", prompt: "___ cocina es muy moderna.", answers: ["la"] },
        { kind: "fill", id: "a3", prompt: "Tengo ___ sofá rojo.", answers: ["un"] },
        { kind: "fill", id: "a4", prompt: "___ habitaciones son grandes.", answers: ["las"] },
        { kind: "choice", id: "a5", prompt: "Which is correct?", options: ["la sofá", "el sofá", "los sofá"], answer: 1 },
        { kind: "choice", id: "a6", prompt: "Which is correct?", options: ["el habitación", "la habitación", "un habitación"], answer: 1 },
      ],
    },
    {
      id: "hay-esta",
      title: "Hay or está(n)?",
      explanation:
        "Hay (there is / there are) introduces things: hay un armario en el dormitorio, hay dos baños. Use it with un, una, numbers, mucho, or no article. Hay never changes.\n\nEstá / están say where a specific thing is: el armario está en el dormitorio, las toallas están en el baño. Use it with el, la, mi, names.",
      exercises: [
        { kind: "choice", id: "h1", prompt: "En el salón ___ una televisión.", options: ["hay", "está", "están"], answer: 0 },
        { kind: "choice", id: "h2", prompt: "La televisión ___ en el salón.", options: ["hay", "está", "es"], answer: 1 },
        { kind: "choice", id: "h3", prompt: "¿Dónde ___ mis llaves?", options: ["hay", "está", "están"], answer: 2 },
        { kind: "choice", id: "h4", prompt: "En mi calle ___ muchos bares.", options: ["hay", "están", "son"], answer: 0 },
        { kind: "fill", id: "h5", prompt: "¿___ un supermercado cerca?", answers: ["hay"] },
        { kind: "fill", id: "h6", prompt: "El baño ___ al lado de la cocina.", answers: ["está"] },
      ],
    },
    {
      id: "ordinales",
      title: "Ordinal numbers: floors",
      explanation:
        "primero, segundo, tercero, cuarto, quinto, sexto, séptimo, octavo, noveno, décimo. Before a masculine noun, primero and tercero lose the -o: el primer piso, el tercer piso.\n\nIn Spanish addresses, 3.º B means tercer piso, puerta B. The ground floor is la planta baja.",
      exercises: [
        { kind: "fill", id: "o1", prompt: "Vivo en el ___ piso. (1.º)", answers: ["primer"] },
        { kind: "fill", id: "o2", prompt: "Mi oficina está en la ___ planta. (5.ª)", answers: ["quinta"] },
        { kind: "choice", id: "o3", prompt: "3.º", options: ["tercero piso", "tercer piso", "tres piso"], answer: 1 },
        { kind: "choice", id: "o4", prompt: "The ground floor is...", options: ["la planta baja", "el primer piso", "el sótano"], answer: 0 },
      ],
    },
  ],
  reading: [
    {
      id: "anuncio",
      title: "Se alquila piso en Córdoba",
      text:
        "Se alquila piso en el centro de Córdoba, cerca de la Mezquita. Está en un cuarto piso con ascensor.\n\nEl piso tiene tres dormitorios, un salón con balcón, una cocina equipada y dos baños. En el dormitorio principal hay una cama de matrimonio y un armario grande. Los otros dos dormitorios son pequeños, perfectos para estudiantes.\n\nEl edificio tiene un patio típico cordobés con muchas flores. Hay un supermercado y una parada de autobús en la misma calle. Precio: 850 euros al mes. No se permiten animales.",
      glossary: [
        { es: "se alquila", en: "for rent" },
        { es: "el ascensor", en: "lift, elevator" },
        { es: "equipada", en: "fitted, equipped" },
        { es: "la cama de matrimonio", en: "double bed" },
        { es: "la parada de autobús", en: "bus stop" },
      ],
      questions: [
        { kind: "choice", id: "q1", prompt: "¿En qué piso está?", options: ["En el primero", "En el cuarto", "En la planta baja"], answer: 1 },
        { kind: "choice", id: "q2", prompt: "¿Cuántos baños tiene?", options: ["Uno", "Dos", "Tres"], answer: 1 },
        { kind: "choice", id: "q3", prompt: "¿Qué hay en el dormitorio principal?", options: ["Un balcón", "Una cama de matrimonio y un armario", "Dos camas pequeñas"], answer: 1 },
        { kind: "choice", id: "q4", prompt: "¿Qué hay en la misma calle?", options: ["La Mezquita", "Un supermercado y una parada de autobús", "Un patio"], answer: 1 },
        { kind: "choice", id: "q5", prompt: "Verdadero o falso: puedes vivir allí con tu gato.", options: ["Verdadero", "Falso"], answer: 1 },
      ],
    },
  ],
  writing: [
    {
      id: "mi-casa",
      title: "Describe your home",
      instructions: "Write an email to a friend who is coming to stay, describing your home.",
      points: ["Where it is and which floor", "The rooms", "What there is in your bedroom or living room", "Where the guest will sleep"],
      minWords: 50,
      maxWords: 70,
    },
  ],
  speaking: [
    {
      id: "hotel",
      title: "Book a hotel room",
      goal: "Phone a hotel in Córdoba to book a room: dates, number of people, type of room, price and whether breakfast is included.",
      tutorRole: "a receptionist at a small hotel in Córdoba taking a phone booking, using usted",
      opener: "Hotel Los Patios, buenos días. ¿En qué puedo ayudarle?",
      targets: ["Hay / está", "Números", "Usted"],
    },
    {
      id: "piso",
      title: "Show your flat",
      goal: "A friend video-calls you and wants a tour of your home. Describe the rooms and where things are.",
      tutorRole: "a curious friend on a video call who asks about each room of the learner's home",
      opener: "¡Hola! ¿Qué tal el piso nuevo? ¿Cómo es? ¡Enséñamelo!",
      targets: ["Hay / está(n)", "Muebles", "Artículos"],
    },
  ],
  vocab: [
    { es: "el piso", en: "flat; floor (storey)" },
    { es: "el salón", en: "living room" },
    { es: "la cocina", en: "kitchen" },
    { es: "el dormitorio", en: "bedroom" },
    { es: "el baño", en: "bathroom" },
    { es: "la terraza", en: "terrace, balcony" },
    { es: "la cama", en: "bed" },
    { es: "el armario", en: "wardrobe, cupboard" },
    { es: "la mesa", en: "table" },
    { es: "la silla", en: "chair" },
    { es: "la estantería", en: "bookshelf" },
    { es: "la ventana", en: "window" },
    { es: "una habitación doble", en: "a double room" },
    { es: "el desayuno incluido", en: "breakfast included" },
    { es: "quisiera reservar...", en: "I'd like to book..." },
  ],
};
