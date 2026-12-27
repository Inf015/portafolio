/**
 * Los colores planos del sitio: uno por pantalla, con su tinta. El contraste de cada par
 * se comprueba en `tests/unidad/temas.test.ts`.
 */

import type { Slug } from "./tipos";

export type Tema = { fondo: string; tinta: string };

export const paleta = {
  hielo: { fondo: "#BEC6D1", tinta: "#0E1626" },
  verde: { fondo: "#35E08A", tinta: "#06140D" },
  oro: { fondo: "#FEB427", tinta: "#141B45" },
  coral: { fondo: "#FF7D5C", tinta: "#1F0A05" },
  lila: { fondo: "#CDB9FF", tinta: "#1C1045" },
  azul: { fondo: "#314A7F", tinta: "#FFFFFF" },
  noche: { fondo: "#0E1626", tinta: "#E8ECF2" },
} as const satisfies Record<string, Tema>;

export const temas: Record<Slug, Tema> = {
  "ing-pista-ai": paleta.verde,
  franky: paleta.oro,
  gestor: paleta.coral,
  kepubli: paleta.lila,
  // El resto se reparte entre dos colores, según cuál haga resaltar su captura.
  "la-infanteria": paleta.azul,
  delta: paleta.hielo,
  focused: paleta.azul,
  facturacion: paleta.hielo,
  botqa: paleta.azul,
  "tinta-de-luna": paleta.hielo,
  "tienda-y-demos": paleta.azul,
};

/** Las variables que leen los estilos de un bloque de color. */
export function variables({ fondo, tinta }: Tema) {
  return { "--fondo": fondo, "--tinta": tinta } as React.CSSProperties;
}
