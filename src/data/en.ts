/**
 * El sitio en inglés. Gemelo de `es.ts`.
 *
 * Es traducción escrita a mano, no derivada: al cambiar contenido en `es.ts` hay que
 * reflejarlo aquí. El tipo `Contenido` garantiza que no falte ningún campo, pero no
 * puede avisar de que un texto se quedó desactualizado.
 */

import { cifraDe } from "./comun";
import type { Contenido } from "./tipos";

export const en: Contenido = {
  lang: "en",
  nombreIdioma: "English",

  titulo: "Software Engineer",
  titular: "Software engineer. I build with AI and test that it works.",
  descripcion:
    "Oliver Infante, software engineer in Santo Domingo. Web, mobile and desktop development, with a focus on QA and applied artificial intelligence.",
  ubicacion: "Santo Domingo, Dominican Republic",

  sobreMi: [
    "I am a software engineer, graduated Magna Cum Laude from INTEC. I work at Carga Fácil GHH as a junior developer and in IT support.",
    "I build software from start to finish, with a focus on QA and applied artificial intelligence. I am open to any software engineering role.",
  ],

  secciones: {
    proyectos: { titulo: "Projects" },
    experiencia: { titulo: "Experience" },
    habilidades: { titulo: "Skills" },
    comoTrabajo: {
      titulo: "How I work",
      descripcion:
        "The process I follow when testing, and two samples of my documentation.",
    },
    formacion: { titulo: "Education and certificates" },
    contacto: { titulo: "Contact" },
  },

  flujoTrabajo: [
    {
      paso: "Analyze",
      detalle:
        "I read the requirement looking for what it leaves out: what happens with empty data, with different permissions, with the connection down.",
    },
    {
      paso: "Design",
      detalle:
        "I write the cases in order of risk. First the flows that would stop the user if they failed.",
    },
    {
      paso: "Execute",
      detalle:
        "I run the suite and keep evidence of every step, so the report does not depend on my memory.",
    },
    {
      paso: "Report",
      detalle:
        "I document the defect with reproducible steps and evidence. When I can, I point to the likely cause.",
    },
    {
      paso: "Verify",
      detalle:
        "I check the fix and run regression around it: a fix can break what already worked.",
    },
  ],

  casoDePrueba: {
    id: "CP-042",
    titulo: "Assign a psychologist to a patient already assigned to another professional",
    modulo: "Patient management",
    prioridad: "High",
    tipo: "Functional · Edge case",
    precondiciones: [
      "There is an active patient with a psychologist already assigned.",
      "The session is signed in with an administrative role that can assign professionals.",
    ],
    pasos: [
      "Open the patient list and select one with an assigned professional.",
      "Open “Assign professional”.",
      "Choose a psychologist other than the current one and confirm.",
    ],
    esperado:
      "The system warns that the patient already has an assigned professional and requires explicit confirmation before reassigning. The clinical history stays linked to the patient, not to the previous professional.",
    obtenido:
      "The reassignment goes through with no warning and the history stops showing on the patient record.",
    estado: "Failed",
    defecto: "DEF-118",
  },

  reporteDefecto: {
    id: "DEF-118",
    titulo:
      "Clinical history disappears from the record when the psychologist is reassigned",
    severidad: "Critical",
    prioridad: "High",
    modulo: "Patient management",
    entorno: "Android 13 · build 1.4.2 · QA environment",
    pasos: [
      "Sign in as an administrator.",
      "Open a patient with at least two recorded sessions.",
      "Reassign the patient to another psychologist and confirm.",
      "Go back to the patient record and open the history tab.",
    ],
    esperado:
      "The history belongs to the patient and remains visible after the reassignment.",
    obtenido:
      "The tab is empty. The records are still in the database, but the query filters them by the current professional instead of by the patient.",
    impacto:
      "The incoming professional sees the patient with no clinical background. In mental health that is a risk to the patient, not an interface annoyance.",
    evidencia:
      "Video of the reproduction, screenshot of the empty record and an SQL query showing the records are there.",
  },

  habilidades: [
    {
      categoria: "Languages and frameworks",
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
      categoria: "Applied AI",
      items: [
        "Anthropic API",
        "Local models (Ollama)",
        "Local speech recognition (ONNX)",
        "Image reading with vision models",
        "Agentic systems",
        "LLM as a judge",
        "Telegram bots",
      ],
    },
    {
      categoria: "QA and testing",
      items: [
        "Manual testing",
        "Functional test cases",
        "Regression testing",
        "Automated E2E testing",
        "pytest",
        "vitest",
        "Defect reporting and tracking",
        "Root cause analysis",
      ],
    },
    {
      categoria: "Databases",
      items: ["PostgreSQL", "SQL Server", "MySQL", "SQLAlchemy", "Redis"],
    },
    {
      categoria: "Infrastructure",
      items: [
        "Linux",
        "Proxmox",
        "Docker",
        "systemd",
        "nginx",
        "VPN",
        "Backups",
        "Monitoring",
      ],
    },
    {
      categoria: "Tools",
      items: ["Git", "GitHub", "Azure DevOps", "Jira", "Trello"],
    },
  ],

  experiencia: [
    {
      puesto: "Junior Developer & IT Support",
      empresa: "Carga Fácil GHH",
      periodo: "Feb 2024 – Present",
      actual: true,
      logros: [
        "I build and maintain web applications with .NET and C#.",
        "I lead the SEO structure and design of the company website.",
        "I provide IT support and solve hardware and software issues for internal teams.",
      ],
      tags: [".NET", "C#", "SEO", "Web design", "IT support"],
    },
    {
      puesto: "Systems, Web and Brand Lead",
      empresa: "La Infantería Motorsport",
      periodo: "Ongoing",
      actual: true,
      logros: [
        "I build and maintain the team's web platform in Next.js and Supabase: a public site and an authenticated admin panel.",
        `I back the site with ${cifraDe("La Infantería")} vitest unit tests, plus smoke and security suites.`,
        "I run the shop's systems and lead brand identity, online presence and results documentation.",
      ],
      tags: ["Next.js", "Supabase", "vitest", "Security testing", "Brand"],
    },
  ],

  proyectos: [
    {
      slug: "ing-pista-ai",
      nombre: "Ing Pista AI",
      frase: "A voice race engineer for simulators",
      lineaCv: "Python voice assistant: local speech recognition, recorded telemetry and numbers computed by code",
      resumen:
        "An assistant that listens to questions while you drive in the simulator and answers out loud, using data taken from the game. Speech is recognized on the computer itself and the project is still in development.",
      rol: "Author",
      nivel: "destacado",
      categorias: ["escritorio", "ia", "qa"],
      caso: {
        problema:
          "While driving you cannot read tables or type. You have to ask out loud and get a short, correct answer.",
        hice: [
          "I recognize speech on the computer itself with ONNX models, triggered by a controller button so it only listens when I ask.",
          "I record telemetry as fixed-length binary records, because in JSON each hour would take about eight times more space.",
          "The language model interprets what I say, but the code validates the command and computes the numbers, because in a test the models reversed a fuel figure.",
          "I split recording, voice and answers into processes with a supervisor, because an audio or recognition fault can close a whole process without the code being able to catch it.",
        ],
        verifique:
          "With pytest I test the calculations, the adapters and the processes, using fake parts and recorded laps instead of a running game. The tests protect that recording continues even if another part fails and that a number I did not say is not accepted without confirmation. An independent verification found that restarting with a full disk split the recorded session, and I fixed it.",
        resultado:
          "It is in development and I do not use it in real races yet. I test it with recorded laps and with the simulator.",
      },
      tags: ["Python", "ONNX", "Anthropic API", "pytest", "Voice"],
      estado: "In development",
      figuras: [
        {
          recurso: "ing-pista-panel",
          alt: "On-screen widgets with lap times, temperatures, gap to the best lap and current gear.",
          pie: "Widgets over the game: lap times, temperatures and the gap to your best lap.",
        },
        {
          recurso: "ing-pista-posiciones",
          alt: "On-screen widgets with the start flag, fuel level and the positions of five cars.",
          pie: "A race start: fuel and positions.",
        },
        {
          recurso: "ing-pista-trazado",
          alt: "Widget with the track map, the next corner highlighted and the current gear.",
          pie: "Next corner call on the track map.",
        },
      ],
    },
    {
      slug: "franky",
      nombre: "Franky",
      frase: "Home lab and AI assistant",
      lineaCv: "Voice assistant, a web panel with typed actions and the Linux infrastructure that hosts them",
      resumen:
        "My lab at home: a voice assistant, automations and the services I use every day. It can also be run from a web panel and an iPhone and Apple Watch app.",
      rol: "Author and administrator",
      nivel: "destacado",
      categorias: ["infraestructura", "ia", "web", "movil", "qa"],
      caso: {
        problema:
          "I wanted my own assistant and a place to run my services, with control over what each part is allowed to do.",
        hice: [
          "A voice assistant for the web, the iPhone and the Apple Watch. Code handles simple commands without a model, to answer sooner, and a local model answers when the quota runs out.",
          "Anything arriving by email, audio or screenshot is treated as data and never as a command, and an email stays pending until I approve it, so someone else's text cannot act in my name.",
          "A web panel with typed actions instead of free-form commands, two-step confirmation and a record of every run, so a misheard phrase cannot execute anything by itself.",
          "I designed, directed and validated the infrastructure, built with AI help: Proxmox, Linux, systemd and Docker, with backups and monitoring.",
        ],
        verifique:
          "The pytest tests use real files and SQLite databases in temporary folders, and only mock external calls. They protect rules that must not break: one fails if a secret appears in the repository and others require confirmation before an email is sent.",
        resultado:
          "In daily use, to set reminders, check my pending items and ask questions by voice.",
      },
      tags: ["Python", "Proxmox", "Linux", "Docker", "systemd", "pytest"],
      estado: "In use",
      figuras: [
        {
          recurso: "franky-panel",
          alt: "Franky web dashboard with a system summary and seven running services.",
          pie: "Control dashboard, with sample data.",
        },
        {
          recurso: "franky-registro",
          alt: "Window with the last log lines of a backup job.",
          pie: "Backup log, with sample data.",
        },
      ],
      cifra: { valor: cifraDe("Franky", "Panel"), nota: "automated tests" },
    },
    {
      slug: "gestor",
      nombre: "Gestor",
      frase: "Clients, collections and follow-up for my business in one place",
      lineaCv: "FastAPI and SQLite system for the prospects, clients, jobs and collections of my business",
      resumen:
        "My own system for finding website clients and looking after them. It brings together prospects, clients, collections, ongoing jobs and follow-up.",
      rol: "Author",
      nivel: "destacado",
      categorias: ["web", "qa"],
      caso: {
        problema:
          "I needed to know who to write to, who replied, which job is in progress and who owes money.",
        hice: [
          "The path of each prospect until it becomes a client, with pending follow-ups in view so it does not depend on my memory.",
          "Charges are never deleted: they are voided with a reason or corrected with a new entry, a person confirms each payment and every change records its author, so the accounts can be rebuilt.",
          "Amounts stored as whole cents and the exchange rate saved with each payment in pesos, so a past payment does not change when the dollar does.",
          "Server-rendered pages with FastAPI and SQLite, and numbered migrations that are never edited once published, so the database always upgrades the same way.",
        ],
        verifique:
          "With pytest I cover the pages, the collections, the migrations and the deployment. Among other things, they check that a maintenance fee is not billed twice, that the application keeps responding while the database is busy and that a phone number does not end up in the server logs.",
        resultado:
          "In production: it is where I keep the business's prospects, ongoing jobs and collections.",
      },
      tags: ["Python", "FastAPI", "SQLite", "Jinja2", "systemd", "pytest"],
      estado: "In production",
      figuras: [
        {
          recurso: "gestor-cobros",
          alt: "Payments screen grouped into overdue, due soon and up to date.",
          pie: "Payments by status, with sample data.",
        },
        {
          recurso: "gestor-movil",
          alt: "A client record on a phone with a payment reminder already written.",
          pie: "A reminder ready to send, with sample data.",
        },
        {
          recurso: "gestor-ficha",
          alt: "A client record with maintenance plan, next due date, reminder and payments.",
          pie: "A client record, with sample data.",
        },
      ],
    },
    {
      slug: "kepubli",
      nombre: "Kepubli",
      frase: "Your series, converted and sent to your e-ink reader",
      lineaCv: "Python Telegram bot that downloads series, converts them for e-ink and delivers them, on Docker",
      resumen:
        "A multi-user Telegram bot in production with real users. It tracks each person's series, converts them to KEPUB and delivers them to the reader.",
      rol: "Author and maintainer",
      nivel: "destacado",
      categorias: ["web", "infraestructura", "qa"],
      caso: {
        problema:
          "It started from a personal problem: preparing every read for an e-ink reader by hand.",
        hice: [
          "A separate library, devices and notifications for each person, so everyone gets only their own series on their Kobo or Kindle.",
          "A process that downloads, converts and delivers, with one module per source, so fixing one site does not change how the others behave.",
          "If a source fails, the bot says so instead of answering that there is nothing new, and an unpublished chapter is skipped and retried so it does not stall the series.",
          "I check every address a user sends before downloading it, so it cannot point to the server's internal network. It is deployed with Docker.",
        ],
        verifique:
          "With pytest I cover the bot commands, the sources, the conversion and the subscriptions. Several tests pin failures that already happened, such as a broken source that looked up to date or a device type that made the conversion fail.",
        resultado:
          "In production, with real users who get the new chapters of their series on their reader.",
      },
      tags: ["Python", "Telegram Bot API", "Docker", "pytest"],
      estado: "In production",
      enlace: "https://kepubli.com",
      figuras: [
        {
          recurso: "kepubli-web",
          alt: "Kepubli public page, in Spanish, offering manga delivery to Kobo or Kindle.",
          pie: "The public page at kepubli.com.",
        },
        {
          recurso: "kepubli-movil",
          alt: "The Kepubli page on a phone, with the button to start for free.",
          pie: "The same page on a phone.",
        },
      ],
      cifra: { valor: cifraDe("Kepubli"), nota: "automated tests" },
    },
    {
      slug: "la-infanteria",
      nombre: "La Infantería Motorsport",
      frase: "A racing team's site and admin panel, with tested permissions",
      resumen:
        "Web platform for the team and the shop on Next.js and Supabase. It has a public site and an authenticated admin panel.",
      rol: "Development, QA and administration",
      nivel: "secundario",
      categorias: ["web", "qa"],
      caso: {
        problema:
          "The site had to show the cars, results and products of the team and the shop, with content published without touching code.",
        hice: [
          "The public site and the admin panel, separated by route.",
          "Database permission rules so the public can only read what is published.",
          "An ISTQB audit of the site itself, with the defects fixed and closed with their regression tests.",
        ],
        verifique:
          "Unit, smoke and security tests in vitest. The security ones check that forbidden actions fail and the data stays intact.",
      },
      tags: ["Next.js", "Supabase", "PostgreSQL", "vitest"],
      cifra: { valor: cifraDe("La Infantería"), nota: "unit tests" },
    },
    {
      slug: "delta",
      nombre: "Delta",
      frase: "Sim racing telemetry: where you lose time and why",
      resumen:
        "A platform that analyzes the data from a simulator session. It compares laps and points to the setup change that can win time back.",
      rol: "Developer",
      nivel: "secundario",
      categorias: ["web", "ia", "qa"],
      caso: {
        hice: [
          "A FastAPI API with PostgreSQL and asynchronous processing on Celery and Redis.",
          "Custom parsers for telemetry and car setup files.",
          "Lap comparison, with the Anthropic API to interpret the results.",
          "A Next.js interface with accounts and driver, engineer and administrator roles.",
        ],
        verifique:
          "Automated pytest tests over the parsers and the analysis engine.",
      },
      tags: ["FastAPI", "PostgreSQL", "Celery", "Next.js", "Docker", "pytest"],
      estado: "In development",
      enlace: "https://github.com/Inf015/Delta",
      figuras: [
        {
          recurso: "delta-telemetria",
          alt: "Telemetry traces of a lap in Delta: speed curve with throttle and brake channels along the circuit.",
          pie: "Traces of one lap: speed on top, throttle and brake below.",
        },
      ],
      cifra: { valor: cifraDe("Delta"), nota: "automated tests" },
    },
    {
      slug: "focused",
      nombre: "Focused",
      frase: "ADHD support that connects patients and professionals",
      resumen:
        "A mobile and web system for ADHD patients, psychologists and psychiatrists. It was my final degree project.",
      rol: "Mobile developer and QA",
      nivel: "secundario",
      categorias: ["movil", "web", "qa"],
      caso: {
        hice: [
          "The mobile app in Flutter.",
          "The functional test cases for the patient and clinical staff flows.",
          "Regression suites before each release, with defect tracking in Azure DevOps.",
        ],
        verifique:
          "Functional cases and regression over the patient and clinical staff modules.",
      },
      tags: ["Flutter", "Dart", "Manual QA", "Azure DevOps"],
      estado: "Final degree project",
    },
    {
      slug: "facturacion",
      nombre: "Invoicing",
      frase: "Invoices, payments and prescriptions read from a photo",
      resumen:
        "An installable web app for invoicing in a small business. It reads photographed prescriptions with a vision model, and a person confirms the data before saving.",
      rol: "Author",
      nivel: "secundario",
      categorias: ["web", "movil", "ia"],
      caso: {
        problema:
          "The business invoices without keeping inventory, charges in cash or on credit with partial payments, and its prices move with the market.",
        hice: [
          "Cash and credit invoices, with full and partial payments.",
          "Editable prices with history, and reports.",
          "Prescription reading from a photo with Claude Haiku; the photo is not stored.",
        ],
        verifique: "Automated vitest tests.",
        resultado: "In use.",
      },
      tags: ["Next.js", "PostgreSQL", "Anthropic API", "vitest"],
      estado: "In use",
      cifra: { valor: cifraDe("Facturación"), nota: "automated tests" },
    },
    {
      slug: "botqa",
      nombre: "botqa",
      frase: "End-to-end testing for WhatsApp bots",
      resumen:
        "A local model talks to the bot as if it were a customer and another one grades the conversation against a checklist. It is open source.",
      rol: "Author",
      nivel: "lista",
      categorias: ["ia", "qa"],
      caso: {
        problema:
          "Testing a conversational bot by hand does not scale, and exact text matching does not work because the right answer is never identical.",
        hice: [
          "Scenarios in JSON files with a persona, a goal and a checklist.",
          "Runs on local models in Ollama, so conversations never leave the machine.",
          "An HTML report per run with each criterion, its evidence and the full conversation.",
        ],
        verifique: "Automated tests for the engine itself.",
      },
      tags: ["Node.js", "Ollama", "E2E testing", "Open source"],
      enlace: "https://github.com/Inf015/botqa",
      figuras: [
        {
          recurso: "botqa-reporte",
          alt: "A botqa report with a six-criteria scenario, three met and three missed, each with its evidence.",
          pie: "Report of a run against a sample business.",
        },
      ],
      cifra: { valor: cifraDe("botqa"), nota: "automated tests" },
    },
    {
      slug: "tinta-de-luna",
      nombre: "Tinta de Luna",
      frase: "A fictional bookshop you enter in 3D",
      resumen:
        "A prototype with a 3D lobby that leads to three site concepts. It is a demonstration project.",
      rol: "Design, development and QA",
      nivel: "lista",
      categorias: ["web", "qa"],
      caso: {
        hice: [
          "HTML, CSS and JavaScript with no build step, with WebGL scenes in three.js.",
          "A usable version on mobile and with reduced motion, so 3D is never required.",
        ],
        verifique:
          "node:test tests over the shop logic, and smoke tests on desktop and mobile.",
      },
      tags: ["JavaScript", "three.js", "WebGL", "node:test", "Playwright"],
      estado: "Demonstration project",
      enlace: "https://libreria-encantada.vercel.app",
      figuras: [
        {
          recurso: "tinta-vestibulo",
          alt: "3D lobby with three doors leading to three takes on the bookshop.",
          pie: "The lobby, where you pick one of the three takes.",
        },
      ],
      cifra: { valor: cifraDe("Tinta de Luna"), nota: "automated tests" },
    },
    {
      slug: "tienda-y-demos",
      nombre: "Store and demos",
      frase: "A sample store and prototypes by business type",
      resumen:
        "A demo online store with an admin panel, and website prototypes for different types of business. All businesses, products and payments are samples.",
      rol: "Design and development",
      nivel: "lista",
      categorias: ["web"],
      caso: {
        problema:
          "It is easier to decide on a page you can click through than on a description.",
        hice: [
          "A store with a catalog, checkout with a test card, and a panel for products and orders.",
          "Prototypes in three styles and three levels of complexity.",
        ],
      },
      tags: ["Next.js", "Vendure", "HTML", "Vercel"],
      estado: "Demonstration project",
      figuras: [
        {
          recurso: "demo-clinica",
          alt: "Website prototype for a made-up dental clinic, with buttons to book a visit.",
          pie: "Prototype for a made-up business.",
        },
      ],
    },
  ],

  educacion: {
    titulo: "B.Sc. in Software Engineering",
    institucion: "INTEC (Instituto Tecnológico de Santo Domingo)",
    siglas: "INTEC",
    periodo: "2020 – 2025",
    distincion: "Magna Cum Laude",
    proyectoFinal: {
      nombre: "Focused",
      slug: "focused",
      detalle:
        "Mobile and web support system for ADHD patients, psychologists and psychiatrists.",
    },
  },

  certificaciones: [
    {
      nombre: "ISTQB Foundation Level",
      emisor: "ISTQB",
      estado: "In progress",
      anio: "2026",
    },
    { nombre: "Git and GitHub", emisor: "Ademass" },
    { nombre: "Python", emisor: "Ademass" },
    { nombre: "C#", emisor: "Ademass" },
    { nombre: "HTML5", emisor: "Ademass" },
    {
      nombre: "Internet Security",
      emisor: "Internet Society",
    },
  ],

  idiomas: [
    { idioma: "Spanish", nivel: "Native" },
    { idioma: "English", nivel: "B1/B2, professional written communication" },
  ],

  intereses: [
    "Drag racing and sim racing",
    "PC building",
    "Manga",
    "Metal and J-rock",
  ],

  ui: {
    retrato: "Portrait of Oliver Infante",
    saltarAlContenido: "Skip to content",
    navegacionPrincipal: "Main navigation",
    abrirMenu: "Open menu",
    cerrarMenu: "Close menu",
    cambiarIdioma: "Change language",
    verCV: "View résumé",
    hablemos: "Let's talk",

    selector: {
      etiqueta: "Featured projects",
      anterior: "Previous project",
      siguiente: "Next project",
      verTodos: "View all",
    },
    filtros: {
      etiqueta: "Filter projects",
      todos: "All",
      mostrando: "Projects shown",
      categorias: {
        web: "Web",
        movil: "Mobile",
        escritorio: "Desktop",
        infraestructura: "Infrastructure",
        ia: "AI",
        qa: "QA",
      },
    },
    caso: {
      verCaso: "View case",
      problema: "Problem",
      hice: "What I did",
      verifique: "How I verified it",
      resultado: "Outcome",
      rol: "Role",
      tecnologias: "Technologies",
      verProyecto: "View project",
      volver: "Back to projects",
      anterior: "Previous",
      siguiente: "Next",
    },
    detalles: {
      casoDePrueba: "Sample test case",
      reporteDefecto: "Sample defect report",
      modulo: "Module",
      prioridad: "Priority",
      severidad: "Severity",
      entorno: "Environment",
      precondiciones: "Preconditions",
      pasos: "Steps",
      pasosParaReproducir: "Steps to reproduce",
      resultadoEsperado: "Expected result",
      resultadoObtenido: "Actual result",
      impacto: "Impact",
      evidencia: "Attached evidence",
      derivoEn: "Led to",
    },
    formacion: {
      educacion: "Education",
      certificaciones: "Certificates",
      idiomas: "Languages",
      intereses: "Interests",
      proyectoFinal: "Final degree project",
    },
    contacto: {
      disponible:
        "I am open to software engineering roles and projects. If you have one in mind, write to me.",
      noDisponible: "If you would like to talk about software, write to me.",
      escribirme: "Write to me",
      email: "Email",
      telefono: "Phone",
    },
    noEncontrado: {
      codigo: "Error 404",
      titulo: "Page not found",
      texto:
        "This address does not exist. The link may be mistyped, or the page may be gone.",
      volver: "Back to home",
    },
  },

  cv: {
    tituloPagina: "Résumé",
    descripcionPagina: "Résumé of Oliver Infante, software engineer.",
    titular: "Software Engineer · QA & Applied AI",
    resumen:
      "Software engineer, Magna Cum Laude from INTEC. I build web, mobile and desktop applications, test them, and use artificial intelligence where it solves something concrete. Open to any software engineering role.",
    etiquetas: {
      resumen: "Summary",
      experiencia: "Experience",
      proyectos: "Projects",
      habilidades: "Skills",
      educacion: "Education",
      proyectoFinal: "Final project",
      certificaciones: "Certificates",
      idiomas: "Languages",
    },
    descargarPdf: "Download PDF",
    volver: "← Portfolio",
    archivoPdf: "Oliver_Infante_CV_EN.pdf",
  },
};
