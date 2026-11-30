import type { UnitContent } from "@/lib/types";

export const a2u7: UnitContent = {
  unitId: "a2-u7",
  intro: "Give advice and instructions with affirmative and negative commands, talk about moods, and express wishes with your first subjunctive.",
  grammar: [
    {
      id: "imperativo",
      title: "Affirmative and negative commands",
      explanation:
        "Affirmative tú = él form of the present (come, bebe, descansa), with irregulars (haz, ven, pon, sal, ten, di, ve, sé). Usted uses the opposite vowel: descanse, coma, beba.\n\nNegative commands use the subjunctive for every person: no comas, no bebas, no salgas, no vayas; usted: no coma, no salga.\n\nPronouns go at the end of affirmative commands (tómalo, acuéstate) but before negative ones (no lo tomes, no te acuestes tarde).",
      table: {
        head: ["", "tú +", "tú −", "usted +", "usted −"],
        rows: [
          ["descansar", "descansa", "no descanses", "descanse", "no descanse"],
          ["beber", "bebe", "no bebas", "beba", "no beba"],
          ["salir", "sal", "no salgas", "salga", "no salga"],
          ["hacer", "haz", "no hagas", "haga", "no haga"],
          ["ir", "ve", "no vayas", "vaya", "no vaya"],
        ],
      },
      exercises: [
        { kind: "fill", id: "i1", prompt: "No ___ café por la noche. (beber, tú)", answers: ["bebas"] },
        { kind: "fill", id: "i2", prompt: "___ ejercicio tres veces por semana. (hacer, tú)", answers: ["haz"] },
        { kind: "fill", id: "i3", prompt: "No ___ tarde, mañana tienes un examen. (acostarse, tú)", answers: ["te acuestes"] },
        { kind: "fill", id: "i4", prompt: "Señor, ___ esta pastilla cada ocho horas. (tomar, usted)", answers: ["tome"] },
        { kind: "fill", id: "i5", prompt: "No ___ a trabajar hoy. Quédate en casa. (ir, tú)", answers: ["vayas"] },
        { kind: "choice", id: "i6", prompt: "The medicine? ___", options: ["Tómala después de comer.", "La toma después de comer.", "No la tomas."], answer: 0 },
      ],
    },
    {
      id: "estados",
      title: "Moods: estar + adjective, ser + adjective",
      explanation:
        "Mood is a temporary state, so it takes estar: estoy de buen / mal humor, está preocupado, estamos nerviosos, están enfadados.\n\nPersonality takes ser: es una persona nerviosa (always). Ponerse + adjective = to become: me pongo nervioso en los exámenes.",
      exercises: [
        { kind: "choice", id: "e1", prompt: "Hoy mi jefe ___ de mal humor.", options: ["es", "está"], answer: 1 },
        { kind: "choice", id: "e2", prompt: "Mi jefe ___ una persona muy seria.", options: ["es", "está"], answer: 0 },
        { kind: "fill", id: "e3", prompt: "Cuando hablo en público me ___ nerviosa. (ponerse)", answers: ["pongo"] },
        { kind: "fill", id: "e4", prompt: "¿Por qué ___ enfadados tus padres? (estar)", answers: ["están"] },
      ],
    },
    {
      id: "subjuntivo",
      title: "Present subjunctive for wishes",
      explanation:
        "To wish something for someone else, use que + subjunctive: ¡que te mejores! (get well), ¡que lo pases bien! (have fun), ¡que tengas suerte! Also espero que + subjunctive: espero que vengas.\n\nForm: take the yo present, drop -o, add the opposite vowel endings. -ar → -e: hablar → hable, hables, hable, hablemos, habléis, hablen. -er / -ir → -a: tener (tengo) → tenga, tengas... Irregular: ser → sea, ir → vaya, estar → esté, haber → haya, saber → sepa, dar → dé.\n\nSame subject: quiero viajar (infinitive). Different subject: quiero que viajes (subjunctive).",
      exercises: [
        { kind: "fill", id: "s1", prompt: "¡Que te ___! (mejorarse)", answers: ["mejores"] },
        { kind: "fill", id: "s2", prompt: "¡Que ___ un buen viaje! (tener, tú)", answers: ["tengas"] },
        { kind: "fill", id: "s3", prompt: "Espero que ___ un día estupendo. (ser)", answers: ["sea"] },
        { kind: "fill", id: "s4", prompt: "Quiero que ___ a mi fiesta. (venir, tú)", answers: ["vengas"] },
        { kind: "choice", id: "s5", prompt: "Correct:", options: ["Quiero que estudio más.", "Quiero estudiar más.", "Quiero que estudiar más."], answer: 1 },
        { kind: "choice", id: "s6", prompt: "Before an exam you say to a friend:", options: ["¡Que tengas suerte!", "¡Que te mejores!", "¡Que aproveche!"], answer: 0 },
      ],
    },
  ],
  reading: [
    {
      id: "consejos",
      title: "Diez consejos para dormir mejor",
      text:
        "¿Te despiertas cansado? Muchas personas duermen menos de siete horas. Aquí tienes algunos consejos de expertos:\n\n1. Acuéstate y levántate a la misma hora todos los días, también el fin de semana.\n2. No tomes café ni bebidas energéticas después de las cinco de la tarde.\n3. No uses el móvil en la cama: la luz de la pantalla engaña a tu cerebro.\n4. Haz ejercicio, pero no justo antes de dormir.\n5. Cena ligero y no muy tarde.\n6. Si no puedes dormir después de veinte minutos, levántate y lee un poco.\n\nY lo más importante: no te preocupes si una noche duermes mal. Es normal. ¡Que descanses!",
      glossary: [
        { es: "el consejo", en: "advice, tip" },
        { es: "engañar", en: "to trick" },
        { es: "el cerebro", en: "brain" },
        { es: "ligero", en: "light (meal)" },
        { es: "preocuparse", en: "to worry" },
      ],
      questions: [
        { kind: "choice", id: "q1", prompt: "Según el texto, el fin de semana...", options: ["puedes dormir hasta tarde", "debes mantener el mismo horario", "no importa el horario"], answer: 1 },
        { kind: "choice", id: "q2", prompt: "¿Qué no debes hacer después de las cinco?", options: ["Hacer ejercicio", "Tomar café", "Cenar"], answer: 1 },
        { kind: "choice", id: "q3", prompt: "¿Por qué no usar el móvil en la cama?", options: ["Hace ruido", "La luz engaña al cerebro", "Es caro"], answer: 1 },
        { kind: "choice", id: "q4", prompt: "Si no puedes dormir después de veinte minutos...", options: ["toma un café", "levántate y lee", "mira el móvil"], answer: 1 },
      ],
    },
  ],
  writing: [
    {
      id: "consejos",
      title: "Advice for a friend",
      instructions: "A friend writes that they are stressed and sleep badly before an important exam. Reply with advice. This mirrors a DELE A2 email reply.",
      points: ["Show understanding of how they feel", "Three things they should do (affirmative commands)", "Two things they shouldn't do (negative commands)", "End with a wish (¡Que...!)"],
      minWords: 60,
      maxWords: 80,
    },
  ],
  speaking: [
    {
      id: "farmacia",
      title: "At the pharmacy",
      goal: "Explain to the pharmacist that you sleep badly and feel stressed. Get advice and understand how to take a remedy.",
      tutorRole: "a caring pharmacist in Spain who gives advice with usted commands (tome, no beba, haga) and wishes the customer well",
      opener: "Buenas tardes. ¿Qué le pasa? Le veo cansado o cansada.",
      targets: ["Imperativo afirmativo y negativo", "Estados de ánimo"],
    },
    {
      id: "deseos",
      title: "Good wishes",
      goal: "Your friend has a lot going on: an exam, a trip, a cold and a birthday. React to each piece of news with the right wish.",
      tutorRole: "a friend who shares several pieces of personal news one at a time and waits for the learner to react with a wish",
      opener: "¡Uf, qué semana! Mañana tengo el examen de conducir y estoy nerviosísimo.",
      targets: ["Que + subjuntivo", "Espero que + subjuntivo"],
    },
  ],
  vocab: [
    { es: "el consejo", en: "advice" },
    { es: "deberías + inf.", en: "you should" },
    { es: "estar de buen / mal humor", en: "to be in a good / bad mood" },
    { es: "enfadado/a", en: "angry" },
    { es: "estresado/a", en: "stressed" },
    { es: "ponerse nervioso/a", en: "to get nervous" },
    { es: "relajarse", en: "to relax" },
    { es: "¡Que te mejores!", en: "Get well soon!" },
    { es: "¡Que lo pases bien!", en: "Have fun!" },
    { es: "¡Que tengas suerte!", en: "Good luck!" },
    { es: "¡Que aproveche!", en: "Enjoy your meal!" },
    { es: "los hábitos saludables", en: "healthy habits" },
  ],
};
