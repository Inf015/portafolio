import type { MetadataRoute } from "next";
import { SITIO } from "@/data/comun";
import { contenido, IDIOMAS, rutas, type Idioma } from "@/data/contenido";

/**
 * Solo el portafolio. El CV queda fuera a propósito: lleva `noindex` porque repite el
 * contenido de la portada, y anunciarlo en el sitemap sería pedirle a un buscador que
 * indexe justo lo que la página le dice que no indexe.
 *
 * Cada entrada declara sus alternativas de idioma, para que las dos versiones se
 * entiendan como la misma página traducida y no como contenido duplicado. Los casos de
 * proyecto usan los mismos slugs en los dos idiomas, así que sus alternativas salen igual.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const entrada = (url: (idioma: Idioma) => string, idioma: Idioma, prioridad: number) => ({
    url: `${SITIO}${url(idioma)}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: prioridad,
    alternates: {
      languages: Object.fromEntries(IDIOMAS.map((otro) => [otro, `${SITIO}${url(otro)}`])),
    },
  });

  const portadas = IDIOMAS.map((idioma) => entrada(rutas.inicio, idioma, 1));
  const casos = IDIOMAS.flatMap((idioma) =>
    contenido[idioma].proyectos.map((p) =>
      entrada((otro) => rutas.proyecto(otro, p.slug), idioma, 0.8),
    ),
  );
  return [...portadas, ...casos];
}
