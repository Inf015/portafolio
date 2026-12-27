/**
 * Punto de entrada del contenido. Los componentes importan de aquí, nunca de `es.ts`
 * o `en.ts` directamente: así ninguno queda atado a un idioma.
 */

import { en } from "./en";
import { es } from "./es";
import type { Idioma } from "./idiomas";
import type { Contenido, Proyecto, Slug } from "./tipos";

export {
  enlaceDeIdioma,
  esIdioma,
  IDIOMA_POR_DEFECTO,
  IDIOMAS,
  type Idioma,
} from "./idiomas";
export type {
  Categoria,
  Contenido,
  Figura,
  Nivel,
  Proyecto,
  Slug,
} from "./tipos";

export const contenido: Record<Idioma, Contenido> = { es, en };

/** Rutas del sitio para un idioma dado. Todas llevan prefijo, incluido el español. */
export const rutas = {
  inicio: (idioma: Idioma) => `/${idioma}`,
  cv: (idioma: Idioma) => `/${idioma}/cv`,
  pdf: (idioma: Idioma) => `/${idioma}/cv/pdf`,
  proyecto: (idioma: Idioma, slug: Slug) => `/${idioma}/proyectos/${slug}`,
};

/**
 * El proyecto de un slug con el anterior y el siguiente, dando la vuelta en los extremos.
 * Devuelve `undefined` si el slug no existe.
 */
export function proyectoConVecinos(idioma: Idioma, slug: string) {
  const { proyectos } = contenido[idioma];
  const i = proyectos.findIndex((p) => p.slug === slug);
  if (i === -1) return undefined;
  return {
    proyecto: proyectos[i],
    anterior: proyectos.at(i - 1)!,
    siguiente: proyectos[(i + 1) % proyectos.length],
  };
}

/** El estado y la cifra de pruebas de un proyecto, en una línea. Vacía si no tiene ninguno. */
export function datoDe({ estado, cifra }: Proyecto) {
  return [estado, cifra && `${cifra.valor} ${cifra.nota}`]
    .filter(Boolean)
    .map((parte) => `${parte}.`)
    .join(" ");
}
