import type { ListeningExamTask, ReadingExamTask } from "@/lib/types";

// Original exam material modelled on the DELE A2 format (4 reading tasks, 4 listening tasks, 25 items each).

export const reading: ReadingExamTask[] = [
  {
    id: "r1",
    title: "Tarea 1",
    instructions: "Lee el correo de Ana a su amiga. Responde a las preguntas (1-5). Elige la opción correcta (a, b o c).",
    texts: [
      {
        body:
          "¡Hola, Clara!\n\n¿Qué tal por Lisboa? Yo, por fin, he terminado los exámenes y estoy de vacaciones hasta septiembre. La semana pasada fui con mis padres al pueblo de mi abuela, en Asturias. Lo pasamos muy bien, aunque llovió casi todos los días.\n\nTe escribo porque el mes que viene quiero hacer un curso de cocina en Madrid y he pensado en ti. Es un curso de tres semanas, por las tardes, de seis a nueve. Cuesta 240 euros, pero si vamos dos personas juntas, cada una paga 200. Además, incluye la cena: ¡nos comemos lo que cocinamos!\n\nPuedes quedarte en mi casa, porque mi hermano se va a estudiar a Valencia y su habitación está libre. Mi madre está encantada con la idea.\n\nContéstame antes del viernes, porque hay pocas plazas.\n\nUn abrazo,\nAna",
      },
    ],
    questions: [
      { id: "1", prompt: "Ana escribe a Clara porque...", options: ["quiere visitarla en Lisboa.", "le propone hacer un curso juntas.", "necesita ayuda con sus exámenes."], answer: 1 },
      { id: "2", prompt: "La semana pasada Ana...", options: ["estuvo en Asturias con su familia.", "hizo un curso de cocina.", "fue a Valencia."], answer: 0 },
      { id: "3", prompt: "El curso de cocina...", options: ["es por las mañanas.", "dura un mes.", "es más barato para dos personas."], answer: 2 },
      { id: "4", prompt: "Clara puede dormir...", options: ["en un hotel cerca del curso.", "en la habitación del hermano de Ana.", "en casa de la abuela de Ana."], answer: 1 },
      { id: "5", prompt: "Clara tiene que contestar...", options: ["antes del viernes.", "en septiembre.", "cuando termine sus exámenes."], answer: 0 },
    ],
  },
  {
    id: "r2",
    title: "Tarea 2",
    instructions: "Lee los anuncios y avisos (6-13) y responde a las preguntas. Elige la opción correcta (a, b o c).",
    texts: [
      { label: "6", body: "FARMACIA CENTRAL. Horario de lunes a viernes: 9:00-21:00. Sábados: 10:00-14:00. Domingos y festivos: consulte la farmacia de guardia en la puerta." },
      { label: "7", body: "Se busca persona para pasear a un perro dos veces al día, mañana y tarde. Preferiblemente estudiantes que vivan en el barrio. Pago semanal. Llamar al 654 321 987." },
      { label: "8", body: "BIBLIOTECA MUNICIPAL. Debido a las obras, la sala de estudio estará cerrada del 3 al 17 de marzo. El préstamo de libros funciona con normalidad en la planta baja." },
      { label: "9", body: "Gimnasio Activa: ¡Oferta de enero! Si te apuntas este mes, no pagas la matrícula y el primer mes es gratis. Clases de yoga y pilates incluidas." },
      { label: "10", body: "Aviso a los vecinos: el próximo martes, de 8:00 a 14:00, no habrá agua en el edificio por una reparación. Disculpen las molestias. La administración." },
      { label: "11", body: "Vendo sofá de tres plazas, color gris, casi nuevo. 150 €. Lo llevo a tu casa gratis si vives en el centro de la ciudad." },
      { label: "12", body: "Museo de Ciencias. Entrada general: 8 €. Estudiantes y mayores de 65 años: 4 €. Los miércoles por la tarde la entrada es gratuita para todos." },
      { label: "13", body: "Restaurante La Huerta. Menú del día: 13 €, de lunes a viernes. Incluye primer plato, segundo plato, postre o café y bebida. Opciones vegetarianas todos los días." },
    ],
    questions: [
      { id: "6", prompt: "Anuncio 6: El domingo...", options: ["la farmacia abre por la mañana.", "hay información en la puerta.", "la farmacia abre hasta las 21:00."], answer: 1 },
      { id: "7", prompt: "Anuncio 7: Buscan a alguien...", options: ["para cuidar a un perro todo el día.", "que viva cerca.", "que tenga perro."], answer: 1 },
      { id: "8", prompt: "Anuncio 8: Durante las obras, en la biblioteca...", options: ["se pueden sacar libros.", "se puede estudiar en la planta baja.", "todo está cerrado."], answer: 0 },
      { id: "9", prompt: "Anuncio 9: Si te apuntas en enero...", options: ["las clases de yoga cuestan más.", "no pagas el primer mes.", "tienes que pagar la matrícula."], answer: 1 },
      { id: "10", prompt: "Anuncio 10: El martes por la mañana los vecinos...", options: ["no podrán usar el agua.", "tienen una reunión.", "tienen que pagar una reparación."], answer: 0 },
      { id: "11", prompt: "Anuncio 11: El vendedor del sofá...", options: ["lo vende nuevo.", "lo transporta sin coste en el centro.", "solo acepta pagos en efectivo."], answer: 1 },
      { id: "12", prompt: "Anuncio 12: Un estudiante que va el miércoles por la tarde paga...", options: ["8 euros.", "4 euros.", "nada."], answer: 2 },
      { id: "13", prompt: "Anuncio 13: El menú del día...", options: ["se sirve también el sábado.", "incluye la bebida.", "solo es vegetariano."], answer: 1 },
    ],
  },
  {
    id: "r3",
    title: "Tarea 3",
    instructions: "Lee los textos de tres personas que hablan de su trabajo. Relaciona las preguntas (14-19) con los textos. ¿A quién se refiere cada frase?",
    texts: [
      { label: "A. Lucía", body: "Soy guía turística en Granada. Trabajo sobre todo en primavera y verano, cuando hay más turistas. Me encanta mi trabajo porque hablo con gente de todo el mundo, pero termino muy cansada: camino unos quince kilómetros al día. En invierno doy clases de inglés para ganar algo más de dinero." },
      { label: "B. Martín", body: "Trabajo desde casa como diseñador gráfico para una empresa de Barcelona. Solo voy a la oficina una vez al mes. Lo mejor es que no pierdo tiempo en el transporte y puedo organizar mi horario. Lo peor es que a veces me siento un poco solo, por eso por las tardes voy a un club de ajedrez." },
      { label: "C. Rosa", body: "Soy enfermera en un hospital de Sevilla desde hace veinte años. Tengo turnos de mañana, de tarde y de noche, y es difícil tener una vida normal. Pero cuando un paciente se va a casa curado, siento que mi trabajo es el más importante del mundo. El año que viene me voy a jubilar." },
    ],
    questions: [
      { id: "14", prompt: "¿Quién trabaja más en unas estaciones del año?", options: ["Lucía", "Martín", "Rosa"], answer: 0 },
      { id: "15", prompt: "¿Quién va a dejar de trabajar pronto?", options: ["Lucía", "Martín", "Rosa"], answer: 2 },
      { id: "16", prompt: "¿Quién casi nunca va a la oficina?", options: ["Lucía", "Martín", "Rosa"], answer: 1 },
      { id: "17", prompt: "¿Quién tiene dos trabajos diferentes durante el año?", options: ["Lucía", "Martín", "Rosa"], answer: 0 },
      { id: "18", prompt: "¿Quién tiene un horario que cambia mucho?", options: ["Lucía", "Martín", "Rosa"], answer: 2 },
      { id: "19", prompt: "¿Quién hace una actividad para conocer gente?", options: ["Lucía", "Martín", "Rosa"], answer: 1 },
    ],
  },
  {
    id: "r4",
    title: "Tarea 4",
    instructions: "Lee el texto sobre una ciudad. Responde a las preguntas (20-25). Elige la opción correcta (a, b o c).",
    texts: [
      {
        body:
          "CUENCA, LA CIUDAD DE LAS CASAS COLGADAS\n\nCuenca está en el centro de España, a solo una hora en tren de alta velocidad desde Madrid. Es famosa por sus casas colgadas, unos edificios construidos en el siglo XV al borde de una roca, sobre el río Huécar. Hoy, una de ellas es un museo de arte abstracto que se puede visitar de martes a domingo.\n\nEl casco antiguo es Patrimonio de la Humanidad desde 1996. Lo mejor es recorrerlo a pie, porque las calles son estrechas y empinadas, y muchas no permiten el paso de coches. Desde el puente de San Pablo, un puente de hierro de 1902, hay unas vistas espectaculares de las casas colgadas.\n\nLa gastronomía de Cuenca es sencilla y fuerte, típica de una zona de inviernos fríos. El plato más conocido es el morteruelo, una especie de paté caliente que se come con pan. De postre, hay que probar el alajú, un dulce de miel y almendras.\n\nEn Semana Santa, la ciudad celebra un festival de música religiosa muy conocido en Europa. En esas fechas es necesario reservar hotel con varios meses de antelación.",
      },
    ],
    questions: [
      { id: "20", prompt: "Desde Madrid a Cuenca...", options: ["se tarda una hora en tren.", "no hay tren directo.", "solo se puede ir en coche."], answer: 0 },
      { id: "21", prompt: "Las casas colgadas...", options: ["son del siglo XX.", "están cerradas al público.", "tienen un museo dentro de una de ellas."], answer: 2 },
      { id: "22", prompt: "Para visitar el casco antiguo, el texto recomienda...", options: ["ir en coche.", "caminar.", "coger el autobús turístico."], answer: 1 },
      { id: "23", prompt: "El puente de San Pablo...", options: ["es el lugar con mejores vistas de las casas.", "es del siglo XV.", "es de piedra."], answer: 0 },
      { id: "24", prompt: "El morteruelo...", options: ["es un postre.", "se toma caliente.", "lleva miel y almendras."], answer: 1 },
      { id: "25", prompt: "En Semana Santa...", options: ["es fácil encontrar hotel.", "hay un festival de música.", "los museos están cerrados."], answer: 1 },
    ],
  },
];

export const listening: ListeningExamTask[] = [
  {
    id: "l1",
    title: "Tarea 1",
    instructions: "Vas a escuchar seis diálogos breves. Escucharás cada diálogo dos veces. Responde a las preguntas (1-6). Elige la opción correcta (a, b o c).",
    clips: [
      [{ speaker: "A", text: "¿Qué te pongo?" }, { speaker: "B", text: "Un café con leche y... ¿tienen zumo de naranja?" }, { speaker: "A", text: "Lo siento, hoy no tenemos. Tenemos de manzana." }, { speaker: "B", text: "Bueno, pues entonces solo el café, gracias." }],
      [{ speaker: "A", text: "Perdona, ¿sabes a qué hora sale el próximo autobús para Toledo?" }, { speaker: "B", text: "Sí, a las once y cuarto. El de las diez y media acaba de salir." }],
      [{ speaker: "A", text: "¿Vienes a la fiesta de Marta el sábado?" }, { speaker: "B", text: "Me encantaría, pero el sábado trabajo hasta las diez. Si es tarde, paso un rato después." }],
      [{ speaker: "A", text: "Buenos días, quería unas botas negras, de la talla treinta y ocho." }, { speaker: "B", text: "En negro solo nos quedan de la treinta y nueve. En marrón sí tenemos la treinta y ocho." }, { speaker: "A", text: "Vale, me pruebo las marrones." }],
      [{ speaker: "A", text: "¿Qué tal el fin de semana en la playa?" }, { speaker: "B", text: "Fatal. El sábado hizo mucho viento y el domingo llovió. Nos quedamos en el hotel jugando a las cartas." }],
      [{ speaker: "A", text: "Doctor, me duele mucho la garganta desde ayer." }, { speaker: "B", text: "A ver... No tiene fiebre. Tome esta medicina tres veces al día y beba mucha agua. Si en tres días no está mejor, vuelva." }],
    ],
    questions: [
      { id: "1", prompt: "¿Qué toma el cliente?", options: ["Un café con leche y un zumo de manzana.", "Solo un café con leche.", "Un zumo de naranja."], answer: 1 },
      { id: "2", prompt: "¿A qué hora sale el próximo autobús?", options: ["A las 10:30.", "A las 11:15.", "A las 11:30."], answer: 1 },
      { id: "3", prompt: "¿Qué va a hacer el chico el sábado?", options: ["No va a ir a la fiesta.", "Va a ir a la fiesta después del trabajo.", "Va a llegar a la fiesta a las diez en punto."], answer: 1 },
      { id: "4", prompt: "¿Qué botas se prueba la clienta?", options: ["Negras, talla 39.", "Marrones, talla 38.", "Negras, talla 38."], answer: 1 },
      { id: "5", prompt: "¿Qué hicieron el domingo?", options: ["Fueron a la playa.", "Jugaron a las cartas en el hotel.", "Volvieron a casa."], answer: 1 },
      { id: "6", prompt: "¿Qué tiene que hacer el paciente?", options: ["Volver mañana.", "Tomar la medicina tres veces al día.", "Tomar algo para la fiebre."], answer: 1 },
    ],
  },
  {
    id: "l2",
    title: "Tarea 2",
    instructions: "Vas a escuchar seis anuncios o avisos. Escucharás cada uno dos veces. Responde a las preguntas (7-12). Elige la opción correcta (a, b o c).",
    clips: [
      [{ speaker: "A", text: "Atención, señores pasajeros: el tren con destino a Valencia, con salida a las doce y cinco, saldrá con veinte minutos de retraso desde la vía cuatro." }],
      [{ speaker: "A", text: "Supermercados Ahorra Más. Esta semana, todas las frutas y verduras con un treinta por ciento de descuento. Además, si compras dos litros de aceite, el tercero es gratis." }],
      [{ speaker: "A", text: "Escuela de idiomas Babel. Nuevos cursos intensivos de verano: inglés, francés y alemán. Clases de lunes a jueves, por la mañana. Matrícula abierta hasta el treinta de junio." }],
      [{ speaker: "A", text: "Información para los visitantes: el museo cerrará hoy a las seis de la tarde. La tienda y la cafetería permanecerán abiertas hasta las siete." }],
      [{ speaker: "A", text: "Este fin de semana, en el parque del Retiro, concierto gratuito de música latinoamericana. Sábado a las ocho de la tarde. Si llueve, el concierto se hará en el Palacio de Cristal." }],
      [{ speaker: "A", text: "Hola, soy Pedro, del taller. Su coche ya está arreglado. Puede venir a buscarlo mañana a partir de las nueve. Recuerde que los sábados cerramos." }],
    ],
    questions: [
      { id: "7", prompt: "El tren a Valencia...", options: ["sale de la vía cuatro a las 12:25 aproximadamente.", "sale a las 12:05.", "está cancelado."], answer: 0 },
      { id: "8", prompt: "En el supermercado esta semana...", options: ["el aceite es gratis.", "la fruta es más barata.", "todo tiene un 30 % de descuento."], answer: 1 },
      { id: "9", prompt: "Los cursos de verano son...", options: ["por las tardes.", "de lunes a viernes.", "por las mañanas."], answer: 2 },
      { id: "10", prompt: "Hoy la cafetería del museo...", options: ["cierra a las seis.", "cierra a las siete.", "está cerrada."], answer: 1 },
      { id: "11", prompt: "Si llueve el sábado, el concierto...", options: ["se cancela.", "se hace en otro lugar.", "se hace el domingo."], answer: 1 },
      { id: "12", prompt: "El cliente puede recoger su coche...", options: ["mañana desde las nueve.", "el sábado.", "hoy."], answer: 0 },
    ],
  },
  {
    id: "l3",
    title: "Tarea 3",
    instructions: "Vas a escuchar una conversación entre dos amigos, Javier y Elena, sobre un viaje. La escucharás dos veces. Responde a las preguntas (13-18). Elige la opción correcta (a, b o c).",
    shared: true,
    clips: [
      [
        { speaker: "A", text: "¡Elena! ¿Qué tal el viaje a México? Volviste el lunes, ¿no?" },
        { speaker: "B", text: "No, volví el martes por la noche. ¡Estoy muy cansada! Pero el viaje fue increíble." },
        { speaker: "A", text: "¿Cuánto tiempo estuviste?" },
        { speaker: "B", text: "Dos semanas. La primera semana estuve en Ciudad de México con mi prima, que vive allí. Y la segunda fui a Oaxaca con unos amigos." },
        { speaker: "A", text: "¿Y qué es lo que más te gustó?" },
        { speaker: "B", text: "La comida, sin duda. En Oaxaca hice un curso de cocina de un día y aprendí a hacer mole. Lo único malo fue el avión: once horas sin dormir." },
        { speaker: "A", text: "¿Y el tiempo?" },
        { speaker: "B", text: "En la capital, por las tardes llovía casi siempre, pero en Oaxaca hizo sol todos los días." },
        { speaker: "A", text: "Oye, tienes que enseñarme las fotos. ¿Quedamos el sábado para tomar algo?" },
        { speaker: "B", text: "El sábado no puedo, voy a ver a mis padres. ¿Qué tal el domingo por la tarde? Y te hago mole." },
        { speaker: "A", text: "¡Perfecto!" },
      ],
    ],
    questions: [
      { id: "13", prompt: "Elena volvió de México...", options: ["el lunes.", "el martes.", "el sábado."], answer: 1 },
      { id: "14", prompt: "En Ciudad de México Elena estuvo...", options: ["con unos amigos.", "con su prima.", "sola."], answer: 1 },
      { id: "15", prompt: "Lo que más le gustó a Elena fue...", options: ["la comida.", "el vuelo.", "el tiempo."], answer: 0 },
      { id: "16", prompt: "En Oaxaca Elena...", options: ["vivió con su prima.", "hizo un curso de cocina.", "tuvo mal tiempo."], answer: 1 },
      { id: "17", prompt: "En la capital, por las tardes...", options: ["hacía sol.", "llovía.", "hacía frío."], answer: 1 },
      { id: "18", prompt: "Javier y Elena van a quedar...", options: ["el sábado.", "el domingo por la tarde.", "el martes por la noche."], answer: 1 },
    ],
  },
  {
    id: "l4",
    title: "Tarea 4",
    instructions: "Vas a escuchar siete mensajes de voz. Escucharás cada mensaje dos veces. Responde a las preguntas (19-25). Elige la opción correcta (a, b o c).",
    clips: [
      [{ speaker: "A", text: "Hola, mamá, soy Luis. Hoy no voy a cenar en casa, me quedo en la biblioteca para estudiar con Carlos. Vuelvo sobre las once." }],
      [{ speaker: "B", text: "Hola, Sara. Te llamo de la clínica dental para recordarte tu cita del jueves a las cinco. Si no puedes venir, llámanos, por favor." }],
      [{ speaker: "A", text: "Ana, soy Toni. He encontrado tus gafas de sol en mi coche. Te las llevo mañana a la oficina, ¿vale?" }],
      [{ speaker: "B", text: "Hola, cariño. ¿Puedes comprar pan y leche cuando vuelvas del trabajo? Ah, y no te olvides de que esta noche vienen mis padres a cenar." }],
      [{ speaker: "A", text: "Buenos días, le llamamos de la agencia Viajes Sol. Hay un problema con su hotel de Cancún: está completo. Le ofrecemos otro hotel cerca de la playa por el mismo precio." }],
      [{ speaker: "B", text: "Hola, Pablo. La clase de guitarra de mañana se cambia al viernes, a la misma hora, porque el profesor está enfermo." }],
      [{ speaker: "A", text: "Marta, soy Begoña, tu vecina. Ha llegado un paquete para ti y lo tengo yo. Estoy en casa toda la tarde." }],
    ],
    questions: [
      { id: "19", prompt: "Luis va a...", options: ["cenar en casa a las once.", "estudiar en la biblioteca.", "cenar con Carlos en un restaurante."], answer: 1 },
      { id: "20", prompt: "La clínica llama para...", options: ["cambiar una cita.", "recordar una cita.", "cancelar una cita."], answer: 1 },
      { id: "21", prompt: "Toni...", options: ["perdió sus gafas.", "va a devolver unas gafas.", "necesita el coche de Ana."], answer: 1 },
      { id: "22", prompt: "Esta noche...", options: ["hay invitados a cenar.", "van a cenar fuera.", "van al supermercado juntos."], answer: 0 },
      { id: "23", prompt: "La agencia ofrece...", options: ["un hotel más caro.", "cambiar las fechas del viaje.", "otro hotel al mismo precio."], answer: 2 },
      { id: "24", prompt: "La clase de guitarra...", options: ["es mañana a otra hora.", "se cambia de día.", "se cancela."], answer: 1 },
      { id: "25", prompt: "La vecina...", options: ["tiene un paquete de Marta.", "necesita un favor.", "no está en casa por la tarde."], answer: 0 },
    ],
  },
];
