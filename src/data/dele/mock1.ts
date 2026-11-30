import type { MockExam } from "@/lib/types";
import { listening, reading } from "./mock1-comprension";

export const mock1: MockExam = {
  id: "mock-1",
  title: "Examen de práctica 1",
  reading: { minutes: 60, tasks: reading },
  listening: { minutes: 40, tasks: listening },
  writing: {
    minutes: 50,
    tasks: [
      {
        id: "w1",
        title: "Tarea 1",
        instructions: "Has recibido este mensaje de un amigo. Respóndele.",
        source:
          "¡Hola! ¿Qué tal? Te escribo porque el mes que viene voy a pasar unos días en tu ciudad por trabajo. Tengo libre el fin de semana. ¿Qué me recomiendas visitar? ¿Podemos vernos? Ah, y ¿qué tiempo hace allí en esta época? Un abrazo, Diego",
        points: ["Saluda", "Recomienda lugares para visitar y explica por qué", "Propón un día, una hora y un lugar para veros", "Explica qué tiempo hace y qué ropa debe llevar", "Despídete"],
        minWords: 60,
        maxWords: 70,
      },
      {
        id: "w2",
        title: "Tarea 2",
        instructions: "Escribe un texto para un blog de viajes sobre el mejor viaje que has hecho.",
        points: ["Dónde fuiste, cuándo y con quién", "Qué hiciste allí", "Qué fue lo que más te gustó y por qué", "Si te gustaría volver"],
        minWords: 70,
        maxWords: 80,
      },
    ],
  },
  speaking: {
    minutes: 15,
    tasks: [
      {
        id: "s1",
        title: "Tarea 1: Monólogo",
        instructions: "Habla durante 2-3 minutos sobre el tema: «Tu barrio».",
        points: ["Dónde está y cómo es", "Qué servicios hay (tiendas, transporte...)", "Qué es lo que más y lo que menos te gusta", "Cómo era antes, si lo sabes"],
        prepSeconds: 120,
        speakSeconds: 180,
      },
      {
        id: "s2",
        title: "Tarea 2: Descripción de una fotografía",
        instructions: "Imagina esta fotografía y descríbela durante 2-3 minutos.",
        scene:
          "Una familia en un parque un domingo: los abuelos están sentados en un banco, la madre prepara bocadillos sobre una manta, el padre juega al fútbol con dos niños y hay un perro corriendo. Hace sol.",
        points: ["Quiénes son y cómo son", "Dónde están", "Qué están haciendo", "Qué crees que van a hacer después"],
        prepSeconds: 120,
        speakSeconds: 180,
      },
      {
        id: "s3",
        title: "Tarea 3: Diálogo en una situación",
        instructions: "Estás en una tienda de ropa. Quieres comprar un regalo para un amigo. Habla con el dependiente (el examinador). Responde a cada intervención.",
        examinerLines: [
          "Hola, buenos días. ¿Puedo ayudarle en algo?",
          "¿Para quién es el regalo? ¿Cómo es esa persona?",
          "Tenemos estos jerséis y estas camisas. ¿Qué talla necesita?",
          "Este jersey azul cuesta cuarenta y cinco euros. ¿Le gusta?",
          "¿Cómo va a pagar, con tarjeta o en efectivo?",
        ],
        prepSeconds: 60,
        speakSeconds: 240,
      },
      {
        id: "s4",
        title: "Tarea 4: Conversación",
        instructions: "El examinador te hace preguntas sobre el tema de la tarea 1. Responde a cada pregunta.",
        examinerLines: [
          "¿Cuánto tiempo llevas viviendo en tu barrio?",
          "¿Qué haces normalmente los fines de semana en tu barrio?",
          "¿Te gustaría vivir en otro lugar? ¿Dónde y por qué?",
          "¿Qué te gustaría cambiar de tu barrio?",
        ],
        prepSeconds: 0,
        speakSeconds: 240,
      },
    ],
  },
};
