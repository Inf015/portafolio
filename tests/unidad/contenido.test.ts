import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ejecucion, imagenes } from "@/data/comun";
import {
  contenido,
  datoDe,
  enlaceDeIdioma,
  IDIOMAS,
  proyectoConVecinos,
  rutas,
  type Idioma,
} from "@/data/contenido";

/**
 * El contenido está duplicado en dos idiomas a propósito, y el tipo `Contenido` obliga a
 * que ningún campo falte. Lo que el tipo **no** puede detectar es lo que rompe en la
 * práctica: un campo presente pero vacío, una lista con distinta cantidad de elementos en
 * cada idioma, o un texto que se quedó sin traducir. Eso es lo que se prueba acá.
 */

/** Recorre el objeto y devuelve la ruta de cada cadena, para poder señalar la culpable. */
function cadenas(valor: unknown, ruta = ""): [string, string][] {
  if (typeof valor === "string") return [[ruta, valor]];
  if (Array.isArray(valor)) {
    return valor.flatMap((v, i) => cadenas(v, `${ruta}[${i}]`));
  }
  if (valor && typeof valor === "object") {
    return Object.entries(valor).flatMap(([k, v]) =>
      cadenas(v, ruta ? `${ruta}.${k}` : k),
    );
  }
  return [];
}

const palabras = (texto: string) => texto.split(/\s+/).filter((t) => /[\p{L}\p{N}]/u.test(t)).length;
const oraciones = (texto: string) => texto.split(/(?<=[.!?])\s+/).length;

const ORDEN = {
  destacado: ["ing-pista-ai", "franky", "gestor", "kepubli"],
  secundario: ["la-infanteria", "delta", "focused", "facturacion"],
  lista: ["botqa", "tinta-de-luna", "tienda-y-demos"],
};

describe.each(IDIOMAS)("contenido en %s", (idioma: Idioma) => {
  const c = contenido[idioma];
  const textos = cadenas(c);

  it("no tiene ningún texto vacío ni en blanco", () => {
    const vacias = textos
      .filter(([, texto]) => texto.trim() === "")
      .map(([ruta]) => ruta);
    expect(vacias).toEqual([]);
  });

  it("no tiene marcadores de plantilla sin sustituir", () => {
    const sospechosas = textos
      .filter(([, texto]) => /\{\w+\}/.test(texto))
      .map(([ruta]) => ruta);
    expect(sospechosas).toEqual([]);
  });

  it("ordena los proyectos por importancia, con su nivel", () => {
    const esperado = Object.entries(ORDEN).flatMap(([nivel, slugs]) =>
      slugs.map((slug) => `${nivel}:${slug}`),
    );
    expect(c.proyectos.map((p) => `${p.nivel}:${p.slug}`)).toEqual(esperado);
  });

  it("no repite slugs ni nombres", () => {
    for (const clave of ["slug", "nombre"] as const) {
      const valores = c.proyectos.map((p) => p[clave]);
      expect(valores).toEqual([...new Set(valores)]);
    }
  });

  it("la frase de cada proyecto cabe en 70 caracteres", () => {
    for (const p of c.proyectos) {
      expect(p.frase.length, p.slug).toBeLessThanOrEqual(70);
    }
  });

  it("el resumen de cada proyecto tiene como mucho dos oraciones", () => {
    for (const p of c.proyectos) {
      const oraciones = p.resumen.split(/(?<=[.!?])\s+/);
      expect(oraciones.length, p.slug).toBeLessThanOrEqual(2);
    }
  });

  it("el resumen sirve de meta descripción: máximo 160 caracteres", () => {
    for (const p of c.proyectos) {
      expect(p.resumen.length, p.slug).toBeLessThanOrEqual(160);
    }
  });

  it("cada caso tiene entrada, porqué, estado de hoy y detalles", () => {
    for (const p of c.proyectos) {
      expect(p.caso.intro, p.slug).toBeTruthy();
      expect(p.caso.porQue, p.slug).toBeTruthy();
      expect(p.caso.hoy, p.slug).toBeTruthy();
      expect(p.caso.detalles.length, p.slug).toBeGreaterThanOrEqual(2);
      expect(p.caso.detalles.length, p.slug).toBeLessThanOrEqual(p.nivel === "lista" ? 2 : 4);
      expect(p.categorias.length, p.slug).toBeGreaterThan(0);
    }
  });

  it("solo Focused se queda sin reto ni aprendizaje", () => {
    for (const p of c.proyectos) {
      const falta = p.slug === "focused";
      expect(p.caso.reto === undefined, p.slug).toBe(falta);
      expect(p.caso.aprendi === undefined, p.slug).toBe(falta);
    }
  });

  it("cada parte del caso respeta su límite", () => {
    for (const p of c.proyectos) {
      const { intro, porQue, reto, hoy, aprendi, detalles } = p.caso;
      expect(oraciones(intro), p.slug).toBeLessThanOrEqual(2);
      expect(palabras(porQue), p.slug).toBeLessThanOrEqual(35);
      expect(palabras(reto?.texto ?? ""), p.slug).toBeLessThanOrEqual(70);
      expect(palabras(hoy), p.slug).toBeLessThanOrEqual(25);
      if (aprendi) expect(oraciones(aprendi), p.slug).toBe(1);
      for (const d of detalles) expect(palabras(d), `${p.slug}: ${d}`).toBeLessThanOrEqual(20);
    }
  });

  it("la cifra de pruebas va en «cómo está hoy» y en ninguna otra parte del caso", () => {
    for (const p of c.proyectos) {
      if (!p.cifra) continue;
      const figura = `${p.cifra.valor} ${p.cifra.nota}`;
      const { hoy, ...resto } = p.caso;
      expect(hoy, p.slug).toContain(figura);
      expect(JSON.stringify(resto), p.slug).not.toContain(figura);
    }
  });

  it("ninguna cifra de pruebas está escrita a mano", () => {
    const fuente = readFileSync(new URL(`../../src/data/${idioma}.ts`, import.meta.url), "utf8");
    expect(fuente).not.toMatch(/\d[\d,]*\s+(?:automated |unit |vitest )?(?:unit )?(?:pruebas|tests)/i);
  });

  it("el caso de Gestor no nombra la mensajería que usa", () => {
    const gestor = c.proyectos.find((p) => p.slug === "gestor")!;
    expect(JSON.stringify(gestor)).not.toMatch(/whatsapp/i);
  });

  it("no repite ningún idioma", () => {
    const nombres = c.idiomas.map((i) => i.idioma);
    expect(nombres).toEqual([...new Set(nombres)]);
  });

  it("los destacados dicen en el CV qué se construyó, en 115 caracteres", () => {
    for (const p of c.proyectos.filter((x) => x.nivel === "destacado")) {
      expect(p.lineaCv, p.slug).toBeDefined();
      expect(p.lineaCv!.length, p.slug).toBeLessThanOrEqual(115);
    }
  });

  it("Focused es proyecto final de carrera, no experiencia", () => {
    expect(JSON.stringify(c.experiencia)).not.toMatch(/focused/i);
    expect(c.educacion.proyectoFinal.slug).toBe("focused");
  });

  it("no menciona los proyectos retirados", () => {
    const todo = JSON.stringify([c, ejecucion]);
    expect(todo).not.toMatch(/colorado|gastos de la casa|household expenses/i);
  });

  it("no publica nada de la infraestructura privada", () => {
    // Los nombres propios a evitar viven en un archivo local: escribirlos aquí los publicaría.
    const lista = "odd/privado.txt";
    const privadas = existsSync(lista)
      ? readFileSync(lista, "utf8").split("\n").filter(Boolean)
      : [];
    const direccionIp = String.raw`\b\d{1,3}(\.\d{1,3}){3}\b`;
    const prohibido = new RegExp([direccionIp, ...privadas].join("|"), "i");
    const fugas = textos
      .filter(([, texto]) => prohibido.test(texto))
      .map(([ruta]) => ruta);
    expect(fugas).toEqual([]);
  });

  it("cada figura apunta a una imagen que existe", () => {
    const claves = Object.keys(imagenes);
    for (const figura of c.proyectos.flatMap((p) => p.figuras ?? [])) {
      expect(claves).toContain(figura.recurso);
    }
  });

  it("entre los proyectos de peso medio, solo Focused va sin captura", () => {
    const sin = c.proyectos.filter((p) => p.nivel === "secundario" && !p.figuras?.length);
    expect(sin.map((p) => p.slug)).toEqual(["focused"]);
  });

  it("los datos de ejemplo se dicen en Facturación y en el mapa de Delta", () => {
    const aviso = idioma === "es" ? /con datos de ejemplo/ : /with sample data/;
    const figuras = c.proyectos.flatMap((p) => p.figuras ?? []);
    const deEjemplo = figuras.filter((f) => f.recurso.startsWith("facturacion-") || f.recurso === "delta-mapa");
    expect(deEjemplo).toHaveLength(4);
    for (const f of deEjemplo) expect(f.pie, f.recurso).toMatch(aviso);
  });

  it("todos los enlaces de proyecto son https y sin barra final", () => {
    for (const p of c.proyectos) {
      if (!p.enlace) continue;
      expect(p.enlace, p.slug).toMatch(/^https:\/\//);
      expect(p.enlace.endsWith("/"), p.slug).toBe(false);
    }
  });

  it("el CV cabe en el nombre de archivo que se descarga", () => {
    expect(c.cv.archivoPdf).toMatch(/^[A-Za-z0-9_.-]+\.pdf$/);
  });

  it("la línea de estado suma la cifra de pruebas, sacada de `cifra`", () => {
    const franky = c.proyectos.find((p) => p.slug === "franky")!;
    expect(datoDe(franky)).toBe(`${franky.estado}. ${franky.cifra!.valor} ${franky.cifra!.nota}.`);
    const gestor = c.proyectos.find((p) => p.slug === "gestor")!;
    expect(datoDe(gestor)).toBe(`${gestor.estado}.`);
    const infanteria = c.proyectos.find((p) => p.slug === "la-infanteria")!;
    expect(datoDe(infanteria)).toBe(`${infanteria.cifra!.valor} ${infanteria.cifra!.nota}.`);
  });

  it("no lista VPN entre las habilidades", () => {
    expect(c.habilidades.flatMap((g) => g.items)).not.toContain("VPN");
  });

  it("dice qué negocio es el de Gestor", () => {
    const gestor = c.proyectos.find((p) => p.slug === "gestor")!;
    const negocio = idioma === "es" ? /negocio de páginas web/ : /website business/;
    expect(gestor.frase).toMatch(negocio);
    expect(gestor.lineaCv).toMatch(negocio);
  });

  it("dice en la portada que está abierto a cualquier puesto, una sola vez", () => {
    const abierto = idioma === "es" ? /cualquier puesto/i : /any software engineering/i;
    expect(c.disponibilidad).toMatch(abierto);
    expect(c.sobreMi.join(" ")).not.toMatch(abierto);
  });

  it("el enlace de idioma conserva la página y el hash", () => {
    const otro = idioma === "es" ? "en" : "es";
    expect(enlaceDeIdioma(`/${idioma}`, idioma, otro, "#franky")).toBe(`/${otro}#franky`);
    expect(enlaceDeIdioma(`/${idioma}/proyectos/gestor`, idioma, otro, "")).toBe(
      `/${otro}/proyectos/gestor`,
    );
  });

  it("los certificados no llevan año", () => {
    for (const cert of c.certificaciones) expect(cert).not.toHaveProperty("anio");
  });

  it("los certificados van en orden", () => {
    const sinAnio = c.certificaciones.filter((x) => !x.nombre.startsWith("ISTQB"));
    expect(sinAnio.map((x) => x.nombre)).toEqual([
      "Git y GitHub",
      "Python",
      "C#",
      "HTML5",
      "Internet Security",
    ].map((n) => (idioma === "en" && n === "Git y GitHub" ? "Git and GitHub" : n)));
    expect(c.certificaciones[0].nombre).toBe("ISTQB Foundation Level");
  });

  it("arma la ruta de cada caso y conoce a sus vecinos", () => {
    expect(rutas.proyecto(idioma, "franky")).toBe(`/${idioma}/proyectos/franky`);
    const primero = proyectoConVecinos(idioma, "ing-pista-ai");
    expect(primero?.anterior.slug).toBe("tienda-y-demos");
    expect(primero?.siguiente.slug).toBe("franky");
    const ultimo = proyectoConVecinos(idioma, "tienda-y-demos");
    expect(ultimo?.siguiente.slug).toBe("ing-pista-ai");
    expect(proyectoConVecinos(idioma, "no-existe")).toBeUndefined();
  });
});

describe("los dos idiomas van a la par", () => {
  const { es, en } = contenido;

  /** La forma: cada ruta del objeto, incluidos los índices de las listas. */
  const forma = (valor: unknown) => cadenas(valor).map(([ruta]) => ruta);

  it("tienen los mismos campos y la misma cantidad de entradas", () => {
    expect(forma(en)).toEqual(forma(es));
  });

  it("cada caso tiene las mismas partes en los dos idiomas", () => {
    const partes = (c: typeof es) =>
      c.proyectos.map((p) => [p.slug, Object.keys(p.caso).sort(), p.caso.detalles?.length]);
    expect(partes(en)).toEqual(partes(es));
  });

  it("comparten slugs, niveles, categorías, enlaces, cifras e imágenes", () => {
    const datos = (c: typeof es) =>
      c.proyectos.map((p) => ({
        slug: p.slug,
        nivel: p.nivel,
        categorias: p.categorias,
        enlace: p.enlace,
        cifra: p.cifra?.valor,
        figuras: p.figuras?.map((f) => f.recurso),
      }));
    expect(datos(en)).toEqual(datos(es));
    expect(en.experiencia.map((p) => p.empresa)).toEqual(
      es.experiencia.map((p) => p.empresa),
    );
  });
});

describe("la versión en inglés está realmente traducida", () => {
  const en = contenido.en;

  /*
   * Detecta el olvido típico: copiar un bloque de `es.ts` y no traducirlo. Se buscan
   * palabras funcionales del español, que no aparecen en inglés por casualidad. Los
   * nombres propios que sí son españoles se excluyen por ruta.
   */
  /*
   * Los nombres propios españoles son legítimos dentro de una frase en inglés y hay que
   * quitarlos antes de buscar, o «La Infantería» delata a «la» como artículo. Se filtran
   * por nombre y no por ruta: así siguen cubiertas las frases que los contienen.
   */
  const NOMBRES_PROPIOS = [
    "La Infantería Motorsport",
    "La Infantería",
    "Carga Fácil GHH",
    "Carga Fácil",
    "Instituto Tecnológico de Santo Domingo",
    "Santo Domingo",
    "Pizzería La Piedra",
    "Tinta de Luna",
  ];

  // Los slugs son los mismos en los dos idiomas, aunque vengan del español.
  const RUTAS_EXENTAS = [/^lang$/, /^nombreIdioma$/, /\.slug$/];

  it("no quedan frases en español", () => {
    const palabras =
      /\b(el|la|los|las|un|una|de|del|para|con|que|por|como|desde|sobre|cuando|pero|más|está|son|hay|cada|todo|todos|sitio|archivo|pruebas|correo)\b/i;

    const sinTraducir = cadenas(en)
      .filter(([ruta]) => !RUTAS_EXENTAS.some((r) => r.test(ruta)))
      .filter(([, texto]) => {
        const limpio = NOMBRES_PROPIOS.reduce(
          (acc, nombre) => acc.split(nombre).join(""),
          texto,
        );
        return palabras.test(limpio);
      })
      .map(([ruta, texto]) => `${ruta}: ${texto.slice(0, 60)}`);

    expect(sinTraducir).toEqual([]);
  });
});


/** Ancho y alto reales de un PNG o un JPEG, leídos de su cabecera. */
function medidas(archivo: Buffer) {
  if (archivo.readUInt32BE(0) === 0x89504e47) {
    return { ancho: archivo.readUInt32BE(16), alto: archivo.readUInt32BE(20) };
  }
  for (let i = 2; i < archivo.length; i += 2 + archivo.readUInt16BE(i + 2)) {
    const marca = archivo[i + 1];
    // Los marcadores SOF llevan el tamaño; C4, C8 y CC son tablas y extensiones.
    if (marca >= 0xc0 && marca <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marca)) {
      return { ancho: archivo.readUInt16BE(i + 7), alto: archivo.readUInt16BE(i + 5) };
    }
  }
  throw new Error("imagen sin tamaño");
}

describe("los archivos de imagen", () => {
  const publico = (src: string) => readFileSync(new URL(`../../public${src}`, import.meta.url));

  it.each(Object.entries(imagenes))("%s existe y mide lo que declara", (_, img) => {
    expect(medidas(publico(img.src))).toEqual({ ancho: img.ancho, alto: img.alto });
  });

  it("los recortes de teléfono existen y miden lo que declaran", () => {
    const fuente = readFileSync(new URL("../../src/components/CapturaSegunPantalla.tsx", import.meta.url), "utf8");
    const recortes = [...fuente.matchAll(/src: "(\/capturas\/[^"]+)", ancho: (\d+), alto: (\d+)/g)];
    expect(recortes.length).toBeGreaterThan(0);
    for (const [, src, ancho, alto] of recortes) {
      expect(medidas(publico(src)), src).toEqual({ ancho: Number(ancho), alto: Number(alto) });
    }
  });
});

describe("las cifras de pruebas", () => {
  /** Qué suites respaldan la cifra de cada proyecto. */
  const SUITES: Record<string, string[]> = {
    franky: ["Franky", "Panel"],
    kepubli: ["Kepubli"],
    "la-infanteria": ["La Infantería"],
    delta: ["Delta"],
    facturacion: ["Facturación"],
    botqa: ["botqa"],
    "tinta-de-luna": ["Tinta de Luna"],
  };

  it.each(IDIOMAS)("cada cifra sale de la ejecución (%s)", (idioma: Idioma) => {
    for (const p of contenido[idioma].proyectos) {
      const nombres = SUITES[p.slug];
      const suma = ejecucion.suites
        .filter((s) => nombres?.includes(s.nombre))
        .reduce((acc, s) => acc + s.pruebas, 0);
      expect(p.cifra?.valor, p.slug).toBe(
        nombres ? new Intl.NumberFormat("en-US").format(suma) : undefined,
      );
    }
  });

  it("no hay suites repetidas ni con conteo no positivo", () => {
    const nombres = ejecucion.suites.map((s) => s.nombre);
    expect(new Set(nombres).size).toBe(nombres.length);
    for (const suite of ejecucion.suites) {
      expect(suite.pruebas, suite.nombre).toBeGreaterThan(0);
    }
  });
});
