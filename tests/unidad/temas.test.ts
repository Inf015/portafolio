import { describe, expect, it } from "vitest";
import { contenido } from "@/data/contenido";
import { paleta, temas } from "@/data/temas";

/** Luminancia relativa según WCAG 2.2. */
function luminancia(color: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = Number.parseInt(color.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contraste(a: string, b: string) {
  const [claro, oscuro] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (claro + 0.05) / (oscuro + 0.05);
}

describe("los colores de cada pantalla", () => {
  it.each(Object.entries({ ...paleta, ...temas }))("%s llega a 4.5:1", (_, tema) => {
    expect(contraste(tema.fondo, tema.tinta)).toBeGreaterThanOrEqual(4.5);
  });

  it("cada proyecto tiene su tema", () => {
    expect(Object.keys(temas).sort()).toEqual(contenido.es.proyectos.map((p) => p.slug).sort());
  });

  it("los destacados no repiten color y el resto usa dos", () => {
    const fondos = (destacado: boolean) =>
      contenido.es.proyectos
        .filter((p) => (p.nivel === "destacado") === destacado)
        .map((p) => temas[p.slug].fondo);
    expect(new Set(fondos(true)).size).toBe(4);
    expect(new Set(fondos(false)).size).toBe(2);
  });
});
