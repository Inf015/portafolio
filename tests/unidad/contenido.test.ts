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

  it("cada caso cuenta de dos a cuatro cosas hechas", () => {
    for (const p of c.proyectos) {
      expect(p.caso.hice.length, p.slug).toBeGreaterThanOrEqual(2);
      expect(p.caso.hice.length, p.slug).toBeLessThanOrEqual(4);
      expect(p.categorias.length, p.slug).toBeGreaterThan(0);
    }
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
    const prohibido =
      /\b\d{1,3}(\.\d{1,3}){3}\b/i;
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

  it("los casos no repiten bloques ni el estado", () => {
    const de = (slug: string) => c.proyectos.find((p) => p.slug === slug)!;
    expect(de("focused").caso.verifique).toBeUndefined();
    expect(de("facturacion").caso.resultado).toBeUndefined();
    for (const p of c.proyectos) {
      if (!p.estado || !p.caso.resultado) continue;
      expect(p.caso.resultado.toLowerCase(), p.slug).not.toContain(p.estado.toLowerCase());
    }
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
