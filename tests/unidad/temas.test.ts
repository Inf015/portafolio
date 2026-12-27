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

/** L, croma y matiz en OKLCH (matrices de Björn Ottosson). */
function oklch(color: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = Number.parseInt(color.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return {
    l: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    c: Math.hypot(a, bb),
    h: ((Math.atan2(bb, a) * 180) / Math.PI + 360) % 360,
  };
}

const deNivel = (destacado: boolean) =>
  contenido.es.proyectos
    .filter((p) => (p.nivel === "destacado") === destacado)
    .map((p) => temas[p.slug]);

/** Las cinco pantallas del selector, en su orden. */
const escenas = [paleta.hielo, ...deNivel(true)];

describe("los colores de cada pantalla", () => {
  it.each(Object.entries({ ...paleta, ...temas }))("%s llega a 4.5:1", (_, tema) => {
    expect(contraste(tema.fondo, tema.tinta)).toBeGreaterThanOrEqual(4.5);
  });

  it("cada proyecto tiene su tema", () => {
    expect(Object.keys(temas).sort()).toEqual(contenido.es.proyectos.map((p) => p.slug).sort());
  });

  it("los destacados no repiten color", () => {
    expect(new Set(deNivel(true).map((t) => t.fondo)).size).toBe(4);
  });

  it.each(Object.entries(paleta))("%s no es un verde", (_, { fondo }) => {
    const { c, h } = oklch(fondo);
    expect(h >= 100 && h <= 190 && c > 0.02).toBe(false);
  });

  it("las cinco pantallas comparten luminosidad y tinta", () => {
    const luces = escenas.map((t) => oklch(t.fondo).l);
    expect(Math.max(...luces) - Math.min(...luces)).toBeLessThanOrEqual(0.05);
    expect(new Set(escenas.map((t) => t.tinta)).size).toBe(1);
  });

  it("el resto usa la misma familia clara", () => {
    for (const tema of deNivel(false)) {
      expect(oklch(tema.fondo).l).toBeGreaterThanOrEqual(0.78);
      expect(tema.tinta).toBe(paleta.hielo.tinta);
    }
  });

  it("dos casos seguidos nunca repiten color", () => {
    const fondos = contenido.es.proyectos.map((p) => temas[p.slug].fondo);
    fondos.forEach((fondo, i) => expect(fondo).not.toBe(fondos[(i + 1) % fondos.length]));
  });
});
