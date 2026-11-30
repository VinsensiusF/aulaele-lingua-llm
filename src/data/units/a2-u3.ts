import type { UnitContent } from "@/lib/types";

export const a2u3: UnitContent = {
  unitId: "a2-u3",
  intro: "Describe family and personality, talk about recent experiences with the pretérito perfecto, and explain customs and rules.",
  grammar: [
    {
      id: "ser-estar-adj",
      title: "Ser and estar with adjectives",
      explanation:
        "Ser + adjective describes how someone or something is by nature: Ana es alegre, es muy trabajadora.\n\nEstar + adjective describes a state or change at a moment: hoy Ana está triste, está cansada, está muy guapa con ese vestido.\n\nSome adjectives change meaning: ser aburrido (boring) / estar aburrido (bored); ser listo (clever) / estar listo (ready).",
      exercises: [
        { kind: "choice", id: "s1", prompt: "Mi abuelo ___ muy generoso.", options: ["es", "está"], answer: 0 },
        { kind: "choice", id: "s2", prompt: "Hoy ___ cansada, dormí muy poco.", options: ["soy", "estoy"], answer: 1 },
        { kind: "choice", id: "s3", prompt: "La película ___ aburrida. Me dormí.", options: ["era", "estaba"], answer: 0, explain: "The film itself was boring: ser." },
        { kind: "choice", id: "s4", prompt: "¿Ya ___ listos? Nos vamos.", options: ["sois", "estáis"], answer: 1, explain: "Estar listo = ready." },
        { kind: "fill", id: "s5", prompt: "Mi hermana ___ nerviosa porque mañana tiene un examen.", answers: ["está"] },
        { kind: "fill", id: "s6", prompt: "Mis primos ___ muy simpáticos.", answers: ["son"] },
      ],
    },
    {
      id: "perfecto",
      title: "Pretérito perfecto: recent and life experiences",
      explanation:
        "haber (he, has, ha, hemos, habéis, han) + participle (-ar → -ado, -er / -ir → -ido): he comido, has vivido.\n\nIn Spain it is used for actions in a time period that is not finished (hoy, esta semana, este año) and for life experience (alguna vez, nunca, ya, todavía no).\n\nIrregular participles: hacer → hecho, ver → visto, escribir → escrito, decir → dicho, volver → vuelto, poner → puesto, abrir → abierto, romper → roto.",
      table: {
        head: ["", "haber", "+ participle"],
        rows: [["yo", "he", "trabajado"], ["tú", "has", "comido"], ["él / ella / usted", "ha", "vivido"], ["nosotros/as", "hemos", "hecho"], ["vosotros/as", "habéis", "visto"], ["ellos / ellas / ustedes", "han", "escrito"]],
      },
      exercises: [
        { kind: "fill", id: "p1", prompt: "Hoy ___ trabajado mucho. (yo)", answers: ["he"] },
        { kind: "fill", id: "p2", prompt: "¿Alguna vez has ___ en un tren nocturno? (viajar)", answers: ["viajado"] },
        { kind: "fill", id: "p3", prompt: "Esta semana mis padres han ___ de vacaciones. (volver)", answers: ["vuelto"] },
        { kind: "fill", id: "p4", prompt: "Todavía no he ___ esa película. (ver)", answers: ["visto"] },
        { kind: "fill", id: "p5", prompt: "¿Qué ___ hecho este fin de semana? (vosotros)", answers: ["habéis"] },
        { kind: "choice", id: "p6", prompt: "Which needs the pretérito perfecto (Spain)?", options: ["Ayer ___ al cine.", "Esta mañana ___ al médico.", "En 2010 ___ a Perú."], answer: 1 },
      ],
    },
    {
      id: "obligacion",
      title: "Rules and obligation: hay que, tener que, se puede",
      explanation:
        "Hay que + infinitive = general obligation (one must): en Japón hay que quitarse los zapatos en casa.\n\nTener que + infinitive = personal obligation: tengo que llamar a mi madre.\n\n(No) se puede + infinitive = (not) allowed: aquí no se puede fumar. Está prohibido + infinitive is stronger.",
      exercises: [
        { kind: "fill", id: "o1", prompt: "En la biblioteca no se ___ hablar alto.", answers: ["puede"] },
        { kind: "fill", id: "o2", prompt: "Para entrar en el museo ___ que comprar una entrada.", answers: ["hay"] },
        { kind: "fill", id: "o3", prompt: "Mañana ___ que levantarme a las seis. (yo)", answers: ["tengo"] },
        { kind: "choice", id: "o4", prompt: "A general rule at Spanish weddings:", options: ["Hay que llevar un regalo o dinero.", "Tengo que llevar regalo.", "Se puede no llevar."], answer: 0 },
      ],
    },
  ],
  reading: [
    {
      id: "boda",
      title: "Mi primera boda española",
      text:
        "Me llamo Aiko y soy japonesa. Este año he ido a mi primera boda en España, la boda de mi compañera de trabajo, Pili. ¡Ha sido una experiencia increíble y muy diferente!\n\nEn Japón hay que llegar puntual, pero aquí la ceremonia empezó media hora tarde y nadie estaba preocupado. En Japón los invitados dan dinero en un sobre especial; aquí también se puede dar dinero, pero muchos invitados hacen una transferencia al banco de los novios.\n\nLa cena fue larguísima: empezó a las nueve y terminó a la una de la mañana. Después, todos bailamos hasta las seis. Yo nunca he bailado tanto en mi vida. Hoy estoy muy cansada, pero estoy muy contenta. Pili es una persona muy alegre y generosa, y su familia ha sido muy amable conmigo.",
      glossary: [
        { es: "la boda", en: "wedding" },
        { es: "los invitados", en: "guests" },
        { es: "el sobre", en: "envelope" },
        { es: "los novios", en: "bride and groom" },
        { es: "larguísimo", en: "very, very long" },
      ],
      questions: [
        { kind: "choice", id: "q1", prompt: "¿Quién es Pili?", options: ["La hermana de Aiko", "Una compañera de trabajo", "Una profesora"], answer: 1 },
        { kind: "choice", id: "q2", prompt: "¿Qué pasó con la ceremonia?", options: ["Empezó puntual", "Empezó media hora tarde", "No hubo ceremonia"], answer: 1 },
        { kind: "choice", id: "q3", prompt: "¿Qué hacen muchos invitados en España?", options: ["Dan un sobre especial", "Hacen una transferencia", "No dan nada"], answer: 1 },
        { kind: "choice", id: "q4", prompt: "¿Hasta qué hora bailaron?", options: ["Hasta la una", "Hasta las seis", "Hasta las nueve"], answer: 1 },
        { kind: "choice", id: "q5", prompt: "¿Cómo está Aiko hoy?", options: ["Cansada pero contenta", "Triste", "Aburrida"], answer: 0 },
      ],
    },
  ],
  writing: [
    {
      id: "costumbres",
      title: "Customs in your country",
      instructions: "A Spanish friend is going to visit your country. Write them an email about customs and rules they should know.",
      points: ["Something you have to do (hay que)", "Something you can't do (no se puede)", "A celebration and how people behave", "Something you have done recently that you recommend"],
      minWords: 60,
      maxWords: 80,
    },
  ],
  speaking: [
    {
      id: "experiencias",
      title: "Have you ever...?",
      goal: "Play a getting-to-know-you game: ask and answer questions about life experiences with alguna vez, ya, todavía no, nunca.",
      tutorRole: "Pili, a cheerful Spanish woman who has travelled a lot and loves asking ¿alguna vez has...? questions",
      opener: "¡Vamos a jugar! Yo pregunto primero: ¿alguna vez has comido algo muy raro?",
      targets: ["Pretérito perfecto", "Alguna vez / nunca / ya / todavía no"],
    },
    {
      id: "costumbres",
      title: "Compare customs",
      goal: "Talk with Aiko about customs in your country and in Spain: meals, greetings, weddings, rules.",
      tutorRole: "Aiko, a Japanese woman living in Spain, comparing customs in Japan, Spain and the learner's country",
      opener: "En España la gente se da dos besos para saludar. ¿Y en tu país, cómo se saluda la gente?",
      targets: ["Hay que / se puede", "Ser / estar + adjetivos"],
    },
  ],
  vocab: [
    { es: "alegre", en: "cheerful" },
    { es: "generoso/a", en: "generous" },
    { es: "trabajador/a", en: "hard-working" },
    { es: "vago/a", en: "lazy" },
    { es: "cariñoso/a", en: "affectionate" },
    { es: "estar cansado/a", en: "to be tired" },
    { es: "estar preocupado/a", en: "to be worried" },
    { es: "alguna vez", en: "ever" },
    { es: "todavía no", en: "not yet" },
    { es: "la boda", en: "wedding" },
    { es: "los novios", en: "bride and groom" },
    { es: "dar dos besos", en: "to kiss on both cheeks" },
    { es: "está prohibido", en: "it is forbidden" },
  ],
};
