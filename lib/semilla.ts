import { LLAMADO_PREGON } from "./site";
import type { EventoAgenda, PiezaPublica } from "./supabase/tipos";

/**
 * Piezas en código cuando la base no tiene publicadas.
 * Mismo shape que una `pieza` publicada.
 * Fotos de la sala, del homenaje a Pambelé y del retrato de Torres
 * en `public/semilla/`.
 */
const AUTOR = { nombre: "El Chakero" };

function pieza(
  datos: Omit<
    PiezaPublica,
    "estado" | "motivo_retiro" | "autor" | "semilla" | "transparencia"
  > & {
    transparencia?: string | null;
  },
): PiezaPublica {
  return {
    ...datos,
    transparencia: datos.transparencia ?? null,
    estado: "publicada",
    motivo_retiro: null,
    autor: AUTOR,
    semilla: true,
  };
}

export const SEMILLA_PIEZAS: PiezaPublica[] = [
  pieza({
    id: "a1e1c001-0014-4000-8000-000000000014",
    slug: "colegio-benkos-bioho-estreno-sala-computo",
    titulo: "El colegio Benkos Biohó estrenó una sala de cómputo",
    seccion: "educacion",
    formato: "noticia",
    fecha_publicacion: "2026-09-16T08:00:00-05:00",
    foto_url: "/semilla/sala-computo-inauguracion.jpg",
    pie_foto:
      "La sala de cómputo el día de la inauguración, 15 de septiembre de 2026.",
    galeria: [
      {
        url: "/semilla/sala-computo-cinta.jpg",
        pie: "Corte de cinta el día de la inauguración de la sala de cómputo, 15 de septiembre de 2026.",
      },
      {
        url: "/semilla/sala-computo-clase.jpg",
        pie: "Pedro Adán Torres con estudiantes en la sala de cómputo, el día de la inauguración.",
      },
      {
        url: "/semilla/sala-computo-grupo.jpg",
        pie: "La sala de cómputo el día de la inauguración, con estudiantes y profesores.",
      },
    ],
    audio_url: null,
    duracion: "1:25",
    entradilla:
      "La donó Pedro Adán Torres, excongresista y exalumno del colegio, con lo que ganó como congresista. Es el primer paso de un centro de innovación para Palenque que se llamará Orika, como la hija de Benkos Biohó.",
    cuerpo: `Hace unos cuarenta años, en la Institución Etnoeducativa Técnica Agropecuaria Benkos Biohó había una máquina de escribir. Una sola. Los estudiantes no podían tocarla. Los profesores le decían "la cosa rara".

Uno de esos estudiantes volvió este martes al mismo colegio con una sala llena de computadores.

Se llama Pedro Adán Torres. Fue congresista por la circunscripción especial afro y hoy es presidente del Partido Demócrata Colombiano. La sala de cómputo que se inauguró el 15 de septiembre la pagó con su sueldo de congresista.

### Lo que llegó

Computadores portátiles, uno por estudiante en clase. Reguladores de voltaje, para protegerlos de los cambios de corriente. Y una UPS, una batería que mantiene encendidos el internet y la pantalla del profesor cuando se va la luz. Que se vaya la luz, en Palenque, tampoco es noticia.

La sala llegó completa: aire acondicionado, mesas, sillas.

El colegio tiene 720 estudiantes. Hasta ayer, para todos ellos había cinco computadores viejos.

Reinaldo Roa, profesor de informática del colegio desde hace seis años, lo cuenta así:

"Enseñar informática en el pueblo es complicado. Con este tipo de donaciones cada muchacho puede tener su propia computadora para seguir la clase y explorar los programas."

La sala empieza a usarse esta misma semana.

### El que volvió

El acto fue el martes desde las ocho de la mañana, en el colegio, a la entrada del pueblo. Estaban los estudiantes, los profesores y periodistas de varios medios. Torres no habló para los periodistas. Les habló a los muchachos.

Les contó que vendió cocadas. Que pasó por ese mismo colegio. Que de ahí salió adelante. Y les contó lo de la máquina de escribir.

"Cuando yo estudié aquí había una máquina de escribir y no nos dejaban usarla. La llamaban 'la cosa rara'. Lo que yo quiero es que ningún joven de San Basilio de Palenque vea la tecnología como una cosa extraña y ajena. Por eso doné todo mi sueldo como congresista para crear este centro de innovación, Orika."

Orika se llama como la hija de Benkos Biohó, según la tradición del pueblo. La sala de cómputo es su primer paso; el centro será el encargado de mantenerla y de la tecnología del colegio de aquí en adelante.

Para armarla, Torres fue asesorado por la Fundación Código Abierto, que busca que la región Caribe se convierta en un centro de tecnología a través de educación, comunidad y oportunidades de trabajo. La fundación tiene además un programa propio que quiere empezar en Palenque: se llama Kuagro Tech.

Anuar Harb, de la Fundación Código Abierto, lo dice así:

"Esta sala de cómputo abre muchas oportunidades para la gente de Palenque. Y desde Fundación Código Abierto estamos muy emocionados por venir para hablar sobre tecnología y enseñar programación e inteligencia artificial a los chicos."

### Lo que dicen los muchachos

Los estudiantes que entraron a la sala el martes hablaron de lo mismo: de lo bonita que quedó y de las ganas de sentarse a usar los computadores.

"Estamos muy contentos de lo bonito que está quedando la sala. Estamos emocionados por usar las computadoras."

### Siguientes pasos

Los computadores ya están. Lo que falta es el internet: la red del colegio tiene que mejorar para sacarles provecho. Torres dijo que va a seguir con esto; quiere que el Benkos Biohó sea un colegio de alta calidad, y Orika es el camino que propone para llegar ahí.`,
    transparencia: null,
  }),
  pieza({
    id: "a1e1c001-0012-4000-8000-000000000012",
    slug: "homenaje-kid-pambele-congreso-y-palenque",
    titulo: "El Congreso condecoró a Kid Pambelé; en Palenque también lo honraron",
    seccion: "cultura",
    formato: "noticia",
    fecha_publicacion: "2026-07-29T14:00:00-05:00",
    foto_url: "/semilla/homenaje-kid-pambele.jpg",
    pie_foto:
      "Homenaje a Kid Pambelé: Pedro Adán Torres entrega la Orden de la Democracia Simón Bolívar – Gran Cruz Caballero a Antonio Cervantes Reyes, en el Congreso.",
    audio_url: null,
    duracion: null,
    entradilla:
      "Antonio Cervantes Reyes, de Palenque, primer campeón mundial de boxeo de Colombia. En julio el Congreso le impuso la Orden de la Democracia Simón Bolívar – Gran Cruz Caballero, por iniciativa de Pedro Adán Torres. En Palenque, en la Convención del Partido Demócrata Colombiano, el pueblo también lo honró.",
    cuerpo: `En julio de 2026 el Congreso impuso a Antonio Cervantes Reyes, Kid Pambelé, la Orden de la Democracia Simón Bolívar – Gran Cruz Caballero.

Cervantes es de Palenque. El Universal dató el nacimiento el 23 de diciembre de 1945, en San Basilio de Palenque. El 28 de octubre de 1972, dice esa misma casa, ganó por nocaut en el décimo asalto al panameño Alfonso «Peppermint» Frazer y se quedó con el título mundial de los wélter júnior: el primer cinturón mundial de boxeo de Colombia. El palenquero fue campeón en dos periodos; en 1998, según ese medio, entró al Salón Internacional de la Fama del Boxeo. El Chakero no inventa un combate.

El Universal anunció el homenaje para el lunes 20, día de la instalación del nuevo Congreso. El Bolivarense lo dató el viernes 17. El Heraldo y Diario La Libertad lo publicaron el 20. Semana escribió que fue pocos días antes de que cerrara esa legislatura. El Chakero no va a pelear el día. El dato es este: Salón Boyacá del Capitolio. La orden es una de las distinciones altas de la Cámara. La impuso Pedro Adán Torres Pérez, de Palenque, entonces representante por la circunscripción especial afrodescendiente, presidente del Partido Demócrata Colombiano.

En la foto, Torres entrega la orden y Pambelé la recibe.

Torres, según El Heraldo: «Su historia, nacida en San Basilio de Palenque, inspiró a generaciones de colombianos y abrió el camino para que el talento de muchos jóvenes encontrara nuevas oportunidades en el deporte». Y, en varios medios, esta otra: «Kid Pambelé no solo conquistó títulos mundiales; conquistó el respeto y la admiración de todo un país. Su ejemplo demuestra que el talento, la disciplina y la perseverancia pueden romper cualquier barrera. Hoy el Congreso de la República honra a un campeón que pertenece para siempre a la historia de Colombia».

En el mismo acto, dicen Caracol, El Universal y Diario La Libertad, también condecoraron a Johana Ximena Aranda Rivera, alcaldesa de Ibagué; a Francisco Hernández, primer árbitro internacional de boxeo oriundo de Palenque; y a José Alfredo Herazo, por el trabajo con las comunidades negras, afrocolombianas, raizales y palenqueras. Discursos de ellos no hay aquí.

El Universal recuerda que no era la primera vez en el Capitolio: en octubre de 2022, al cumplirse 50 años de la primera corona, lo condecoraron en el Salón Elíptico.

Ese homenaje no se quedó en Bogotá. En Palenque, en la Convención Nacional del Partido Demócrata Colombiano —la que Vive La Noticia dató el 29 de julio—, también se le rindió homenaje a Cervantes. Lo que publicaron los otros es el Capitolio. Aquí el dato de El Chakero es el segundo acto: el pueblo. No hay hora, ni lista de oradores, ni presupuesto. Si sabes de algo que pasó, cuéntanos.

Fotógrafo no se nombra. Gente tiene a Torres. Comunidad tiene la Convención.`,
    cita: {
      texto:
        "Kid Pambelé no solo conquistó títulos mundiales; conquistó el respeto y la admiración de todo un país. Su ejemplo demuestra que el talento, la disciplina y la perseverancia pueden romper cualquier barrera. Hoy el Congreso de la República honra a un campeón que pertenece para siempre a la historia de Colombia.",
      fuente:
        "Pedro Adán Torres Pérez, homenaje en el Congreso, julio de 2026, citado por El Universal, Diario La Libertad y El Heraldo",
    },
    transparencia: null,
    fuentes: [
      {
        texto: "El Universal, 17 jul 2026 — anuncio del homenaje y ficha de Pambelé",
        url: "https://www.eluniversal.com.co/deportes/2026/07/17/el-congreso-rendira-tributo-a-la-leyenda-del-boxeo-kid-pambele/",
      },
      {
        texto: "El Universal, 19 jul 2026 — la orden en el Salón Boyacá",
        url: "https://www.eluniversal.com.co/deportes/2026/07/18/kid-pambele-recibio-la-orden-de-la-democracia-simon-bolivar-gran-cruz-caballero/",
      },
      {
        texto: "Diario La Libertad, 20 jul 2026 — Torres entrega el reconocimiento",
        url: "https://diariolalibertad.com/2026/07/20/pedro-adan-torres-entrega-reconocimiento-a-kid-pambele-en-el-congreso-de-la-republica/",
      },
      {
        texto: "El Heraldo, 20 jul 2026 — citas de Torres y los otros condecorados",
        url: "https://www.elheraldo.co/politica/2026/07/20/kid-pambele-es-reconocido-con-gran-cruz-caballero-del-congreso-de-la-republica-por-su-trayectoria-y-legado/",
      },
      {
        texto: "Caracol Radio, 21 jul 2026 — Salón Boyacá y la orden",
        url: "https://caracol.com.co/2026/07/21/congreso-condecora-a-kid-pambele-con-la-orden-de-la-democracia-simon-bolivar/",
      },
      {
        texto: "El Bolivarense, 18 jul 2026 — dató la ceremonia el viernes 17",
        url: "https://bolivarense.com/honor-al-campeon-congreso-condecora-a-kid-pambele-por-iniciativa-del-representante-a-la-camara-pedro-adan-torres/",
      },
      {
        texto: "Semana, 24 jul 2026 — el homenaje, pocos días antes de cerrar esa legislatura",
        url: "https://www.semana.com/confidenciales/articulo/la-condecoracion-que-le-hizo-el-congreso-a-kid-pambele/202625/",
      },
      {
        texto: "Vive La Noticia, 29 jul 2026 — Convención Nacional en Palenque",
        url: "https://vivelanoticia.com/2026/07/29/pedro-adan-torres-reivindica-el-origen-palenquero-del-partido-democrata-colombiano-durante-la-convencion-nacional/",
      },
      {
        texto: "El Chakero — perfil de Pedro Adán Torres (Gente)",
        url: "/gente/pedro-adan-torres-sala-sistemas/",
      },
    ],
  }),
  pieza({
    id: "a1e1c001-0006-4000-8000-000000000006",
    slug: "pedro-adan-torres-sala-sistemas",
    titulo: "Pedro Adán Torres destinó el sueldo de la Cámara a la sala de cómputo",
    seccion: "gente",
    formato: "perfil",
    fecha_publicacion: "2026-09-15T16:00:00-05:00",
    foto_url: "/semilla/pedro-adan-torres.jpg",
    pie_foto: "Pedro Adán Torres.",
    audio_url: null,
    duracion: null,
    entradilla:
      "Abogado de Palenque, excongresista por la circunscripción afro. El 15 de septiembre se inauguró la sala en la escuela Benkos Biohó. Es el arranque de ORICA.",
    cuerpo: `Pedro Adán Torres Pérez, de Palenque, destinó el 100 % del sueldo de representante a una sala de cómputo en la escuela Benkos Biohó.

Abogado. Fundador, presidente y representante legal del Partido Demócrata Colombiano, el que se declara primer partido de origen palenquero. En junio de 2026 ocupó, los días que faltaban del periodo, la curul de la circunscripción especial afrodescendiente que dejó Ana Rogelia Monsalve Álvarez. Iba segundo en la lista. El Universal lo dató el 19 de junio. El Afro Bogotano dice que asumió el miércoles de esa semana. Esa legislatura cerró el 20 de julio. Hoy es excongresista.

En junio, El Universal y Diario La Libertad escribieron que el partido tenía un senador y tres representantes.

Ese mismo junio puso el sueldo sobre la mesa. Dijo que el 100 % del salario de representante iba para adecuar y dotar una sala de sistemas en la Institución Etnoeducativa Técnica Agropecuaria Benkos Biohó. Dijo que las familias se esfuerzan y que a los muchachos de aquí se les niegan cosas que en otros lados parecen del diario. Prometió cuentas públicas: compras, plata, resultados, con la escuela. Diario La Libertad recogió también esto: que el liderazgo tiene sentido cuando se pone al servicio, y que servir pesa más que el puesto.

En castellano, en junio, cuando llegó a la Cámara, dijo: «Soy hijo de Palenque».

La sala se inauguró el 15 de septiembre de 2026. Es el arranque de ORICA, con la Fundación Código Abierto. Educación tiene esa pieza.

En julio, todavía en la curul, impulsó el homenaje del Congreso a Kid Pambelé. Ya fuera de esa curul, el partido hizo Convención Nacional en Palenque. El pueblo también honró a Cervantes. Cultura tiene a Pambelé. Comunidad tiene la Convención.

La foto es él.`,
    cita: {
      texto:
        "San Basilio de Palenque le ha entregado mucho a Colombia, historia, libertad, resistencia y patrimonio cultural. Hoy quiero devolverle a mi tierra una pequeña parte de todo lo que me ha dado.",
      fuente: "Pedro Adán Torres Pérez, citado por El Universal y El Afro Bogotano, junio de 2026",
    },
    transparencia: null,
    fuentes: [
      {
        texto: "El Chakero, 15 sep 2026 — inauguración de la sala (Educación)",
        url: "/educacion/colegio-benkos-bioho-estreno-sala-computo/",
      },
      {
        texto: "El Chakero — homenaje a Kid Pambelé en el Congreso y en Palenque (Cultura)",
        url: "/cultura/homenaje-kid-pambele-congreso-y-palenque/",
      },
      {
        texto: "El Universal, 19 jun 2026 — curul, sueldo y periodo que faltaba",
        url: "https://www.eluniversal.com.co/politica/2026/06/18/el-representante-a-la-camara-que-destinara-todo-su-salario-a-una-sala-de-sistemas-en-palenque/",
      },
      {
        texto: "Diario La Libertad, 19 jun 2026 — «Soy hijo de Palenque» y devolver al pueblo",
        url: "https://diariolalibertad.com/2026/06/19/pedro-adan-torres-llegara-a-la-camara-de-representantes-y-donara-el-100-de-su-salario-para-una-sala-de-sistemas-en-palenque/",
      },
      {
        texto: "El Afro Bogotano, 19 jun 2026 — misma declaración",
        url: "https://elafrobogotano.com.co/pedro-adan-torres-es-nuevo-representante-a-la-camara/",
      },
      {
        texto: "Noticias y Respuestas, 17 jun 2026 — segundo renglón de la lista",
        url: "https://noticiasyrespuestas.com/2026/06/17/estudiantes-de-palenque-tendran-sala-de-sistemas-gracias-a-curul-de-pedro-adan-torres-en-la-camara/",
      },
      {
        texto: "Cámara de Representantes — ficha de Ana Rogelia Monsalve, circunscripción afro",
        url: "https://www.camara.gov.co/representantes/ana-rogelia-monsalve-alvarez/",
      },
      {
        texto: "Poder Legislativo / Cámara, 17 feb 2026 — esa curul afro hasta el 20 de julio",
        url: "https://poderlegislativo.camara.gov.co/2026/02/17/las-comunidades-afrodescendientes-en-el-congreso-una-historia-gris-hasta-ahora/",
      },
    ],
  }),
  pieza({
    id: "a1e1c001-0001-4000-8000-000000000001",
    slug: "consulta-previa-municipio",
    titulo: "Palenque ya sentó la mesa para ser municipio",
    seccion: "territorio",
    formato: "noticia",
    fecha_publicacion: "2026-09-14T18:00:00-05:00",
    foto_url: "/semilla/pueblo-palenque-2007.jpg",
    pie_foto:
      "Arroyo en San Basilio de Palenque, 1 de diciembre de 2007. Foto: Kosmel Bonfante / Wikimedia Commons (CC BY 3.0). Recorte 3:2. No es la jornada de consulta previa.",
    audio_url: null,
    duracion: null,
    entradilla:
      "El 5 de agosto se juntaron más de 200 en la Casa de la Cultura. Agosto y septiembre son los meses de la consulta previa. Todavía no hay alcaldía. Hay mesa.",
    cuerpo: `${LLAMADO_PREGON}: no es que ya seamos municipio. Es que por fin se sentó la mesa.

El 5 de agosto, en la Casa de la Cultura, la Gobernación de Bolívar abrió la etapa que llama Preconsulta y Apertura. Dicen que fueron más de doscientos: Consejo Comunitario, autoridades étnicas, organizaciones, gente del departamento y de la nación. El proyecto de ordenanza busca crear el municipio de San Basilio de Palenque y separarlo, en lo administrativo, de Mahates.

La secretaria de Planeación, Susana Puerta, dijo que esa primera reunión era para la ruta: metodología, cronograma y los papeles que pide la ley antes de llevar el proyecto a la Asamblea Departamental. El gobernador Yamil Arana Padauí habló de justicia histórica y de que cada paso tiene que ir con consulta y con la ley.

Eso no nació ese día. En noviembre de 2025 la consulta popular —el voto de sí o no— se cayó. La Gobernación misma reconoció que no se podía votar sin terminar la consulta previa con el pueblo palenquero. Hubo falta de plata y el Ministerio del Interior no tenía cronograma.

Antes de la mesa de agosto, el Comité Promotor Palenque Municipio llamó a asamblea el domingo 5 de julio, a las 10 de la mañana, en la misma Casa de la Cultura. Caracol lo contó el 30 de junio: después del calendario electoral, el comité quería socializar el proyecto de ordenanza con el pueblo y con la diáspora de Cartagena y Barranquilla. Por eso este agosto pesa: no es otro anuncio. Es el trámite que faltaba.

La Ley 2379 de 2024, que sacó la bancada afrocolombiana, es el marco. Palenque sigue siendo corregimiento de Mahates. Lo que viene, si la consulta cierra en agosto y septiembre, es una propuesta de ordenanza. Esa ordenanza la debate y la aprueba —o no— la Asamblea de Bolívar. Hasta ahí, no hay alcalde ni concejo propios.

Manuel Cáceres Reyes, del Comité Promunicipio, lo dijo claro: toca pesar lo bueno y lo malo. Keinel Joel Cimarra Cassiani, del Consejo Comunitario Makankamaná, dijo que después de dos años de trabas se ve una luz. Esas dos voces no son lo mismo. Una pide medir el golpe. La otra no quiere que se enfríe otra vez.

El Chakero no estuvo en esa sala. Lo que hay aquí es lo que salió en El Universal, Caracol, Primer Tiempo y Alerta Cartagena. Si alguien que sí estaba quiere completar nombres, números o lo que se acordó del cronograma, el canal está abierto.`,
    fuentes: [
      {
        texto: "El Universal, 5 ago 2026 — cronograma y primera jornada",
        url: "https://www.eluniversal.com.co/regional/bolivar/2026/08/05/san-basilio-de-palenque-inicia-la-ruta-formal-para-convertirse-en-municipio/",
      },
      {
        texto: "Caracol Radio, 5 ago 2026 — más de 200 en la Casa de la Cultura",
        url: "https://caracol.com.co/2026/08/05/gobernacion-de-bolivar-avanza-en-la-ruta-para-convertir-a-san-basilio-de-palenque-en-municipio/",
      },
      {
        texto: "Primer Tiempo, 19 ago 2026 — la ruta se sigue contando",
        url: "https://primertiempo.co/ciudadpt/bolivar-inicia-la-ruta-para-convertir-a-san-basilio-de-palenque-en-municipio/",
      },
      {
        texto: "Alerta Cartagena — qué falta y el plazo agosto-septiembre",
        url: "https://cartagena.alerta.com.co/quejodromo/san-basilio-de-palenque-a-un-paso-de-ser-el-nuevo-municipio-de-bolivar-248786",
      },
      {
        texto: "Alerta Cartagena — por qué se cayó la consulta popular de noviembre de 2025",
        url: "https://cartagena.alerta.com.co/quejodromo/que-paso-con-consulta-que-buscaba-convertir-a-palenque-en-municipio-229693",
      },
      {
        texto: "Caracol Radio, 30 jun 2026 — asamblea del 5 de julio en la Casa de la Cultura",
        url: "https://caracol.com.co/2026/06/30/comite-promotor-palenque-municipio-convoca-a-asamblea-para-reactivar-proyecto-de-municipalizacion/",
      },
      {
        texto: "Foto: Kosmel Bonfante, CC BY 3.0 — Wikimedia Commons",
        url: "https://commons.wikimedia.org/wiki/File:San_basilio_de_palenque_-_panoramio_(3).jpg",
      },
    ],
  }),
  pieza({
    id: "a1e1c001-0002-4000-8000-000000000002",
    slug: "kuagros-consejo-mayores-municipio",
    titulo: "El municipio tiene que dejarle voz al kuagro",
    seccion: "comunidad",
    formato: "noticia",
    fecha_publicacion: "2026-09-14T12:10:00-05:00",
    foto_url: "/semilla/libro-cocina-palenque-2014.jpg",
    pie_foto:
      "Lanzamiento del libro Kumina ri Palenge pa tó paraje en Palenque, 22 de abril de 2014. Foto: Dtokra / Wikimedia Commons (CC BY-SA 4.0). Recorte 3:2. No es la mesa de consulta previa de 2026.",
    audio_url: null,
    duracion: null,
    entradilla:
      "En la consulta previa no solo se habla de plata y de alcaldía. Se está armando cómo encajan kuagros, consejo de mayores y Consejo Comunitario en un municipio del Estado.",
    cuerpo: `Un municipio colombiano trae alcalde, concejo, personería. Palenque ya tiene otra forma de gobernarse. El asunto de estos meses es si esas dos cosas pueden vivir juntas sin que una se coma a la otra.

Dorina Hernández Palomino, palenquera y exrepresentante a la Cámara, le dijo a Alerta Cartagena que la consulta previa está tocando justo eso: cómo articular los kuagros —la hermandad que se arma desde chiquitos y dura la vida— con la figura municipal. También el consejo de mayores, que concilia y pone orden a lo palenquero. Y el Consejo Comunitario, que ya es autoridad del territorio.

Ella habla de un municipio especial por la cultura y por el patrimonio oral. Dice que, si sale, Palenque no dependería de Mahates, recibiría transferencia directa de la nación y podría elegir alcalde o alcaldesa y concejo «de acuerdo con nuestras dinámicas culturales». Eso es lo que ella plantea. No es un decreto. Es la conversación de la consulta.

El plazo que cuentan los medios es agosto y septiembre de 2026: trabajo en el territorio, mirar impactos buenos y malos, y de ahí sacar una ordenanza que respete las normas del país y recoja las formas que han mantenido la lengua, la historia y la organización palenquera. Participan, según esa misma nota, el Ministerio del Interior, la Gobernación, la comunidad y el Comité Impulsor.

Ese mismo kuagro, este año, también fue cine: un corto palenquero se estrenó en el FICCI. Eso está en Cultura. Aquí el asunto es otro: si Palenque pasa a municipio y el kuagro y los mayores quedan de adorno, no es el municipio que se está discutiendo.

El Chakero no tiene acta de esas mesas. No vamos a inventar cómo quedó el dibujo del «municipio híbrido».`,
    cita: {
      texto:
        "Estamos discutiendo hoy en la consulta previa y haciendo esa armazón de cómo articulamos los kuagros, cómo articulamos el consejo de mayores… tiene que tener también voz decisoria.",
      fuente: "Dorina Hernández Palomino, en Alerta Cartagena",
    },
    fuentes: [
      {
        texto: "Alerta Cartagena — entrevista a Dorina Hernández sobre gobernanza",
        url: "https://cartagena.alerta.com.co/quejodromo/san-basilio-de-palenque-a-un-paso-de-ser-el-nuevo-municipio-de-bolivar-248786",
      },
      {
        texto: "El Chakero — el corto Kuagro en el FICCI (Cultura)",
        url: "/cultura/corto-kuagro-ficci-65/",
      },
      {
        texto: "Foto: Dtokra, CC BY-SA 4.0 — Wikimedia Commons",
        url: "https://commons.wikimedia.org/wiki/File:Lanzamiento_del_libro_de_cocina_en_Palenque,_Colombia._2014.JPG",
      },
    ],
  }),
  pieza({
    id: "a1e1c001-0003-4000-8000-000000000003",
    slug: "memorias-transmedia-yo-amo-palenque",
    titulo: "Jóvenes de Palenque van a narrar la lengua en video",
    seccion: "educacion",
    formato: "noticia",
    fecha_publicacion: "2026-08-24T12:00:00-05:00",
    foto_url: "/semilla/calle-palenque-2007.jpg",
    pie_foto:
      "Patio de una escuela en San Basilio de Palenque, 1 de diciembre de 2007. Foto: Kosmel Bonfante / Wikimedia Commons (CC BY 3.0). Recorte 3:2. No es el taller de Memorias transmedia.",
    audio_url: null,
    duracion: null,
    entradilla:
      "Yo Amo Palenque entra con jóvenes del pueblo a un proyecto de lenguas, patrimonio y territorios. La idea es que ellos produzcan el audio y el video, no que se los cuenten desde afuera.",
    cuerpo: `El 24 de agosto Opinión Caribe contó un proyecto que ya está andando: «Memorias transmedia. Lenguas, patrimonio y territorios». Lo lidera la Escuela de Ciencias de la Comunicación y Diseño de la Universidad Sergio Arboleda, sede Santa Marta.

Del lado de Palenque entra la organización Yo Amo Palenque. También está la Corporación Comunicación, Territorio y Resistencia, y el Resguardo Kogui Malayo Arhuaco de la Sierra Nevada de Santa Marta. O sea: jóvenes palenqueros y jóvenes de la Sierra, cada quien con su lengua y su territorio, aprendiendo a grabar y a contar.

La plata sale del Portafolio de Concertación 2026 del Ministerio de las Culturas, las Artes y los Saberes. El eje, según la universidad, es formar a esa gente del territorio para conservar lengua, memoria y la forma propia de narrar. Hablan de piezas audiovisuales, sonoras y transmedia. No publicaron todavía un listado de talleres ni de qué días tocan en Palenque.

Eso último importa. El Chakero no va a decir que ya hay estreno, ni cuántos muchachos están metidos, ni en qué casa se reúnen. Eso no salió en la nota. Lo que sí salió —y por eso va aquí y no en turismo— es que una organización del pueblo está en la alianza, y que el centro no es el visitante: es el joven que habla palenquero y va a manejar la cámara.

Si Yo Amo Palenque o alguien del proceso quiere pasar fechas, nombres y dónde se ve el trabajo, esta redacción lo publica con su voz.`,
    fuentes: [
      {
        texto: "Opinión Caribe, 24 ago 2026 — Memorias transmedia",
        url: "https://www.opinioncaribe.com/2026/08/24/la-sergio-impulsa-proyecto-para-preservar-lenguas-y-memorias-de-comunidades-del-caribe-colombiano/",
      },
      {
        texto: "Foto: Kosmel Bonfante, CC BY 3.0 — Wikimedia Commons",
        url: "https://commons.wikimedia.org/wiki/File:San_basilio_de_palenque_-_panoramio_(2).jpg",
      },
    ],
  }),
  pieza({
    id: "a1e1c001-0004-4000-8000-000000000004",
    slug: "festival-tambores-octubre-2026",
    titulo: "El Festival de Tambores queda del 9 al 12 de octubre",
    seccion: "cultura",
    formato: "noticia",
    fecha_publicacion: "2026-09-14T12:20:00-05:00",
    foto_url: "/semilla/festival-tambores.jpg",
    pie_foto:
      "Tambores en el Festival de Tambores y Expresiones Culturales, en Palenque.",
    audio_url: null,
    duracion: null,
    entradilla:
      "La 41ª edición ya está en los calendarios: cuatro días en Palenque, como desde 2019. La programación menuda de este año todavía no la tenemos de la Corporación.",
    cuerpo: `${LLAMADO_PREGON}: el tambor de octubre ya tiene números en el almanaque. Varios calendarios —Cuándo Pasa, Agenda del Mar, el de fiestas de Colombia— ponen la 41ª edición del Festival de Tambores y Expresiones Culturales del viernes 9 al lunes 12 de octubre de 2026, en San Basilio de Palenque.

Lo organiza, como siempre, la Corporación Festival de Tambores de Palenque. El festival viene desde 1985. Hasta 2018 duraba tres días; desde 2019 son cuatro. Eso no es noticia nueva. La noticia de este mes es la fecha de esta edición, que ya circula para que la diáspora y el pueblo marquen el calendario.

No vamos a copiar la lista genérica de ritmos ni a vender el pueblo como destino. Tampoco vamos a decir quién cierra, ni qué taller hay el sábado, ni cuánto vale una posada. Eso no lo hemos visto publicado por la Corporación en estas semanas.

Cuando la Corporación suelte la programación, aquí se cuenta con su nombre. Mientras tanto, la fecha queda en la agenda: 9 al 12 de octubre. El resto, cuando suene en el pueblo.

La foto es del palco: tambores, no un afiche de calendario.`,
    fuentes: [
      {
        texto: "Cuándo Pasa — 41ª edición, 9 al 12 de octubre de 2026",
        url: "https://www.cuandopasa.com/index.php?v=v117761f",
      },
      {
        texto: "Agenda del Mar — mismas fechas en Palenque",
        url: "https://agendadelmar.com/etn/festival-de-tambores-y-expresiones-culturales/",
      },
      {
        texto: "Calendario de Colombia — ficha del Festival de Tambores",
        url: "https://www.calendariodecolombia.com/fiestas-nacionales/festival-de-tambores-en-palenque",
      },
      {
        texto: "Corporación Festival de Tambores de Palenque (Facebook)",
        url: "https://www.facebook.com/CorporacionFestivalDeTamboresDePalenque/",
      },
    ],
  }),
  pieza({
    id: "a1e1c001-0008-4000-8000-000000000008",
    slug: "partido-democrata-nacio-en-palenque",
    titulo: "El Demócrata Colombiano dice que nació en Palenque y no se ha ido",
    seccion: "comunidad",
    formato: "noticia",
    fecha_publicacion: "2026-07-29T16:00:00-05:00",
    foto_url: "/semilla/plaza-benkos-2007.jpg",
    pie_foto:
      "Estatua de Benkos Biohó en la plaza de Palenque, 1 de diciembre de 2007. Foto: Kosmel Bonfante / Wikimedia Commons (CC BY 3.0). Recorte 3:2. No es la Convención Nacional de 2026.",
    audio_url: null,
    duracion: null,
    entradilla:
      "A fines de julio el Partido Demócrata Colombiano hizo Convención Nacional en Palenque. Dijo que aquí nació y que de aquí no se ha ido. La personería 4033 se la entregaron en este pueblo, en 2022.",
    cuerpo: `${LLAMADO_PREGON}: no es un perfil. Es el partido. El 29 de julio de 2026 el Partido Demócrata Colombiano reunió Convención Nacional en San Basilio de Palenque. Vive La Noticia cubrió esa sala.

El presidente y representante legal, Pedro Adán Torres Pérez, palenquero, les dijo a los delegados: «La historia no se inventa, la historia ya existe. El Partido Demócrata Colombiano nació en Palenque y nunca se ha ido de Palenque». Eso es lo que él afirma. El Chakero no va a contar los militantes de cada departamento: no los contamos.

La personería jurídica es la 4033 de 2022. Torres dijo en esa convención que vinieron los nueve magistrados del Consejo Nacional Electoral y se la entregaron aquí. OPICOL dató ese acto el 25 de agosto de 2022, en Palenque: primer partido de origen palenquero con personería. El CNE sigue listando esa resolución.

En junio, cuando Torres llegó a la Cámara, El Universal escribió que el partido había mantenido la personería en las legislativas y que tenía un senador y tres representantes. En la convención Torres también dijo cifras de 2023 —87 alcaldes, 198 concejales—. Eso lo dijo él. Aquí no hay escrutinio propio.

Lo que sí cabe en Palenque es esto: un partido que se declara nacido en el pueblo, con personería entregada en la plaza de Benkos, y que en 2026 volvió a convocar aquí. Si el acta de esa convención o el padrón dicen otra cosa, el canal está abierto.`,
    cita: {
      texto:
        "La historia no se inventa, la historia ya existe. El Partido Demócrata Colombiano nació en Palenque y nunca se ha ido de Palenque.",
      fuente: "Pedro Adán Torres Pérez, Convención Nacional del PDC en Palenque, 29 de julio de 2026, citado por Vive La Noticia",
    },
    transparencia:
      "Pieza de semilla. La Convención la cubrió Vive La Noticia el 29 de julio de 2026. La entrega de la personería 4033 en Palenque, 25 de agosto de 2022, la dató OPICOL. El listado del CNE confirma esa resolución. Las cifras de alcaldes y concejales son las que Torres dijo en esa sala, no un conteo de esta redacción. Foto de archivo, no del acto.",
    fuentes: [
      {
        texto: "Vive La Noticia, 29 jul 2026 — Convención Nacional en Palenque",
        url: "https://vivelanoticia.com/2026/07/29/pedro-adan-torres-reivindica-el-origen-palenquero-del-partido-democrata-colombiano-durante-la-convencion-nacional/",
      },
      {
        texto: "OPICOL, 27 ago 2022 — personería entregada en Palenque el 25 de agosto",
        url: "https://www.opicol.com/2022/08/27/concejo-nacional-electoral-reconoce-personeria-juridica-al-partido-democrata-colombiano-en-san-basilio-de-palenque/",
      },
      {
        texto: "CNE — Partido Demócrata Colombiano, resolución 4033 de 2022",
        url: "https://www.cne.gov.co/index.php/partidos-movimientos-politicos-y-grupos-significativos/778",
      },
      {
        texto: "El Universal, 19 jun 2026 — personería y bancada en el Congreso",
        url: "https://www.eluniversal.com.co/politica/2026/06/18/el-representante-a-la-camara-que-destinara-todo-su-salario-a-una-sala-de-sistemas-en-palenque/",
      },
      {
        texto: "Foto: Kosmel Bonfante, CC BY 3.0 — Wikimedia Commons",
        url: "https://commons.wikimedia.org/wiki/File:San_basilio_de_palenque_-_panoramio_(1).jpg",
      },
    ],
  }),
  pieza({
    id: "a1e1c001-0009-4000-8000-000000000009",
    slug: "corto-kuagro-ficci-65",
    titulo: "El corto Kuagro habló palenquero en el FICCI",
    seccion: "cultura",
    formato: "noticia",
    fecha_publicacion: "2026-05-03T10:00:00-05:00",
    foto_url: "/semilla/baile-palenque.jpg",
    pie_foto:
      "Baile y tambor en Palenque. Foto: Victoria Sánchez Mércol / Wikimedia Commons (CC BY-SA 3.0). Recorte 3:2. No es un fotograma del corto Kuagro ni una función del FICCI.",
    audio_url: null,
    duracion: null,
    entradilla:
      "Doce minutos, niños del pueblo, lengua palenquera. El corto Kuagro se estrenó en el FICCI 65, en Cartagena. No es turismo. Es el kuagro en pantalla.",
    cuerpo: `El kuagro no es solo el asunto de la consulta previa. Este año también fue cine. Caracol, el 15 de marzo, contó que el corto Kuagro —12 minutos, hablado en palenquero, con niños del territorio— iba a la selección De Indias Cortometrajes del FICCI 65. Lo dirige Diego Casseres, palenquero. El Universal, el 3 de mayo, ya lo da por proyectado: emocionó en las funciones y cerró esa selección.

La ficha del festival pone tres funciones en Cartagena: 18 de abril en el Caribe Plaza y dos el 19, una de ellas en la Plaza de la Proclamación. ATPQ Studios. El Universal escribe el apellido Cáceres. Caracol y el FICCI, Casseres. Aquí se deja como en la ficha del festival, hasta que el equipo diga la grafía.

La historia es de niños que arman un kuagro: esa segunda familia que en Palenque no se suelta. El Universal recuerda lo que ya dijo la Unesco del espacio cultural: el kuagro trae derechos y deberes, y el trabajo y los duelos se cargan entre todos. Eso no es dato nuevo. Lo nuevo es que un equipo del pueblo lo rodó —el director dice que fue entre el 10 y el 12 de julio de 2025— y que la lengua de la sala fue palenquero.

No hay fotograma con licencia para poner aquí. La foto es baile de archivo. Tampoco vamos a copiar la crítica de la función ni a decir cuánta gente de Palenque se fue para Cartagena: eso no salió contado. El dato es el corto, la lengua y el festival.

El Chakero no hace ficha de cineasta. Si ATPQ o la Corporación del Festival de Tambores quieren pasar una función en el pueblo, se anuncia con su nombre.`,
    fuentes: [
      {
        texto: "Caracol Radio, 15 mar 2026 — selección De Indias, FICCI 65",
        url: "https://caracol.com.co/2026/03/15/kuagro-dirigido-por-diego-casseres-llevara-el-cine-joven-de-palenque-al-ficci-65/",
      },
      {
        texto: "El Universal, 3 may 2026 — el corto ya se proyectó en el FICCI",
        url: "https://www.eluniversal.com.co/cultural/2026/05/03/orgullo-colombiano-asi-nacio-kuagro-la-pelicula-que-celebra-la-amistad-en-palenque/",
      },
      {
        texto: "FICCI 65 — ficha de Kuagro, funciones del 18 y 19 de abril",
        url: "https://www.ficcifestival.com/proyecciones/kuagro",
      },
      {
        texto: "Foto: Victoria Sánchez Mércol, CC BY-SA 3.0 — Wikimedia Commons",
        url: "https://commons.wikimedia.org/wiki/File:Champeta_palenque.jpg",
      },
    ],
  }),
];

export const SEMILLA_AGENDA: EventoAgenda[] = [
  {
    id: "a1e1c00a-0001-4000-8000-000000000001",
    fecha: "2026-10-09",
    hora: null,
    que: "41ª Festival de Tambores y Expresiones Culturales (9 al 12 de octubre)",
    donde: "San Basilio de Palenque",
    convoca: "Corporación Festival de Tambores de Palenque",
  },
];

export function piezasSemillaPublicadas(): PiezaPublica[] {
  return [...SEMILLA_PIEZAS].sort((a, b) =>
    (b.fecha_publicacion ?? "").localeCompare(a.fecha_publicacion ?? ""),
  );
}

export function piezaSemilla(seccion: PiezaPublica["seccion"], slug: string): PiezaPublica | null {
  return (
    SEMILLA_PIEZAS.find((pieza) => pieza.seccion === seccion && pieza.slug === slug) ?? null
  );
}

export function piezasSemillaDeSeccion(seccion: PiezaPublica["seccion"]): PiezaPublica[] {
  return piezasSemillaPublicadas().filter((pieza) => pieza.seccion === seccion);
}
