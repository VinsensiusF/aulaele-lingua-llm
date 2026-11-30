import type { UnitContent } from "@/lib/types";

export const a1u7: UnitContent = {
  unitId: "a1-u7",
  intro: "Make plans with friends: arrange to meet, accept or turn down invitations, say what you are doing right now, and describe people.",
  grammar: [
    {
      id: "estar-gerundio",
      title: "Estar + gerund: what is happening now",
      explanation:
        "Use estar + gerund for actions in progress: estoy estudiando (I am studying right now).\n\nGerund: -ar → -ando (hablar → hablando), -er / -ir → -iendo (comer → comiendo, escribir → escribiendo). Irregular: leer → leyendo, dormir → durmiendo.\n\nWith reflexive verbs the pronoun goes before estar or on the end of the gerund: me estoy duchando = estoy duchándome.",
      exercises: [
        { kind: "fill", id: "g1", prompt: "Ahora no puedo hablar, ___ trabajando. (yo)", answers: ["estoy"] },
        { kind: "fill", id: "g2", prompt: "Mis hijos están ___ la tele. (ver)", answers: ["viendo"] },
        { kind: "fill", id: "g3", prompt: "¿Qué estás ___? (hacer)", answers: ["haciendo"] },
        { kind: "fill", id: "g4", prompt: "Carmen está ___ un libro. (leer)", answers: ["leyendo"] },
        { kind: "fill", id: "g5", prompt: "El bebé está ___. (dormir)", answers: ["durmiendo"] },
        { kind: "choice", id: "g6", prompt: "\"I'm showering\":", options: ["Me estoy duchando.", "Estoy me duchando.", "Estoy ducho."], answer: 0 },
      ],
    },
    {
      id: "quedar",
      title: "Making plans: quedar, invitations",
      explanation:
        "Quedar = to arrange to meet: ¿quedamos el sábado? ¿Dónde quedamos? ¿A qué hora quedamos?\n\nInvite: ¿Quieres ir al cine? ¿Te apetece tomar algo? Accept: ¡Vale! / ¡Genial! / Sí, perfecto. Decline politely: Lo siento, no puedo, es que tengo que trabajar. Tener que + infinitive = to have to.",
      exercises: [
        { kind: "fill", id: "q1", prompt: "¿A qué hora ___? (we meet: quedar)", answers: ["quedamos"] },
        { kind: "choice", id: "q2", prompt: "A polite refusal:", options: ["Lo siento, no puedo, es que tengo un examen.", "No quiero.", "Vale, perfecto."], answer: 0 },
        { kind: "fill", id: "q3", prompt: "No puedo, ___ que estudiar. (tener, yo)", answers: ["tengo"] },
        { kind: "fill", id: "q4", prompt: "¿Te ___ ir a la playa mañana? (fancy: apetecer)", answers: ["apetece"] },
        { kind: "order", id: "q5", prompt: "Put the words in order.", words: ["¿Quieres", "venir", "a", "mi", "fiesta?"], answer: "¿Quieres venir a mi fiesta?" },
      ],
    },
    {
      id: "descripciones",
      title: "Describing people",
      explanation:
        "Physical description: ser + adjective (es alto, es morena, es delgada) and tener + noun (tiene el pelo largo, tiene los ojos azules, tiene barba). Llevar for clothes and glasses: lleva gafas.\n\nCharacter: ser + adjective: es simpático, es tímida, es muy divertido.",
      exercises: [
        { kind: "choice", id: "d1", prompt: "Ana ___ el pelo rizado.", options: ["es", "tiene", "está"], answer: 1 },
        { kind: "choice", id: "d2", prompt: "Mi hermano ___ muy alto.", options: ["es", "tiene", "lleva"], answer: 0 },
        { kind: "choice", id: "d3", prompt: "Mi profesor ___ gafas.", options: ["es", "lleva", "está"], answer: 1 },
        { kind: "fill", id: "d4", prompt: "Lucía es muy ___. Habla con todo el mundo. (friendly)", answers: ["simpática", "abierta"] },
        { kind: "fill", id: "d5", prompt: "Pedro tiene los ojos ___. (green)", answers: ["verdes"] },
      ],
    },
  ],
  reading: [
    {
      id: "chat",
      title: "Mensajes: ¿quedamos?",
      text:
        "Irene: ¡Hola, Pablo! ¿Qué estás haciendo?\nPablo: Estoy estudiando para el examen de mañana. ¡Qué aburrido!\nIrene: Oye, el viernes es el cumpleaños de Sara. ¿Te apetece ir a cenar con nosotras?\nPablo: ¡Claro! ¿Dónde quedamos?\nIrene: En la puerta del restaurante mexicano de la calle Toledo, a las nueve.\nPablo: Uf, a las nueve no puedo, es que salgo del trabajo a las nueve y media. ¿Quedamos a las diez?\nIrene: Vale, a las diez. Por cierto, viene también mi primo Álex. Es alto, moreno, tiene barba y lleva siempre una gorra roja. Es muy divertido.\nPablo: ¡Genial! Hasta el viernes.",
      glossary: [
        { es: "aburrido", en: "boring" },
        { es: "la puerta", en: "door, entrance" },
        { es: "por cierto", en: "by the way" },
        { es: "la gorra", en: "cap" },
      ],
      questions: [
        { kind: "choice", id: "q1", prompt: "¿Qué está haciendo Pablo?", options: ["Trabajando", "Estudiando", "Cenando"], answer: 1 },
        { kind: "choice", id: "q2", prompt: "¿Por qué quedan el viernes?", options: ["Es el cumpleaños de Sara", "Hay un examen", "Es el cumpleaños de Álex"], answer: 0 },
        { kind: "choice", id: "q3", prompt: "¿A qué hora quedan al final?", options: ["A las nueve", "A las nueve y media", "A las diez"], answer: 2 },
        { kind: "choice", id: "q4", prompt: "¿Cómo es Álex?", options: ["Rubio y tímido", "Alto, moreno y divertido", "Bajo y serio"], answer: 1 },
      ],
    },
  ],
  writing: [
    {
      id: "invitacion",
      title: "Invite a friend",
      instructions: "Write a message inviting a friend to do something this weekend.",
      points: ["Ask what they are doing", "Invite them to an activity", "Say when and where you meet", "Describe another person who is coming"],
      minWords: 40,
      maxWords: 60,
    },
  ],
  speaking: [
    {
      id: "quedar",
      title: "Make plans by phone",
      goal: "Call your friend Irene and arrange to go out this weekend. Agree on the activity, day, time and place.",
      tutorRole: "Irene, a busy friend who is cooking when the learner calls; she is free only on Saturday evening and suggests alternatives",
      opener: "¿Sí? ¡Hola! Perdona, estoy cocinando. ¿Qué tal?",
      targets: ["Quedar", "Estar + gerundio", "Aceptar y rechazar"],
    },
    {
      id: "describir",
      title: "Find someone in a crowd",
      goal: "You are meeting a friend's cousin at a busy train station. Describe yourself on the phone so he can find you, and ask what he looks like.",
      tutorRole: "Álex, Irene's cousin, waiting at a crowded station, asking the learner what they look like and what they are wearing",
      opener: "¡Hola! Soy Álex, el primo de Irene. Estoy en la estación, pero hay muchísima gente. ¿Cómo eres?",
      targets: ["Ser / tener / llevar", "Estar + gerundio"],
    },
  ],
  vocab: [
    { es: "quedar", en: "to arrange to meet" },
    { es: "¿Te apetece...?", en: "Do you fancy...?" },
    { es: "¡Vale!", en: "OK!" },
    { es: "tener que + inf.", en: "to have to" },
    { es: "alto/a / bajo/a", en: "tall / short" },
    { es: "rubio/a / moreno/a", en: "blond / dark-haired" },
    { es: "delgado/a", en: "slim" },
    { es: "el pelo largo / corto", en: "long / short hair" },
    { es: "la barba", en: "beard" },
    { es: "simpático/a", en: "nice, friendly" },
    { es: "tímido/a", en: "shy" },
    { es: "divertido/a", en: "fun" },
    { es: "dejar un recado", en: "to leave a message" },
  ],
};
