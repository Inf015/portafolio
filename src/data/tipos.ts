/**
 * La forma del contenido del sitio.
 *
 * `es.ts` y `en.ts` implementan este mismo tipo, así que el compilador obliga a que las
 * dos versiones estén completas: si se agrega un campo, falta en un idioma y el build
 * falla. Es la única defensa real contra que una traducción se quede a medias.
 */

import type { ClaveImagen } from "./comun";

export type Slug =
  | "ing-pista-ai"
  | "franky"
  | "gestor"
  | "kepubli"
  | "la-infanteria"
  | "delta"
  | "focused"
  | "facturacion"
  | "botqa"
  | "tinta-de-luna"
  | "tienda-y-demos";

export type Nivel = "destacado" | "secundario" | "lista";

export type Categoria =
  | "web"
  | "movil"
  | "escritorio"
  | "infraestructura"
  | "ia"
  | "qa";

export type Figura = {
  /** Clave del recurso en `comun.ts`: la imagen es la misma en los dos idiomas. */
  recurso: ClaveImagen;
  alt: string;
  pie: string;
};

export type Proyecto = {
  slug: Slug;
  nombre: string;
  /** La línea grande. Máximo 70 caracteres. */
  frase: string;
  /** Qué construyó, para el CV. Máximo 115 caracteres; solo los destacados. */
  lineaCv?: string;
  /** Máximo dos oraciones. */
  resumen: string;
  rol: string;
  nivel: Nivel;
  categorias: Categoria[];
  /** El caso, en el orden en que se lee. */
  caso: {
    /** Qué es, en una o dos oraciones. */
    intro: string;
    porQue: string;
    /** Un solo problema real. `titulo` nombra el problema, sin el rótulo. */
    reto?: { titulo: string; texto: string };
    /** Estado y, si la hay, la cifra de pruebas: el único sitio de la página que las dice. */
    hoy: string;
    /** Una oración. */
    aprendi?: string;
    /** De dos a cuatro; dos como mucho en los de nivel `lista`. */
    detalles: string[];
  };
  tags: string[];
  estado?: string;
  enlace?: string;
  figuras?: Figura[];
  /** Cifra de pruebas que respalda el caso. Los proyectos sin suite no la llevan. */
  cifra?: { valor: string; nota: string };
};

export type GrupoHabilidades = {
  categoria: string;
  items: string[];
};

export type Puesto = {
  puesto: string;
  empresa: string;
  periodo: string;
  actual: boolean;
  logros: string[];
  tags: string[];
};

export type Etapa = { paso: string; detalle: string };

export type CasoDePrueba = {
  id: string;
  titulo: string;
  modulo: string;
  prioridad: string;
  tipo: string;
  precondiciones: string[];
  pasos: string[];
  esperado: string;
  obtenido: string;
  estado: string;
  defecto: string;
};

export type ReporteDefecto = {
  id: string;
  titulo: string;
  severidad: string;
  prioridad: string;
  modulo: string;
  entorno: string;
  pasos: string[];
  esperado: string;
  obtenido: string;
  impacto: string;
  evidencia: string;
};

/** Las secciones de la portada. Sus títulos alimentan también el menú. */
export type ClaveSeccion =
  | "proyectos"
  | "experiencia"
  | "habilidades"
  | "comoTrabajo"
  | "formacion"
  | "contacto";

export type Seccion = {
  titulo: string;
  /** Solo algunas secciones llevan bajada bajo el título. */
  descripcion?: string;
};

export type Contenido = {
  /** Valor del atributo `lang` y de los metadatos. */
  lang: string;
  /** Nombre del idioma en su propia lengua, para el conmutador. */
  nombreIdioma: string;

  titulo: string;
  /** La frase de la portada. */
  titular: string;
  /** Para los metadatos. */
  descripcion: string;
  ubicacion: string;
  sobreMi: string[];
  /** La oración de la portada: a qué puestos está abierto. */
  disponibilidad: string;

  secciones: Record<ClaveSeccion, Seccion>;

  flujoTrabajo: Etapa[];
  casoDePrueba: CasoDePrueba;
  reporteDefecto: ReporteDefecto;
  habilidades: GrupoHabilidades[];
  experiencia: Puesto[];
  proyectos: Proyecto[];
  educacion: {
    titulo: string;
    institucion: string;
    /** La forma corta, para donde el nombre completo no cabe. */
    siglas: string;
    periodo: string;
    distincion?: string;
    proyectoFinal: { nombre: string; slug: Slug; detalle: string };
  };
  certificaciones: {
    nombre: string;
    emisor: string;
    /** Solo si está en curso; un certificado terminado no lo lleva. */
    estado?: string;
  }[];
  idiomas: { idioma: string; nivel: string }[];
  intereses: string[];

  /** Todo lo que el sitio dice por su cuenta, fuera del contenido. */
  ui: {
    retrato: string;
    saltarAlContenido: string;
    navegacionPrincipal: string;
    abrirMenu: string;
    cerrarMenu: string;
    cambiarIdioma: string;
    verCV: string;
    hablemos: string;

    selector: {
      etiqueta: string;
      anterior: string;
      siguiente: string;
      verTodos: string;
    };
    filtros: {
      etiqueta: string;
      todos: string;
      /** Rótulo del conteo que se anuncia al filtrar. */
      mostrando: string;
      categorias: Record<Categoria, string>;
    };
    /** La página de cada caso y los enlaces que llevan a ella. */
    caso: {
      verCaso: string;
      porQue: string;
      reto: string;
      hoy: string;
      aprendi: string;
      detalles: string;
      rol: string;
      tecnologias: string;
      verProyecto: string;
      volver: string;
      anterior: string;
      siguiente: string;
    };
    /** Los dos ejemplos plegados de «Cómo trabajo». */
    detalles: {
      casoDePrueba: string;
      reporteDefecto: string;
      modulo: string;
      prioridad: string;
      severidad: string;
      entorno: string;
      precondiciones: string;
      pasos: string;
      pasosParaReproducir: string;
      resultadoEsperado: string;
      resultadoObtenido: string;
      impacto: string;
      evidencia: string;
      derivoEn: string;
    };
    formacion: {
      educacion: string;
      certificaciones: string;
      idiomas: string;
      intereses: string;
      proyectoFinal: string;
    };
    contacto: {
      disponible: string;
      noDisponible: string;
      escribirme: string;
      email: string;
      telefono: string;
    };
    noEncontrado: {
      codigo: string;
      titulo: string;
      texto: string;
      volver: string;
    };
  };

  /** El CV: titular, resumen y rótulos, en el orden en que aparecen. */
  cv: {
    tituloPagina: string;
    descripcionPagina: string;
    titular: string;
    resumen: string;
    etiquetas: {
      resumen: string;
      experiencia: string;
      proyectos: string;
      habilidades: string;
      educacion: string;
      proyectoFinal: string;
      certificaciones: string;
      idiomas: string;
    };
    descargarPdf: string;
    volver: string;
    /** Nombre con el que el PDF aterriza en el disco de quien lo descarga. */
    archivoPdf: string;
  };
};
