/**
 * Los colores planos del sitio: uno por pantalla, con su tinta. El contraste de cada par
 * se comprueba en `tests/unidad/temas.test.ts`.
 */

import type { Slug } from "./tipos";

export type Tema = { fondo: string; tinta: string };

const TINTA = "#0E1626";

export const paleta = {
  /*
   * La familia clara: misma luminosidad OKLCH (0.815 a 0.825), croma baja (0.062) y una
   * tinta común. El matiz avanza en el orden del selector: hielo (258), bruma (245),
   * lila (303), arcilla (18) y arena (75). Ningún fondo es verde.
   */
  hielo: { fondo: "#BEC6D1", tinta: TINTA },
  bruma: { fondo: "#A2C7E9", tinta: TINTA },
  lila: { fondo: "#CAB9E4", tinta: TINTA },
  arcilla: { fondo: "#E8B3B3", tinta: TINTA },
  arena: { fondo: "#DBBD96", tinta: TINTA },
  /* Un hielo más claro, para separar dos secciones claras vecinas. */
  escarcha: { fondo: "#C5D4E4", tinta: TINTA },
  /* La bajada oscura bajo la portada: proyectos, experiencia y habilidades. */
  azul: { fondo: "#314A7F", tinta: "#FFFFFF" },
  marino: { fondo: "#202F52", tinta: "#FFFFFF" },
  noche: { fondo: TINTA, tinta: "#E8ECF2" },
} as const satisfies Record<string, Tema>;

export const temas: Record<Slug, Tema> = {
  "ing-pista-ai": paleta.bruma,
  franky: paleta.lila,
  gestor: paleta.arcilla,
  kepubli: paleta.arena,
  // El resto recorre la misma familia de modo que dos casos seguidos cambien poco.
  "la-infanteria": paleta.arcilla,
  delta: paleta.lila,
  focused: paleta.bruma,
  facturacion: paleta.hielo,
  botqa: paleta.bruma,
  "tinta-de-luna": paleta.lila,
  "tienda-y-demos": paleta.hielo,
};

/** Las variables que leen los estilos de un bloque de color. */
export function variables({ fondo, tinta }: Tema) {
  return { "--fondo": fondo, "--tinta": tinta } as React.CSSProperties;
}
