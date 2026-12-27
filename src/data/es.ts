/**
 * El sitio en español. Su gemelo es `en.ts`; los dos implementan `Contenido`, así que
 * agregar un campo aquí rompe el build hasta que exista también allá.
 */

import { cifraDe } from "./comun";
import type { Contenido } from "./tipos";

export const es: Contenido = {
  lang: "es",
  nombreIdioma: "Español",

  titulo: "Ingeniero de Software",
  titular: "Ingeniero de software. Construyo con IA y pruebo que funcione.",
  descripcion:
    "Oliver Infante, ingeniero de software en Santo Domingo. Desarrollo web, móvil y de escritorio, con énfasis en QA e inteligencia artificial aplicada.",
  ubicacion: "Santo Domingo, República Dominicana",

  sobreMi: [
    "Soy ingeniero de software, egresado Magna Cum Laude del INTEC. Trabajo en Carga Fácil GHH como desarrollador junior y en soporte TI.",
    "Mi énfasis está en QA y en inteligencia artificial aplicada: busco lo que falla en el software y uso IA donde resuelve algo concreto.",
  ],
  disponibilidad: "Abierto a cualquier puesto de ingeniería de software.",

  secciones: {
    proyectos: { titulo: "Proyectos" },
    experiencia: { titulo: "Experiencia" },
    habilidades: { titulo: "Habilidades" },
    comoTrabajo: {
      titulo: "Cómo trabajo",
      descripcion:
        "El proceso que sigo para probar y dos ejemplos de mi documentación.",
    },
    formacion: { titulo: "Educación y certificados" },
    contacto: { titulo: "Contacto" },
  },

  flujoTrabajo: [
    {
      paso: "Analizar",
      detalle:
        "Leo el requerimiento buscando lo que no dice: qué pasa con datos vacíos, con permisos distintos, con la conexión caída.",
    },
    {
      paso: "Diseñar",
      detalle:
        "Escribo los casos priorizando por riesgo. Primero los flujos que, si fallan, detienen al usuario.",
    },
    {
      paso: "Ejecutar",
      detalle:
        "Corro la suite dejando evidencia de cada paso, para que el reporte no dependa de mi memoria.",
    },
    {
      paso: "Reportar",
      detalle:
        "Documento el defecto con pasos reproducibles y evidencia. Si puedo, señalo la causa probable.",
    },
    {
      paso: "Verificar",
      detalle:
        "Reviso la corrección y corro la regresión alrededor: un arreglo puede romper lo que ya funcionaba.",
    },
  ],

  casoDePrueba: {
    id: "CP-042",
    titulo: "Asignar psicólogo a un paciente ya asignado a otro profesional",
    modulo: "Gestión de pacientes",
    prioridad: "Alta",
    tipo: "Funcional · Caso borde",
    precondiciones: [
      "Existe un paciente activo con un psicólogo ya asignado.",
      "La sesión está iniciada con un rol administrativo con permiso de asignación.",
    ],
    pasos: [
      "Abrir el listado de pacientes y seleccionar uno con profesional asignado.",
      "Entrar a «Asignar profesional».",
      "Elegir un psicólogo distinto al actual y confirmar.",
    ],
    esperado:
      "El sistema advierte que el paciente ya tiene un profesional asignado y exige confirmación explícita antes de reasignar. El historial clínico permanece asociado al paciente, no al profesional anterior.",
    obtenido:
      "La reasignación se ejecuta sin advertencia y el historial deja de mostrarse en la ficha del paciente.",
    estado: "Fallido",
    defecto: "DEF-118",
  },

  reporteDefecto: {
    id: "DEF-118",
    titulo:
      "El historial clínico desaparece de la ficha al reasignar el psicólogo",
    severidad: "Crítica",
    prioridad: "Alta",
    modulo: "Gestión de pacientes",
    entorno: "Android 13 · build 1.4.2 · ambiente de QA",
    pasos: [
      "Iniciar sesión como administrador.",
      "Abrir un paciente con historial de al menos dos sesiones registradas.",
      "Reasignar el paciente a otro psicólogo y confirmar.",
      "Volver a la ficha del paciente y abrir la pestaña de historial.",
    ],
    esperado:
      "El historial pertenece al paciente y sigue visible después de la reasignación.",
    obtenido:
      "La pestaña aparece vacía. Los registros siguen en la base de datos, pero la consulta los filtra por el profesional actual en vez de por el paciente.",
    impacto:
      "El profesional entrante atiende sin antecedentes clínicos. En un contexto de salud mental, eso es riesgo para el paciente, no una molestia de interfaz.",
    evidencia:
      "Video de la reproducción, captura de la ficha vacía y consulta SQL mostrando los registros presentes.",
  },

  habilidades: [
    {
      categoria: "Lenguajes y frameworks",
      items: [
        "Python",
        "FastAPI",
        "C#",
        ".NET",
        "TypeScript",
        "JavaScript",
        "Next.js",
        "Node.js",
        "Dart",
        "Flutter",
      ],
    },
    {
      categoria: "IA aplicada",
      items: [
        "API de Anthropic",
        "Modelos locales (Ollama)",
        "Reconocimiento de voz local (ONNX)",
        "Lectura de imágenes con modelos de visión",
        "Sistemas agénticos",
        "LLM como evaluador",
        "Bots de Telegram",
      ],
    },
    {
      categoria: "QA y pruebas",
      items: [
        "Pruebas manuales",
        "Casos de prueba funcionales",
        "Pruebas de regresión",
        "Pruebas E2E automatizadas",
        "pytest",
        "vitest",
        "Reporte y seguimiento de defectos",
        "Análisis de causa raíz",
      ],
    },
    {
      categoria: "Bases de datos",
      items: ["PostgreSQL", "SQL Server", "MySQL", "SQLAlchemy", "Redis"],
    },
    {
      categoria: "Infraestructura",
      items: [
        "Linux",
        "Proxmox",
        "Docker",
        "systemd",
        "nginx",
        "Copias de seguridad",
        "Monitoreo",
      ],
    },
    {
      categoria: "Herramientas",
      items: ["Git", "GitHub", "Azure DevOps", "Jira", "Trello"],
    },
  ],

  experiencia: [
    {
      puesto: "Desarrollador Junior y Soporte TI",
      empresa: "Carga Fácil GHH",
      periodo: "Feb 2024 – Presente",
      actual: true,
      logros: [
        "Desarrollo y mantengo aplicaciones web con .NET y C#.",
        "Lidero la estructura SEO y el diseño del sitio web de la empresa.",
        "Doy soporte TI y resuelvo incidencias de hardware y software de los equipos internos.",
      ],
      tags: [".NET", "C#", "SEO", "Diseño web", "Soporte TI"],
    },
    {
      puesto: "Responsable de Sistemas, Web y Marca",
      empresa: "La Infantería Motorsport",
      periodo: "En curso",
      actual: true,
      logros: [
        "Desarrollo y mantengo la plataforma web del equipo en Next.js y Supabase: sitio público y panel de administración con acceso autenticado.",
        `Respaldo el sitio con ${cifraDe("La Infantería")} pruebas unitarias en vitest, además de suites de humo y de seguridad.`,
        "Administro los sistemas del taller y dirijo la identidad de marca, la presencia en línea y la documentación de resultados.",
      ],
      tags: ["Next.js", "Supabase", "vitest", "Pruebas de seguridad", "Marca"],
    },
  ],

  proyectos: [
    {
      slug: "ing-pista-ai",
      nombre: "Ing Pista AI",
      frase: "Un ingeniero de pista por voz para simuladores",
      lineaCv: "Asistente de voz en Python: reconocimiento local, telemetría grabada y números calculados por el código",
      resumen:
        "Asistente de voz que responde preguntas mientras manejas en el simulador, con datos del juego. Reconoce la voz en la computadora y sigue en desarrollo.",
      rol: "Autor",
      nivel: "destacado",
      categorias: ["escritorio", "ia", "qa"],
      caso: {
        intro:
          "Un asistente de voz al que le preguntas mientras manejas en el simulador y te responde con datos del juego.",
        porQue:
          "Quería un ingeniero de pista con quien hablar en tiempo real durante mis sesiones de sim racing.",
        reto: {
          titulo: "que no diera por válida una vuelta anulada",
          texto:
            "El juego me anuló una vuelta por cortar la pista y el asistente dijo cuatro veces que era válida: el único dato que leía nunca cambiaba. Ahora lee el aviso de corte del juego y, cuando no tiene el dato, dice que no lo sabe. Lo confirmé en el simulador, en mi computadora.",
        },
        hoy: "En desarrollo. Lo pruebo en el simulador y todavía no lo uso en carreras reales.",
        aprendi: "Cuando la fuente no dice nada, la respuesta correcta es «no lo sé».",
        detalles: [
          "La voz se reconoce en la propia computadora con modelos ONNX, activados con un botón del mando.",
          "El modelo de lenguaje interpreta la frase; el código valida la orden y calcula los números.",
          "Grabación, voz y respuestas corren en procesos separados, con un supervisor.",
          "La telemetría se guarda en registros binarios de largo fijo.",
        ],
      },
      tags: ["Python", "ONNX", "API de Anthropic", "pytest", "Voz"],
      estado: "En desarrollo",
      figuras: [
        {
          recurso: "ing-pista-panel",
          alt: "Recuadros en pantalla con tiempos de vuelta, temperaturas, diferencia contra la mejor vuelta y marcha actual.",
          pie: "Recuadros sobre el juego: tiempos, temperaturas y diferencia contra tu mejor vuelta.",
        },
        {
          recurso: "ing-pista-posiciones",
          alt: "Recuadros en pantalla con la bandera de salida, el combustible y las posiciones de cinco autos.",
          pie: "Salida de una carrera: combustible y posiciones.",
        },
        {
          recurso: "ing-pista-trazado",
          alt: "Recuadro con el trazado del circuito, la curva siguiente marcada y la marcha actual.",
          pie: "Aviso de la curva siguiente sobre el trazado.",
        },
      ],
    },
    {
      slug: "franky",
      nombre: "Franky",
      frase: "Home lab y asistente con IA",
      lineaCv: "Asistente con voz, panel web con acciones tipadas y la infraestructura en Linux que los aloja",
      resumen:
        "Mi laboratorio en casa: asistente con voz, automatizaciones y los servicios que uso a diario, con panel web y app para iPhone y Apple Watch.",
      rol: "Autor y administrador",
      nivel: "destacado",
      categorias: ["infraestructura", "ia", "web", "movil", "qa"],
      caso: {
        intro:
          "Mi laboratorio en casa y el asistente con voz que corre en él, para la web, el iPhone y el Apple Watch.",
        porQue:
          "Quería reemplazar mi Alexa por un asistente con el que pudiera hablar con naturalidad, sin darle una sola orden a la vez.",
        reto: {
          titulo: "que no me hiciera esperar",
          texto:
            "Tardaba demasiado en contestar: una orden compuesta tomaba de 21 a 30 segundos. Ahora el código resuelve las órdenes simples sin modelo, en 0.8 segundos. Cambié cómo detecta que terminé de hablar y el audio suena mientras se genera. La respuesta del modelo bajó de 8.6 a 5.3 segundos de mediana. Todavía se puede mejorar.",
        },
        hoy: `Lo uso a diario. Tiene ${cifraDe("Franky", "Panel")} pruebas automatizadas.`,
        aprendi: "Hay que medir con conversaciones reales, porque mis estimaciones estaban equivocadas.",
        detalles: [
          "Lo que llega por correo, audio o capturas se trata como dato, nunca como orden.",
          "El panel web usa acciones tipadas, confirmación en dos pasos y registro de cada ejecución.",
          "Diseñé, dirigí y validé la infraestructura, hecha con ayuda de IA: Proxmox, Linux, systemd y Docker.",
          "Si se agota el cupo, responde un modelo local.",
        ],
      },
      tags: ["Python", "Proxmox", "Linux", "Docker", "systemd", "pytest"],
      estado: "En uso",
      figuras: [
        {
          recurso: "franky-panel",
          alt: "Panel web de Franky con el resumen del equipo y siete servicios en marcha.",
          pie: "Panel de control, con datos de ejemplo.",
        },
        {
          recurso: "franky-registro",
          alt: "Ventana con las últimas líneas del registro de una copia de seguridad.",
          pie: "Registro de una copia de seguridad, con datos de ejemplo.",
        },
      ],
      cifra: { valor: cifraDe("Franky", "Panel"), nota: "pruebas automatizadas" },
    },
    {
      slug: "gestor",
      nombre: "Gestor",
      frase: "Clientes, cobros y seguimiento de mi negocio de páginas web",
      lineaCv: "Sistema en FastAPI y SQLite para los prospectos, clientes, trabajos y cobros de mi negocio de páginas web",
      resumen:
        "Sistema propio para conseguir clientes de páginas web y atenderlos. Reúne prospectos, clientes, cobros, trabajos en curso y seguimiento.",
      rol: "Autor",
      nivel: "destacado",
      categorias: ["web", "qa"],
      caso: {
        intro:
          "El sistema donde llevo los prospectos, clientes, trabajos y cobros de mi negocio de páginas web.",
        porQue:
          "Quería un solo lugar para todo lo de mi negocio de páginas web.",
        reto: {
          titulo: "no contar un saludo automático como cliente",
          texto:
            "Algunos negocios contestan con un saludo automático, y el sistema lo contaba como un cliente interesado. Ahora solo descarta una respuesta si el mensaje completo coincide con un saludo conocido. Si hay duda, la cuenta como escrita por una persona, porque perder un cliente real es peor.",
        },
        hoy: "En producción desde noviembre de 2026.",
        aprendi: "Cuando hay duda, conviene elegir el error que sale más barato.",
        detalles: [
          "Los cobros no se borran: se anulan con motivo o se corrigen con otro movimiento.",
          "Los montos se guardan en centavos enteros y cada pago en pesos conserva su tasa de cambio.",
          "Cada cambio queda registrado con su autor.",
        ],
      },
      tags: ["Python", "FastAPI", "SQLite", "Jinja2", "systemd", "pytest"],
      estado: "En producción",
      figuras: [
        {
          recurso: "gestor-cobros",
          alt: "Pantalla de cobros del Gestor, agrupados en atrasados, por vencer y al día.",
          pie: "Cobros por estado, con datos de ejemplo.",
        },
        {
          recurso: "gestor-movil",
          alt: "Ficha de un cliente en el teléfono con un recordatorio de pago ya redactado.",
          pie: "Recordatorio listo para enviar, con datos de ejemplo.",
        },
        {
          recurso: "gestor-ficha",
          alt: "Ficha de un cliente con su mantenimiento, próximo vencimiento, recordatorio y cobros.",
          pie: "Ficha de un cliente, con datos de ejemplo.",
        },
      ],
    },
    {
      slug: "kepubli",
      nombre: "Kepubli",
      frase: "Tus series, convertidas y enviadas a tu lector e-ink",
      lineaCv: "Bot de Telegram en Python que descarga series, las convierte para e-ink y las entrega; con Docker",
      resumen:
        "Bot de Telegram multiusuario, en producción y con usuarios reales. Sigue las series de cada persona, las convierte a KEPUB y las entrega al lector.",
      rol: "Autor y mantenedor",
      nivel: "destacado",
      categorias: ["web", "infraestructura", "qa"],
      caso: {
        intro:
          "Un bot de Telegram que sigue tus series y te deja cada capítulo nuevo en el Kobo o el Kindle.",
        porQue:
          "Preparaba a mano cada lectura para mi lector: descargar, convertir y pasar el archivo. Lo automaticé para mí y hoy lo usan otras personas.",
        reto: {
          titulo: "que no fallara en silencio",
          texto:
            "Cuando una página de origen se rompía, el bot respondía que no había capítulos nuevos. Parecía estar al día y no lo estaba. Separé cada fuente en su propio módulo, hice que el bot avise cuando una falla y dejé una prueba para que no vuelva a pasar.",
        },
        hoy: `En producción, con usuarios reales y ${cifraDe("Kepubli")} pruebas automatizadas.`,
        aprendi: "Un error que se ve es mejor que una respuesta tranquila y falsa.",
        detalles: [
          "Cada persona tiene su biblioteca, sus dispositivos y sus avisos.",
          "Toda dirección que envía un usuario se revisa para que no alcance la red interna del servidor.",
          "Un capítulo sin publicar se salta y se reintenta después.",
          "Se despliega con Docker.",
        ],
      },
      tags: ["Python", "Telegram Bot API", "Docker", "pytest"],
      estado: "En producción",
      enlace: "https://kepubli.com",
      figuras: [
        {
          recurso: "kepubli-web",
          alt: "Página pública de Kepubli: tu manga en tu Kobo o Kindle, automáticamente.",
          pie: "La página pública de kepubli.com.",
        },
        {
          recurso: "kepubli-movil",
          alt: "La página de Kepubli en un teléfono, con el botón para empezar gratis.",
          pie: "La misma página en el teléfono.",
        },
      ],
      cifra: { valor: cifraDe("Kepubli"), nota: "pruebas automatizadas" },
    },
    {
      slug: "la-infanteria",
      nombre: "La Infantería Motorsport",
      frase: "Sitio y panel de un equipo de carreras, con permisos probados",
      resumen:
        "Plataforma web del equipo y del taller sobre Next.js y Supabase. Tiene un sitio público y un panel de administración con acceso autenticado.",
      rol: "Desarrollo, QA y administración",
      nivel: "secundario",
      categorias: ["web", "qa"],
      caso: {
        intro:
          "El sitio público y el panel de administración de un equipo de carreras y su taller.",
        porQue:
          "Para que el equipo y el taller publiquen sus autos, resultados y productos sin tocar código.",
        reto: {
          titulo: "pruebas que no podían fallar",
          texto:
            "Las pruebas del carrusel en el navegador seguían en verde con el carrusel roto. Una revisión independiente las rechazó cuatro veces. En vez de arreglar solo esa prueba, corregí toda la familia de pruebas que tenía el mismo problema.",
        },
        hoy: `Sigo a cargo del sitio, que tiene ${cifraDe("La Infantería")} pruebas unitarias.`,
        aprendi: "Una prueba en verde no demuestra nada hasta que la has visto fallar.",
        detalles: [
          "Reglas de permisos en la base de datos: el público solo lee lo publicado.",
          "Las pruebas de seguridad comprueban que lo no permitido falle y los datos sigan intactos.",
          "Auditoría ISTQB del propio sitio, con cada defecto cerrado con su prueba de regresión.",
        ],
      },
      tags: ["Next.js", "Supabase", "PostgreSQL", "vitest"],
      figuras: [
        {
          recurso: "infanteria-inicio",
          alt: "Página del taller con una foto de herramientas, el título «Velocidad, precisión y dominio técnico» y cuatro cifras del equipo.",
          pie: "La presentación del taller en el sitio público.",
        },
        {
          recurso: "infanteria-servicios",
          alt: "Página de servicios con tarjetas como diagnóstico, mecánica general y preparación para pista.",
          pie: "Los servicios del taller.",
        },
        {
          recurso: "infanteria-movil",
          alt: "La presentación del taller en la pantalla de un teléfono.",
          pie: "El mismo sitio en el teléfono.",
        },
      ],
      cifra: { valor: cifraDe("La Infantería"), nota: "pruebas unitarias" },
    },
    {
      slug: "delta",
      nombre: "Delta",
      frase: "Telemetría de sim racing: dónde pierdes tiempo y por qué",
      resumen:
        "Plataforma que analiza los datos de una sesión de simulador. Compara vueltas y señala qué ajuste puede recuperar tiempo.",
      rol: "Desarrollador",
      nivel: "secundario",
      categorias: ["web", "ia", "qa"],
      caso: {
        intro:
          "Una plataforma web que analiza la telemetría de una sesión de simulador y compara vueltas.",
        porQue:
          "Para encontrar en qué parte de una vuelta se pierde tiempo.",
        reto: {
          titulo: "resultados equivocados sin ningún error a la vista",
          texto:
            "Cuando faltaban los datos de un sector, el tiempo de la vuelta entera aparecía como tiempo por ganar, y nada avisaba. Lo corregí para que un dato ausente no se trate como un resultado.",
        },
        hoy: `El código es público en GitHub, con ${cifraDe("Delta")} pruebas automatizadas.`,
        aprendi: "En un análisis, los peores errores son los que no parecen errores.",
        detalles: [
          "API en FastAPI con PostgreSQL y procesamiento asíncrono con Celery y Redis.",
          "Lectores propios para archivos de telemetría y de configuración del auto.",
          "La API de Anthropic ayuda a interpretar la comparación entre vueltas.",
          "Interfaz en Next.js con roles de piloto, técnico y administrador.",
        ],
      },
      tags: ["FastAPI", "PostgreSQL", "Celery", "Next.js", "Docker", "pytest"],
      estado: "Código público",
      enlace: "https://github.com/Inf015/Delta",
      figuras: [
        {
          recurso: "delta-mapa",
          alt: "Mapa de un circuito en Delta, coloreado según qué sesión es más rápida en cada tramo, con los dos tiempos y la diferencia.",
          pie: "Dónde gana cada sesión, con datos de ejemplo.",
        },
        {
          recurso: "delta-telemetria",
          alt: "Trazas de telemetría de una vuelta en Delta: curva de velocidad y canales de acelerador y freno a lo largo del circuito.",
          pie: "Trazas de una vuelta: velocidad arriba, acelerador y freno abajo.",
        },
      ],
      cifra: { valor: cifraDe("Delta"), nota: "pruebas automatizadas" },
    },
    {
      slug: "focused",
      nombre: "Focused",
      frase: "Apoyo para TDAH que conecta pacientes y profesionales",
      resumen:
        "Sistema móvil y web para pacientes con TDAH, psicólogos y psiquiatras. Fue mi proyecto final de carrera.",
      rol: "Desarrollador móvil y QA",
      nivel: "secundario",
      categorias: ["movil", "web", "qa"],
      caso: {
        intro:
          "Un sistema móvil y web que conecta a pacientes con TDAH con psicólogos y psiquiatras.",
        porQue:
          "Fue mi proyecto final de la carrera de Ingeniería de Software.",
        hoy: "Quedó entregado como proyecto final en INTEC.",
        detalles: [
          "Desarrollé la app móvil en Flutter.",
          "Escribí los casos de prueba funcionales de los flujos de pacientes y de personal clínico.",
          "Corrí las suites de regresión antes de cada entrega, con los defectos en Azure DevOps.",
        ],
      },
      tags: ["Flutter", "Dart", "QA manual", "Azure DevOps"],
      estado: "Proyecto final de carrera",
    },
    {
      slug: "facturacion",
      nombre: "Facturación",
      frase: "Facturas, cobros y recetas leídas desde una foto",
      resumen:
        "App web para facturar desde el teléfono en un negocio pequeño. Lee recetas fotografiadas y una persona confirma los datos antes de guardar.",
      rol: "Autor",
      nivel: "secundario",
      categorias: ["web", "movil", "ia"],
      caso: {
        intro:
          "Una app web para facturar desde el teléfono en un negocio pequeño.",
        porQue:
          "El negocio necesitaba facturar sin llevar inventario, con precios que cambian, y leer recetas desde una foto.",
        reto: {
          titulo: "leer letra a mano sin inventar",
          texto:
            "En una prueba pequeña, con seis recetas, la app leyó bien las ocho cantidades. Puso el nombre en cuatro y lo dejó en blanco en dos, sin inventar ninguno. Antes de guardar, una persona confirma los datos.",
        },
        hoy: `En uso desde noviembre de 2026, con ${cifraDe("Facturación")} pruebas automatizadas.`,
        aprendi: "Es mejor un campo en blanco que una suposición.",
        detalles: [
          "Facturas al contado y a crédito, con pagos y abonos.",
          "Precios editables, con historial y reportes.",
          "Las recetas se leen con Claude Haiku y la foto no se guarda.",
        ],
      },
      tags: ["Next.js", "PostgreSQL", "API de Anthropic", "vitest"],
      estado: "En uso",
      figuras: [
        {
          recurso: "facturacion-lista",
          alt: "Lista de facturas con buscador por cliente, montos y estado de pago de cada una.",
          pie: "Lista de facturas, con datos de ejemplo.",
        },
        {
          recurso: "facturacion-detalle",
          alt: "Factura en el teléfono con sus líneas, el envío, el total y el saldo pendiente.",
          pie: "Una factura, con datos de ejemplo.",
        },
        {
          recurso: "facturacion-reportes",
          alt: "Reporte de un período en el teléfono con ingresos, ganancia neta y total facturado.",
          pie: "Reporte del período, con datos de ejemplo.",
        },
      ],
      cifra: { valor: cifraDe("Facturación"), nota: "pruebas automatizadas" },
    },
    {
      slug: "botqa",
      nombre: "botqa",
      frase: "Pruebas de punta a punta para bots de WhatsApp",
      resumen:
        "Un modelo local conversa con el bot como si fuera un cliente y otro evalúa la conversación contra una lista de criterios. Es de código abierto.",
      rol: "Autor",
      nivel: "lista",
      categorias: ["ia", "qa"],
      caso: {
        intro:
          "Una herramienta que conversa con tu bot de WhatsApp como si fuera un cliente y luego califica la conversación.",
        porQue:
          "Probar a mano un bot que conversa toma demasiado tiempo, y comparar textos exactos no sirve: la respuesta correcta nunca es igual.",
        reto: {
          titulo: "un juez que inventaba la evidencia",
          texto:
            "Si el cliente simulado se iba al principio, la conversación quedaba vacía y el modelo calificaba una charla que nunca ocurrió. Ahora la conversación tiene que empezar de verdad, y si el bot no responde, el resultado es «no evaluable».",
        },
        hoy: `Es de código abierto y tiene ${cifraDe("botqa")} pruebas automatizadas.`,
        aprendi: "Una herramienta para probar necesita sus propias pruebas.",
        detalles: [
          "Los modelos corren en local con Ollama; los mensajes sí viajan por WhatsApp.",
          "Cada corrida deja un reporte HTML con los criterios, la evidencia y la conversación.",
        ],
      },
      tags: ["Node.js", "Ollama", "Pruebas E2E", "Código abierto"],
      enlace: "https://github.com/Inf015/botqa",
      figuras: [
        {
          recurso: "botqa-reporte",
          alt: "Reporte de botqa con un escenario de seis criterios, tres cumplidos y tres no, cada uno con su evidencia.",
          pie: "Reporte de una corrida sobre un negocio de ejemplo.",
        },
      ],
      cifra: { valor: cifraDe("botqa"), nota: "pruebas automatizadas" },
    },
    {
      slug: "tinta-de-luna",
      nombre: "Tinta de Luna",
      frase: "Una librería ficticia a la que se entra en 3D",
      resumen:
        "Prototipo con un vestíbulo en 3D desde el que se accede a tres propuestas de sitio. Es un proyecto demostrativo.",
      rol: "Diseño, desarrollo y QA",
      nivel: "lista",
      categorias: ["web", "qa"],
      caso: {
        intro:
          "La demo de una librería inventada, a la que se entra por un vestíbulo en 3D.",
        porQue:
          "Quería una demo llamativa para una librería que no existe.",
        reto: {
          titulo: "un 3D que daba tirones",
          texto:
            "En mi laptop, la escena iba entre 48 y 66 cuadros por segundo. Calculé la iluminación por adelantado, aligeré los efectos y dejé que la resolución se adapte. Ahora llega a 120.",
        },
        hoy: `La demo está en línea y tiene ${cifraDe("Tinta de Luna")} pruebas automatizadas.`,
        aprendi: "Hay que medir antes y después en el aparato real.",
        detalles: [
          "HTML, CSS y JavaScript sin compilación, con escenas WebGL en three.js.",
          "Funciona en el teléfono y con movimiento reducido, así que el 3D es opcional.",
        ],
      },
      tags: ["JavaScript", "three.js", "WebGL", "node:test", "Playwright"],
      estado: "Proyecto demostrativo",
      enlace: "https://libreria-encantada.vercel.app",
      figuras: [
        {
          recurso: "tinta-biblioteca",
          alt: "Biblioteca en 3D con estanterías a los lados, velas flotantes y la frase «Hay libros que esperan».",
          pie: "La biblioteca, una de las propuestas de la librería.",
        },
        {
          recurso: "tinta-vestibulo",
          alt: "Vestíbulo en 3D con tres puertas que llevan a tres propuestas de la librería.",
          pie: "El vestíbulo, desde el que se elige una de las tres propuestas.",
        },
      ],
      cifra: { valor: cifraDe("Tinta de Luna"), nota: "pruebas automatizadas" },
    },
    {
      slug: "tienda-y-demos",
      nombre: "Tienda y demos",
      frase: "Una tienda de muestra y prototipos según el tipo de negocio",
      resumen:
        "Tienda de demostración con panel de administración y prototipos de sitios para distintos negocios. Todo lo que muestran es de ejemplo.",
      rol: "Diseño y desarrollo",
      nivel: "lista",
      categorias: ["web"],
      caso: {
        intro:
          "Una tienda en línea de muestra y prototipos de sitios para unos veinte tipos de negocio.",
        porQue:
          "Es más fácil decidir sobre una página que se puede recorrer que sobre una descripción.",
        reto: {
          titulo: "que volver atrás no pareciera un pago fallido",
          texto:
            "Después de pagar, tocar «Atrás» daba la impresión de que el pago había fallado. Ahora el comprador vuelve a la confirmación de su compra.",
        },
        hoy: "Las demos son públicas y todo lo que muestran es inventado.",
        aprendi: "Recorrer la compra completa como cliente encuentra lo que no aparece al probar cada pieza.",
        detalles: [
          "Tienda con catálogo, pago con tarjeta de prueba y panel de productos y pedidos.",
          "Prototipos con fotos reales, uno para cada tipo de negocio.",
        ],
      },
      tags: ["Next.js", "Vendure", "HTML", "Vercel"],
      estado: "Proyecto demostrativo",
      figuras: [
        {
          recurso: "demo-junco",
          alt: "Prototipo de sitio para una clínica de fisioterapia inventada, con botones para elegir la zona del dolor.",
          pie: "Prototipo para un negocio inventado: el visitante elige dónde le duele.",
        },
      ],
    },
  ],

  educacion: {
    titulo: "Ingeniería de Software",
    institucion: "INTEC (Instituto Tecnológico de Santo Domingo)",
    siglas: "INTEC",
    periodo: "2020 – 2025",
    distincion: "Magna Cum Laude",
    proyectoFinal: {
      nombre: "Focused",
      slug: "focused",
      detalle:
        "Sistema móvil y web de apoyo para pacientes con TDAH, psicólogos y psiquiatras.",
    },
  },

  certificaciones: [
    {
      nombre: "ISTQB Foundation Level",
      emisor: "ISTQB",
      estado: "En progreso",
    },
    { nombre: "Git y GitHub", emisor: "Ademass" },
    { nombre: "Python", emisor: "Ademass" },
    { nombre: "C#", emisor: "Ademass" },
    { nombre: "HTML5", emisor: "Ademass" },
    {
      nombre: "Internet Security",
      emisor: "Internet Society",
    },
  ],

  idiomas: [
    { idioma: "Español", nivel: "Nativo" },
    { idioma: "Inglés", nivel: "B1/B2, comunicación escrita profesional" },
  ],

  intereses: [
    "Drag racing y sim racing",
    "Armado de computadoras",
    "Manga",
    "Metal y J-rock",
  ],

  ui: {
    retrato: "Retrato de Oliver Infante",
    saltarAlContenido: "Saltar al contenido",
    navegacionPrincipal: "Navegación principal",
    abrirMenu: "Abrir menú",
    cerrarMenu: "Cerrar menú",
    cambiarIdioma: "Cambiar idioma",
    verCV: "Ver currículum",
    hablemos: "Hablemos",

    selector: {
      etiqueta: "Proyectos destacados",
      anterior: "Proyecto anterior",
      siguiente: "Proyecto siguiente",
      verTodos: "Ver todos",
    },
    filtros: {
      etiqueta: "Filtrar proyectos",
      todos: "Todos",
      mostrando: "Proyectos visibles",
      categorias: {
        web: "Web",
        movil: "Móvil",
        escritorio: "Escritorio",
        infraestructura: "Infraestructura",
        ia: "IA",
        qa: "QA",
      },
    },
    caso: {
      verCaso: "Ver el caso",
      porQue: "Por qué lo hice",
      reto: "El reto",
      hoy: "Cómo está hoy",
      aprendi: "Qué aprendí",
      detalles: "Detalles técnicos",
      rol: "Rol",
      tecnologias: "Tecnologías",
      verProyecto: "Ver proyecto",
      volver: "Volver a proyectos",
      anterior: "Anterior",
      siguiente: "Siguiente",
    },
    detalles: {
      casoDePrueba: "Ejemplo de caso de prueba",
      reporteDefecto: "Ejemplo de reporte de defecto",
      modulo: "Módulo",
      prioridad: "Prioridad",
      severidad: "Severidad",
      entorno: "Entorno",
      precondiciones: "Precondiciones",
      pasos: "Pasos",
      pasosParaReproducir: "Pasos para reproducir",
      resultadoEsperado: "Resultado esperado",
      resultadoObtenido: "Resultado obtenido",
      impacto: "Impacto",
      evidencia: "Evidencia adjunta",
      derivoEn: "Derivó en",
    },
    formacion: {
      educacion: "Educación",
      certificaciones: "Certificados",
      idiomas: "Idiomas",
      intereses: "Intereses",
      proyectoFinal: "Proyecto final de carrera",
    },
    contacto: {
      disponible:
        "Estoy abierto a puestos y proyectos de ingeniería de software. Si tienes uno en mente, escríbeme.",
      noDisponible: "Si quieres conversar sobre software, escríbeme.",
      escribirme: "Escribirme",
      email: "Correo",
      telefono: "Teléfono",
    },
    noEncontrado: {
      codigo: "Error 404",
      titulo: "Página no encontrada",
      texto:
        "Esta dirección no existe. Puede que el enlace esté mal escrito o que la página ya no esté.",
      volver: "Volver al inicio",
    },
  },

  cv: {
    tituloPagina: "Currículum",
    descripcionPagina: "Currículum de Oliver Infante, ingeniero de software.",
    titular: "Ingeniero de Software · QA e IA aplicada",
    resumen:
      "Ingeniero de software, Magna Cum Laude del INTEC. Desarrollo aplicaciones web, móviles y de escritorio, las pruebo y uso inteligencia artificial donde resuelve algo concreto. Abierto a cualquier puesto de ingeniería de software.",
    etiquetas: {
      resumen: "Resumen",
      experiencia: "Experiencia",
      proyectos: "Proyectos",
      habilidades: "Habilidades",
      educacion: "Educación",
      proyectoFinal: "Proyecto final",
      certificaciones: "Certificados",
      idiomas: "Idiomas",
    },
    descargarPdf: "Descargar PDF",
    volver: "← Portafolio",
    archivoPdf: "Oliver_Infante_CV_ES.pdf",
  },
};
