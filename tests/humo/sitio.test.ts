import { beforeAll, describe, expect, it } from "vitest";
import { contenido } from "@/data/contenido";
import { perfil, SITIO } from "@/data/comun";
import { IDIOMAS } from "@/data/idiomas";

/**
 * Pruebas de humo contra un sitio levantado. No sustituyen a las unitarias: comprueban lo
 * que solo existe cuando todo está montado —el proxy, las redirecciones, las cabeceras y
 * el PDF—, que es justo donde han aparecido los fallos de este proyecto.
 *
 *   npm run build && npm start           # o `npm run dev`
 *   npm run test:humo
 *
 * Contra producción:  BASE=https://www.oliver-infante.dev npm run test:humo
 */

const BASE = process.env.BASE ?? "http://localhost:3000";

/** Sin seguir redirecciones: el código y el destino son parte de lo que se prueba. */
const pedir = (ruta: string, cabeceras: HeadersInit = {}) =>
  fetch(`${BASE}${ruta}`, { redirect: "manual", headers: cabeceras });

const destino = (respuesta: Response) =>
  (respuesta.headers.get("location") ?? "").replace(BASE, "");

/** Los textos llegan escapados en el HTML: `&` se vuelve `&amp;`, y así con el resto. */
const escapar = (texto: string) =>
  texto.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#x27;" })[c]!);

const escaparRegex = (texto: string) => texto.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** El `href` del enlace canónico de una página. */
const canonico = (html: string) =>
  html.match(/<link[^>]*rel="canonical"[^>]*>/)?.[0].match(/href="([^"]+)"/)?.[1] ?? "";

/** El `content` de una etiqueta `meta` por su `property`. */
const meta = (html: string, propiedad: string) =>
  html.match(new RegExp(`<meta property="${propiedad}" content="([^"]*)"`))?.[1] ?? "";

/** La URL de los metadatos apunta al dominio canónico; aquí se pide al sitio levantado. */
const rutaDe = (url: string) => {
  const u = new URL(url.replace(/&amp;/g, "&"), BASE);
  return u.pathname + u.search;
};

const proyectosDe = (idioma: (typeof IDIOMAS)[number]) => contenido[idioma].proyectos;

beforeAll(async () => {
  try {
    await fetch(BASE, { redirect: "manual" });
  } catch {
    throw new Error(
      `No hay nada escuchando en ${BASE}. Levanta el sitio antes de correr estas pruebas.`,
    );
  }
});

describe("la raíz reparte según el navegador", () => {
  it.each([
    ["en-US,en;q=0.9", "/en"],
    ["es-DO,es;q=0.9", "/es"],
    // Idioma que no ofrecemos: cae en el de por defecto en vez de dar 404.
    ["fr-FR,fr;q=0.9", "/es"],
    // El primero pesa menos que el segundo; gana el segundo.
    ["de;q=0.7,en;q=0.9", "/en"],
  ])("con Accept-Language %s va a %s", async (idioma, esperado) => {
    const r = await pedir("/", { "Accept-Language": idioma });
    expect(r.status).toBe(307);
    expect(destino(r)).toBe(esperado);
  });

  it("sin cabecera alguna, sirve el idioma por defecto", async () => {
    const r = await pedir("/");
    expect(destino(r)).toBe("/es");
  });
});

describe("las rutas de la versión anterior siguen funcionando", () => {
  // Estuvieron públicas antes de que el sitio fuera bilingüe y pueden estar compartidas.
  it.each([
    ["/cv", "/es/cv"],
    ["/cv/en", "/en/cv"],
    ["/cv/pdf", "/es/cv/pdf"],
    ["/cv/en/pdf", "/en/cv/pdf"],
  ])("%s redirige a %s", async (vieja, nueva) => {
    const r = await pedir(vieja);
    expect(r.status).toBeGreaterThanOrEqual(300);
    expect(destino(r)).toBe(nueva);
  });
});

describe.each(IDIOMAS)("el sitio en %s", (idioma) => {
  it("la portada responde y declara su idioma", async () => {
    const r = await pedir(`/${idioma}`);
    expect(r.status).toBe(200);
    expect(await r.text()).toContain(`<html lang="${idioma}"`);
  });

  it("el CV responde", async () => {
    expect((await pedir(`/${idioma}/cv`)).status).toBe(200);
  });

  it("el CV pide no ser indexado", async () => {
    // Repite el contenido de la portada: indexarlo la haría competir consigo misma.
    const html = await (await pedir(`/${idioma}/cv`)).text();
    expect(html).toMatch(/name="robots"[^>]*content="[^"]*noindex/);
  });

  it("declara la otra versión con hreflang", async () => {
    const html = await (await pedir(`/${idioma}`)).text();
    for (const otro of IDIOMAS) {
      expect(html.toLowerCase()).toContain(`hreflang="${otro}"`);
    }
  });

  it("ofrece imagen al compartir el enlace", async () => {
    const html = await (await pedir(`/${idioma}`)).text();
    expect(html).toMatch(/property="og:image"/);

    const imagen = await pedir(rutaDe(meta(html, "og:image")));
    expect(imagen.status).toBe(200);
    expect(imagen.headers.get("content-type")).toContain("image/png");
  });

  it("describe la imagen en su idioma", async () => {
    const html = await (await pedir(`/${idioma}`)).text();
    expect(meta(html, "og:image:alt")).toBe(escapar(`${perfil.nombre}, ${contenido[idioma].titulo}`));
  });

  it("cada proyecto tiene su propia imagen, con su nombre en el texto alternativo", async () => {
    const vistas = new Set<string>();
    for (const p of proyectosDe(idioma)) {
      const html = await (await pedir(`/${idioma}/proyectos/${p.slug}`)).text();
      expect(meta(html, "og:image"), p.slug).toContain(`/proyectos/${p.slug}/opengraph-image`);
      expect(meta(html, "og:image:alt"), p.slug).toBe(escapar(`${p.nombre}: ${p.frase}`));
      vistas.add(meta(html, "og:image"));
    }
    expect(vistas.size).toBe(proyectosDe(idioma).length);
    const imagen = await pedir(rutaDe([...vistas][0]));
    expect(imagen.status).toBe(200);
    expect(imagen.headers.get("content-type")).toContain("image/png");
  }, 60_000);

  it("la portada lleva JSON-LD de la persona, sin teléfono", async () => {
    const html = await (await pedir(`/${idioma}`)).text();
    const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? "";
    expect(json).not.toBe("");
    expect(JSON.parse(json)["@type"]).toBe("Person");
    expect(json).not.toMatch(/telephone/i);
  });

  it("el índice nombra cada proyecto una sola vez en su enlace", async () => {
    const html = await (await pedir(`/${idioma}`)).text();
    const fichas = [...html.matchAll(/<li class="ficha [^"]*" data-slug="([^"]+)"[^>]*>([\s\S]*?)<\/li>/g)];
    expect(fichas).toHaveLength(proyectosDe(idioma).length);
    for (const [, slug, dentro] of fichas) {
      const nombre = proyectosDe(idioma).find((p) => p.slug === slug)!.nombre;
      const texto = dentro.replace(/<[^>]+>/g, "|");
      expect(texto.split("|").filter((t) => t === escapar(nombre)), slug).toHaveLength(1);
    }
  });
});

describe("el PDF del CV", () => {
  // Arranca un Chromium: es la ruta más lenta y la que más veces se ha roto.
  it.each(IDIOMAS)("se genera en %s", async (idioma) => {
    const r = await pedir(`/${idioma}/cv/pdf`);
    expect(r.status).toBe(200);
    expect(r.headers.get("content-type")).toContain("application/pdf");
    expect(r.headers.get("content-disposition")).toContain(".pdf");

    const bytes = new Uint8Array(await r.arrayBuffer());
    // Un PDF real empieza por %PDF; un 200 con cuerpo vacío o HTML no vale.
    expect(new TextDecoder().decode(bytes.slice(0, 4))).toBe("%PDF");
    expect(bytes.byteLength).toBeGreaterThan(10_000);
  }, 120_000);
});

describe("lo que buscan los rastreadores", () => {
  it("robots.txt existe y apunta al sitemap", async () => {
    const r = await pedir("/robots.txt");
    expect(r.status).toBe(200);
    expect(await r.text()).toContain("Sitemap:");
  });

  it("el sitemap lista las dos portadas y ninguna página del CV", async () => {
    const xml = await (await pedir("/sitemap.xml")).text();
    for (const idioma of IDIOMAS) expect(xml).toContain(`/${idioma}</loc>`);
    expect(xml).not.toContain("/cv");
  });
});

describe.each(IDIOMAS)("los casos de proyecto en %s", (idioma) => {
  it.each(proyectosDe(idioma).map((p) => [p.slug, p.nombre] as const))(
    "%s responde 200 con su nombre en el título y su canónico",
    async (slug, nombre) => {
      const r = await pedir(`/${idioma}/proyectos/${slug}`);
      expect(r.status).toBe(200);
      const html = await r.text();
      expect(html).toMatch(new RegExp(`<h1[^>]*>${escaparRegex(escapar(nombre))}</h1>`));
      expect(canonico(html)).toMatch(new RegExp(`${escaparRegex(SITIO)}/${idioma}/proyectos/${slug}$`));
    },
  );

  it("cada caso cuenta sus partes en orden y la cifra una sola vez", async () => {
    const t = contenido[idioma].ui.caso;
    for (const p of proyectosDe(idioma)) {
      const html = await (await pedir(`/${idioma}/proyectos/${p.slug}`)).text();
      const articulo = html.match(/<article[\s\S]*?<\/article>/)![0].replace(/<!-- -->/g, "");
      const titulos = [...articulo.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)].map((m) => m[1]);
      expect(titulos, p.slug).toEqual(
        [t.porQue, p.caso.reto && `${t.reto}: ${p.caso.reto.titulo}`, t.hoy, p.caso.aprendi && t.aprendi, t.detalles]
          .filter((x): x is string => Boolean(x))
          .map(escapar),
      );
      if (p.cifra) expect(articulo.split(`${p.cifra.valor} ${p.cifra.nota}`), p.slug).toHaveLength(2);
    }
  }, 60_000);

  it("un slug que no existe responde 404", async () => {
    const r = await pedir(`/${idioma}/proyectos/no-existe`);
    expect(r.status).toBe(404);
    expect(await r.text()).toContain("Error 404");
  });
});

describe.each(IDIOMAS)("la portada en %s tras el rediseño", (idioma) => {
  it("enlaza los cuatro proyectos destacados", async () => {
    const html = await (await pedir(`/${idioma}`)).text();
    const destacados = proyectosDe(idioma).filter((p) => p.nivel === "destacado");
    expect(destacados).toHaveLength(4);
    for (const p of destacados) {
      expect(html).toContain(`href="/${idioma}/proyectos/${p.slug}"`);
    }
  });

  it("no menciona proyectos ni títulos retirados", async () => {
    const html = (await (await pedir(`/${idioma}`)).text()).toLowerCase();
    for (const retirado of ["colorado launcher", "gastos de la casa", "ingeniero qa"]) {
      expect(html).not.toContain(retirado);
    }
  });
});

describe("el sitemap incluye los casos de proyecto", () => {
  it("lista la URL de cada proyecto en los dos idiomas", async () => {
    const xml = await (await pedir("/sitemap.xml")).text();
    for (const idioma of IDIOMAS) {
      for (const p of proyectosDe(idioma)) {
        expect(xml).toContain(`/${idioma}/proyectos/${p.slug}</loc>`);
      }
    }
  });
});

describe("una ruta inexistente", () => {
  it("responde 404 con la página del documento, no con la genérica", async () => {
    const r = await pedir("/es/no-existe");
    expect(r.status).toBe(404);
    const html = await r.text();
    expect(html).toContain("Error 404");
    expect(html).not.toContain("<title>404: This page could not be found.</title>");
  });
});

describe("cabeceras de seguridad", () => {
  it("la CSP declara script-src: sin él, default-src bloquea los scripts en línea", async () => {
    const csp = (await pedir("/es")).headers.get("content-security-policy") ?? "";
    // Sin `script-src` explícito el sitio no hidrata (menú móvil, animaciones).
    expect(csp).toMatch(/script-src [^;]*'unsafe-inline'/);
  });

  it("el sitio manda una CSP que cierra las vías que no dependen de scripts", async () => {
    const csp = (await pedir("/es")).headers.get("content-security-policy") ?? "";
    for (const directiva of [
      "frame-ancestors 'none'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "connect-src 'self'",
    ]) {
      expect(csp).toContain(directiva);
    }
  });

  it.each([
    ["x-frame-options", "DENY"],
    ["x-content-type-options", "nosniff"],
    ["referrer-policy", "strict-origin-when-cross-origin"],
  ])("manda %s", async (cabecera, valor) => {
    expect((await pedir("/es")).headers.get(cabecera)).toBe(valor);
  });

  it("niega permisos de dispositivo que el sitio no usa", async () => {
    const p = (await pedir("/es")).headers.get("permissions-policy") ?? "";
    for (const permiso of ["camera=()", "microphone=()", "geolocation=()"]) {
      expect(p).toContain(permiso);
    }
  });
});
