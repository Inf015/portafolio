import { describe, expect, it } from "vitest";
import { perfil, SITIO } from "@/data/comun";
import { IDIOMAS } from "@/data/idiomas";
import { jsonSeguro, persona } from "@/lib/persona";

describe.each(IDIOMAS)("JSON-LD de la persona en %s", (idioma) => {
  const datos = JSON.parse(jsonSeguro(persona(idioma)));

  it("describe a la persona con sus perfiles y su universidad", () => {
    expect(datos["@context"]).toBe("https://schema.org");
    expect(datos["@type"]).toBe("Person");
    expect(datos.name).toBe(perfil.nombre);
    expect(datos.url).toBe(`${SITIO}/${idioma}`);
    expect(datos.sameAs).toEqual([perfil.github, perfil.linkedin]);
    expect(datos.alumniOf.name).toContain("INTEC");
    expect(datos.knowsAbout.length).toBeGreaterThan(0);
  });

  it("no publica teléfono, correo ni más dirección que ciudad y país", () => {
    expect(JSON.stringify(datos)).not.toMatch(/telephone|email|streetAddress|postalCode/i);
    expect(Object.keys(datos.address).sort()).toEqual(["@type", "addressCountry", "addressLocality"]);
  });

  it("escapa lo que podría cerrar el <script>", () => {
    expect(jsonSeguro({ x: "</script>" })).not.toContain("<");
  });
});
