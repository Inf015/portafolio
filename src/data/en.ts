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
    "I am a software engineer and graduated Magna Cum Laude from INTEC. I work at Carga Fácil GHH as a junior developer and in IT support.",
    "My emphasis is on QA and applied artificial intelligence: I look for what breaks in software, and I use AI where it solves something concrete.",
  ],
  disponibilidad: "Open to any software engineering role.",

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
        "I run the workshop's systems and lead brand identity, online presence and results documentation.",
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
        "A voice assistant that answers questions while you drive in the simulator, using game data. It recognizes speech on the computer and is in development.",
      rol: "Author",
      nivel: "destacado",
      categorias: ["escritorio", "ia", "qa"],
      caso: {
        intro:
          "A voice assistant you can ask questions while you drive in the simulator. It answers with data from the game.",
        porQue:
          "I wanted a race engineer I could talk to in real time during my sim racing sessions.",
        reto: {
          titulo: "never calling a cancelled lap valid",
          texto:
            "The game cancelled one of my laps for cutting the track, and the assistant told me four times that it was valid. The only field it read never changed. It now reads the game's cut warning, and when it has no data it says it doesn't know. I confirmed this in the simulator on my PC.",
        },
        hoy: "In development. I test it in the simulator and don't use it in real races yet.",
        aprendi: "When the source says nothing, the right answer is “I don't know”.",
        detalles: [
          "Speech is recognized on the computer itself with ONNX models, triggered by a controller button.",
          "The language model interprets the sentence; code validates the command and computes the numbers.",
          "Recording, voice and answers run as separate processes under a supervisor.",
          "Telemetry is stored as fixed-length binary records.",
        ],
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
        intro:
          "My lab at home and the voice assistant that runs on it, for the web, iPhone and Apple Watch.",
        porQue:
          "I wanted to replace my Alexa with an assistant I could talk to naturally, without handing it one order at a time.",
        reto: {
          titulo: "not keeping me waiting",
          texto:
            "It took too long to answer: a compound order took 21 to 30 seconds. Code now handles simple orders without a model, in 0.8 seconds. I changed how it detects that I have finished speaking, and audio plays as it is generated. The model's median response fell from 8.6 to 5.3 seconds. There is still room to improve.",
        },
        hoy: `I use it every day. It has ${cifraDe("Franky", "Panel")} automated tests.`,
        aprendi: "Measure on real conversations, because my estimates were wrong.",
        detalles: [
          "Anything arriving by email, audio or screenshot is treated as data, never as a command.",
          "The web panel uses typed actions, two-step confirmation and a log of every run.",
          "I designed, directed and validated the infrastructure, built with AI help: Proxmox, Linux, systemd and Docker.",
          "When the quota runs out, a local model answers.",
        ],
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
      frase: "Clients, collections and follow-up for my website business",
      lineaCv: "FastAPI and SQLite system for the prospects, clients, jobs and collections of my website business",
      resumen:
        "My own system for finding website clients and looking after them. It brings together prospects, clients, collections, ongoing jobs and follow-up.",
      rol: "Author",
      nivel: "destacado",
      categorias: ["web", "qa"],
      caso: {
        intro:
          "The system where I keep the prospects, clients, jobs and payments of my website business.",
        porQue:
          "I wanted a single place for everything in my website business.",
        reto: {
          titulo: "not counting an automatic greeting as a customer",
          texto:
            "Some businesses reply with an automatic greeting, and the system counted it as an interested customer. It now discards a reply only if the whole message matches a known greeting. When in doubt, it counts it as written by a person, because losing a real customer is worse.",
        },
        hoy: "In production since November 2026.",
        aprendi: "When in doubt, pick the mistake that costs less.",
        detalles: [
          "Charges are never deleted: they are voided with a reason or corrected with a new entry.",
          "Amounts are stored as whole cents, and each payment in pesos keeps its exchange rate.",
          "Every change is recorded with its author.",
        ],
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
        intro:
          "A Telegram bot that follows your series and puts every new chapter on your Kobo or Kindle.",
        porQue:
          "I used to prepare every read for my e-reader by hand: download, convert and copy the file. I automated it for myself, and today other people use it.",
        reto: {
          titulo: "never failing silently",
          texto:
            "When a source website broke, the bot answered that there were no new chapters. It looked up to date and it wasn't. I gave each source its own module, made the bot speak up when one fails and added a test so it can't happen again.",
        },
        hoy: `In production, with real users and ${cifraDe("Kepubli")} automated tests.`,
        aprendi: "An error you can see is better than a calm, false answer.",
        detalles: [
          "Each person has their own library, devices and notifications.",
          "Every address a user sends is checked so it can't reach the server's internal network.",
          "An unpublished chapter is skipped and retried later.",
          "Deployed with Docker.",
        ],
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
        "Web platform for the team and its workshop, built on Next.js and Supabase. It has a public site and an authenticated admin panel.",
      rol: "Development, QA and administration",
      nivel: "secundario",
      categorias: ["web", "qa"],
      caso: {
        intro:
          "The public website and admin panel of a racing team and its workshop.",
        porQue:
          "So the team and the workshop can publish their cars, results and products without touching code.",
        reto: {
          titulo: "tests that could not fail",
          texto:
            "The carousel's browser tests stayed green while the carousel was broken. An independent review rejected them four times. Rather than fixing only that test, I fixed the whole family of tests that had the same problem.",
        },
        hoy: `I still look after the site, which has ${cifraDe("La Infantería")} unit tests.`,
        aprendi: "A passing test proves nothing until you have seen it fail.",
        detalles: [
          "Database permission rules: the public can only read what is published.",
          "Security tests check that forbidden actions fail and the data stays intact.",
          "An ISTQB audit of the site itself, with each defect closed with its regression test.",
        ],
      },
      tags: ["Next.js", "Supabase", "PostgreSQL", "vitest"],
      figuras: [
        {
          recurso: "infanteria-inicio",
          alt: "Workshop page with a photo of tools, a headline about speed and precision, and four team figures.",
          pie: "How the public site introduces the workshop.",
        },
        {
          recurso: "infanteria-servicios",
          alt: "Services page with cards such as diagnostics, general mechanics and track preparation.",
          pie: "The workshop's services.",
        },
        {
          recurso: "infanteria-movil",
          alt: "The workshop introduction on a phone screen.",
          pie: "The same site on a phone.",
        },
      ],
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
        intro:
          "A web platform that analyzes the telemetry of a simulator session and compares laps.",
        porQue:
          "To find which part of a lap is losing time.",
        reto: {
          titulo: "wrong results with no error in sight",
          texto:
            "When a sector's data was missing, the entire lap time showed up as time to gain, and nothing warned about it. I fixed it so missing data is not treated as a result.",
        },
        hoy: `The code is public on GitHub, with ${cifraDe("Delta")} automated tests.`,
        aprendi: "In analysis, the worst errors are the ones that don't look like errors.",
        detalles: [
          "A FastAPI API with PostgreSQL and asynchronous processing on Celery and Redis.",
          "Custom parsers for telemetry and car setup files.",
          "The Anthropic API helps interpret the lap comparison.",
          "A Next.js interface with driver, engineer and administrator roles.",
        ],
      },
      tags: ["FastAPI", "PostgreSQL", "Celery", "Next.js", "Docker", "pytest"],
      estado: "Public code",
      enlace: "https://github.com/Inf015/Delta",
      figuras: [
        {
          recurso: "delta-mapa",
          alt: "Track map in Delta, colored by which session is faster in each stretch, with both lap times and the gap.",
          pie: "Where each session gains, with sample data.",
        },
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
        intro:
          "A mobile and web system that connects ADHD patients with psychologists and psychiatrists.",
        porQue:
          "It was the final project of my Software Engineering degree.",
        hoy: "Submitted as my final degree project at INTEC.",
        detalles: [
          "I built the mobile app in Flutter.",
          "I wrote the functional test cases for the patient and clinical staff flows.",
          "I ran regression suites before each release, tracking defects in Azure DevOps.",
        ],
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
        intro:
          "A web app for invoicing from a phone in a small business.",
        porQue:
          "The business needed to invoice without keeping inventory, with prices that change, and to read prescriptions from a photo.",
        reto: {
          titulo: "reading handwriting without making things up",
          texto:
            "In a small test with six prescriptions, the app read all eight quantities correctly. It filled in the name on four and left it blank on two, inventing none. A person confirms the data before saving.",
        },
        hoy: `In use since November 2026, with ${cifraDe("Facturación")} automated tests.`,
        aprendi: "A blank field is better than a guess.",
        detalles: [
          "Cash and credit invoices, with full and partial payments.",
          "Editable prices, with history and reports.",
          "Prescriptions are read with Claude Haiku and the photo is not stored.",
        ],
      },
      tags: ["Next.js", "PostgreSQL", "Anthropic API", "vitest"],
      estado: "In use",
      figuras: [
        {
          recurso: "facturacion-lista",
          alt: "Invoice list with a customer search box and each invoice's amount and payment status.",
          pie: "Invoice list, with sample data.",
        },
        {
          recurso: "facturacion-detalle",
          alt: "An invoice on a phone with its line items, shipping, total and balance due.",
          pie: "A single invoice, with sample data.",
        },
        {
          recurso: "facturacion-reportes",
          alt: "A period report on a phone with income, net profit and total billed.",
          pie: "Report for a period, with sample data.",
        },
      ],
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
        intro:
          "A tool that chats with your WhatsApp bot as if it were a customer and then grades the conversation.",
        porQue:
          "Testing a chat bot by hand doesn't scale, and comparing exact text doesn't work: the right answer is never worded the same.",
        reto: {
          titulo: "a judge that made up its evidence",
          texto:
            "If the simulated customer left at the start, the transcript was empty and the model graded a conversation that never happened. Now the conversation has to actually open, and if the bot doesn't reply, the result is “not evaluable”.",
        },
        hoy: `It is open source and has ${cifraDe("botqa")} automated tests.`,
        aprendi: "A testing tool needs tests of its own.",
        detalles: [
          "Models run locally on Ollama; the messages do travel through WhatsApp.",
          "Each run leaves an HTML report with the criteria, the evidence and the conversation.",
        ],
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
        intro:
          "A demo for an invented bookshop that you enter through a 3D lobby.",
        porQue:
          "I wanted an eye-catching demo for a bookshop that doesn't exist.",
        reto: {
          titulo: "3D that stuttered",
          texto:
            "On my laptop the scene ran at 48 to 66 frames per second. I computed the lighting in advance, lightened the effects and let the resolution adapt. It now reaches 120.",
        },
        hoy: `The demo is online and has ${cifraDe("Tinta de Luna")} automated tests.`,
        aprendi: "Measure before and after on the real device.",
        detalles: [
          "HTML, CSS and JavaScript with no build step, with WebGL scenes in three.js.",
          "It works on phones and with reduced motion, so the 3D is optional.",
        ],
      },
      tags: ["JavaScript", "three.js", "WebGL", "node:test", "Playwright"],
      estado: "Demonstration project",
      enlace: "https://libreria-encantada.vercel.app",
      figuras: [
        {
          recurso: "tinta-biblioteca",
          alt: "3D library with bookshelves on both sides, floating candles and a line of text about books that wait.",
          pie: "The library, one of the takes on the bookshop.",
        },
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
        intro:
          "A sample online store and website prototypes for about twenty kinds of business.",
        porQue:
          "It is easier to decide on a page you can walk through than on a description.",
        reto: {
          titulo: "making “Back” stop looking like a failed payment",
          texto:
            "After paying, pressing “Back” made it look as if the payment had failed. The buyer now returns to their order confirmation.",
        },
        hoy: "The demos are public and everything in them is invented.",
        aprendi: "Walking through the whole purchase as a customer finds what testing each piece misses.",
        detalles: [
          "A store with a catalog, test-card checkout and a panel for products and orders.",
          "Prototypes with real photos, one for each kind of business.",
        ],
      },
      tags: ["Next.js", "Vendure", "HTML", "Vercel"],
      estado: "Demonstration project",
      figuras: [
        {
          recurso: "demo-junco",
          alt: "Website prototype for an invented physiotherapy clinic, with buttons to choose where it hurts.",
          pie: "Prototype for an invented business: visitors choose where it hurts.",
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
      porQue: "Why I built it",
      reto: "The challenge",
      hoy: "Where it stands today",
      aprendi: "What I learned",
      detalles: "Technical details",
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
