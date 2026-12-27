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
    "Hago software de principio a fin, con énfasis en QA y en inteligencia artificial aplicada. Estoy abierto a cualquier puesto de ingeniería de software.",
  ],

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
        "VPN",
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
        "Asistente que escucha preguntas mientras manejas en el simulador y responde hablando, con datos tomados del juego. La voz se reconoce en la propia computadora y el proyecto sigue en desarrollo.",
      rol: "Autor",
      nivel: "destacado",
      categorias: ["escritorio", "ia", "qa"],
      caso: {
        problema:
          "Mientras manejas no puedes mirar tablas ni escribir. Hay que preguntar en voz alta y recibir una respuesta corta y correcta.",
        hice: [
          "Reconozco la voz en la propia computadora con modelos ONNX, activados con un botón del mando para que solo escuche cuando se lo pido.",
          "Grabo la telemetría en registros binarios de largo fijo, porque en JSON cada hora ocuparía unas ocho veces más.",
          "El modelo de lenguaje interpreta lo que digo, pero el código valida la orden y calcula los números, porque en una prueba los modelos invirtieron un dato de combustible.",
          "Separé la grabación, la voz y las respuestas en procesos con un supervisor, porque un fallo del audio o del reconocimiento puede cerrar un proceso entero sin que el código lo atrape.",
        ],
        verifique:
          "Con pytest pruebo los cálculos, los adaptadores y los procesos, con piezas falsas y vueltas grabadas en lugar del juego abierto. Las pruebas protegen que la grabación siga aunque otra parte falle y que un número que no dije no se acepte sin confirmar. Una verificación independiente encontró que reiniciar con el disco lleno partía la sesión grabada y lo corregí.",
        resultado:
          "Está en desarrollo y todavía no lo uso en carreras reales. Lo pruebo con vueltas grabadas y con el simulador.",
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
        "Mi laboratorio en casa: un asistente con voz, automatizaciones y los servicios que uso a diario. Se maneja también desde un panel web y una app para iPhone y Apple Watch.",
      rol: "Autor y administrador",
      nivel: "destacado",
      categorias: ["infraestructura", "ia", "web", "movil", "qa"],
      caso: {
        problema:
          "Quería un asistente propio y un lugar donde correr mis servicios, con control sobre lo que cada parte puede hacer.",
        hice: [
          "Un asistente con voz para la web, el iPhone y el Apple Watch. Las órdenes simples las resuelve el código sin modelo, para contestar antes, y si se agota el cupo responde un modelo local.",
          "Lo que llega por correo, audio o capturas se trata como dato y nunca como orden, y un correo queda pendiente hasta que lo apruebo, para que un texto ajeno no actúe en mi nombre.",
          "Un panel web con acciones tipadas en lugar de comandos libres, confirmación en dos pasos y registro de cada ejecución, para que una frase mal entendida no ejecute nada sola.",
          "Diseñé, dirigí y validé la infraestructura, hecha con ayuda de IA: Proxmox, Linux, systemd y Docker, con copias de seguridad y monitoreo.",
        ],
        verifique:
          "Las pruebas en pytest usan archivos y bases SQLite reales en carpetas temporales, y solo simulan las llamadas externas. Protegen reglas que no deben romperse: una falla si aparece un secreto en el repositorio y otras exigen confirmación antes de enviar un correo.",
        resultado:
          "En uso diario, para pedir recordatorios, consultar mis pendientes y hacer consultas por voz.",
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
      frase: "Clientes, cobros y seguimiento de mi negocio en un solo lugar",
      lineaCv: "Sistema en FastAPI y SQLite para los prospectos, clientes, trabajos y cobros de mi negocio",
      resumen:
        "Sistema propio para conseguir clientes de páginas web y atenderlos. Reúne prospectos, clientes, cobros, trabajos en curso y seguimiento.",
      rol: "Autor",
      nivel: "destacado",
      categorias: ["web", "qa"],
      caso: {
        problema:
          "Necesitaba saber a quién escribirle, quién contestó, qué trabajo está en curso y quién debe.",
        hice: [
          "El recorrido de cada prospecto hasta que es cliente, con los seguimientos pendientes a la vista para no depender de mi memoria.",
          "Cobros que no se borran: se anulan con motivo o se corrigen con otro movimiento, un pago lo confirma una persona y cada cambio queda con su autor, para poder reconstruir las cuentas.",
          "Montos en centavos enteros y la tasa de cambio guardada en cada pago en pesos, para que un cobro ya hecho no cambie cuando cambia el dólar.",
          "Páginas generadas en el servidor con FastAPI y SQLite, y migraciones numeradas que no se editan una vez publicadas, para que la base se actualice siempre igual.",
        ],
        verifique:
          "Con pytest cubro las páginas, los cobros, las migraciones y el despliegue. Entre otras cosas, comprueban que un mantenimiento no quede cobrado dos veces, que la aplicación siga respondiendo con la base ocupada y que un teléfono no termine escrito en los registros del servidor.",
        resultado:
          "En producción: es donde llevo los prospectos, los trabajos en curso y los cobros del negocio.",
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
        problema:
          "Nació de un problema personal: preparar a mano cada lectura para un lector de tinta electrónica.",
        hice: [
          "Biblioteca, dispositivos y avisos separados por persona, para que cada quien reciba solo lo suyo en su Kobo o Kindle.",
          "Un proceso que descarga, convierte y entrega, con un módulo por fuente, para que arreglar un sitio no cambie el comportamiento de los demás.",
          "Si una fuente falla, el bot lo dice en lugar de responder que no hay novedades, y un capítulo sin publicar se salta y se reintenta para que no detenga la serie.",
          "Reviso cada dirección que envía un usuario antes de descargarla, para que no apunte a la red interna del servidor. Se despliega con Docker.",
        ],
        verifique:
          "Con pytest cubro los comandos del bot, las fuentes, la conversión y las suscripciones. Varias pruebas fijan fallos que ya ocurrieron, como una fuente rota que parecía estar al día o un tipo de dispositivo que hacía fallar la conversión.",
        resultado:
          "En producción, con usuarios reales que reciben en su lector los capítulos nuevos de sus series.",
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
        problema:
          "El sitio tenía que mostrar autos, resultados y productos del equipo y del taller, con contenido que se publica sin tocar código.",
        hice: [
          "El sitio público y el panel de administración, separados por rutas.",
          "Reglas de permisos en la base de datos para que el público solo lea lo publicado.",
          "Una auditoría ISTQB del propio sitio, con los defectos corregidos y cerrados con su prueba de regresión.",
        ],
        verifique:
          "Pruebas unitarias, de humo y de seguridad en vitest. Las de seguridad comprueban que lo no permitido falle y que los datos sigan intactos.",
      },
      tags: ["Next.js", "Supabase", "PostgreSQL", "vitest"],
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
        hice: [
          "Una API en FastAPI con PostgreSQL y procesamiento asíncrono con Celery y Redis.",
          "Lectores propios para archivos de telemetría y de configuración del auto.",
          "Comparación entre vueltas, con la API de Anthropic para interpretar los resultados.",
          "Una interfaz en Next.js con cuentas y roles de piloto, técnico y administrador.",
        ],
        verifique:
          "Pruebas automatizadas en pytest sobre los lectores y el motor de análisis.",
      },
      tags: ["FastAPI", "PostgreSQL", "Celery", "Next.js", "Docker", "pytest"],
      estado: "En desarrollo",
      enlace: "https://github.com/Inf015/Delta",
      figuras: [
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
        hice: [
          "La app móvil en Flutter.",
          "Los casos de prueba funcionales de los flujos de pacientes y de personal clínico.",
          "Las suites de regresión antes de cada entrega, con seguimiento de defectos en Azure DevOps.",
        ],
        verifique:
          "Casos funcionales y regresión sobre los módulos de pacientes y de personal clínico.",
      },
      tags: ["Flutter", "Dart", "QA manual", "Azure DevOps"],
      estado: "Proyecto final de carrera",
    },
    {
      slug: "facturacion",
      nombre: "Facturación",
      frase: "Facturas, cobros y recetas leídas desde una foto",
      resumen:
        "App web instalable en el teléfono para facturar en un negocio pequeño. Lee recetas fotografiadas con un modelo de visión y una persona confirma los datos antes de guardar.",
      rol: "Autor",
      nivel: "secundario",
      categorias: ["web", "movil", "ia"],
      caso: {
        problema:
          "El negocio factura sin manejar inventario, cobra al contado o a crédito con abonos y sus precios cambian con el mercado.",
        hice: [
          "Facturas al contado y a crédito, con pagos y abonos.",
          "Precios editables con historial y reportes.",
          "Lectura de recetas por foto con Claude Haiku; la foto no se guarda.",
        ],
        verifique: "Pruebas automatizadas con vitest.",
        resultado: "En uso.",
      },
      tags: ["Next.js", "PostgreSQL", "API de Anthropic", "vitest"],
      estado: "En uso",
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
        problema:
          "Probar a mano un bot conversacional no escala, y comparar textos exactos no sirve porque la respuesta correcta nunca es igual.",
        hice: [
          "Escenarios en archivos JSON con una persona, un objetivo y una lista de criterios.",
          "Ejecución con modelos locales en Ollama, sin que las conversaciones salgan de la máquina.",
          "Un reporte HTML por corrida con cada criterio, su evidencia y la conversación completa.",
        ],
        verifique: "Pruebas automatizadas del propio motor.",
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
        hice: [
          "HTML, CSS y JavaScript sin paso de compilación, con escenas WebGL en three.js.",
          "Una versión utilizable en móvil y con movimiento reducido, para que el 3D no sea obligatorio.",
        ],
        verifique:
          "Pruebas con node:test sobre la lógica de la tienda y pruebas de humo en escritorio y móvil.",
      },
      tags: ["JavaScript", "three.js", "WebGL", "node:test", "Playwright"],
      estado: "Proyecto demostrativo",
      enlace: "https://libreria-encantada.vercel.app",
      figuras: [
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
        "Tienda en línea de demostración con panel de administración, y prototipos de sitios para distintos tipos de negocio. Todos los negocios, productos y pagos son de ejemplo.",
      rol: "Diseño y desarrollo",
      nivel: "lista",
      categorias: ["web"],
      caso: {
        problema:
          "Es más fácil decidir sobre una página que se puede recorrer que sobre una descripción.",
        hice: [
          "Una tienda con catálogo, compra con tarjeta de prueba y panel de productos y pedidos.",
          "Prototipos en tres estilos y tres niveles de complejidad.",
        ],
      },
      tags: ["Next.js", "Vendure", "HTML", "Vercel"],
      estado: "Proyecto demostrativo",
      figuras: [
        {
          recurso: "demo-clinica",
          alt: "Prototipo de sitio para una clínica dental inventada, con botones para pedir cita.",
          pie: "Prototipo para un negocio inventado.",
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
      anio: "2026",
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
      problema: "Problema",
      hice: "Qué hice",
      verifique: "Cómo lo verifiqué",
      resultado: "Resultado",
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
