/** Los datos estructurados (schema.org) de la portada. Sin teléfono, correo ni dirección exacta. */

import { perfil, SITIO } from "@/data/comun";
import { contenido, rutas, type Idioma } from "@/data/contenido";

export function persona(idioma: Idioma) {
  const c = contenido[idioma];
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: perfil.nombre,
    jobTitle: c.titulo,
    url: `${SITIO}${rutas.inicio(idioma)}`,
    sameAs: [perfil.github, perfil.linkedin],
    alumniOf: { "@type": "CollegeOrUniversity", name: c.educacion.institucion },
    address: { "@type": "PostalAddress", addressLocality: "Santo Domingo", addressCountry: "DO" },
    knowsAbout: c.habilidades.flatMap((grupo) => grupo.items),
  };
}

/** JSON para incrustar en un <script>: sin `<`, nada puede cerrarlo antes de tiempo. */
export const jsonSeguro = (datos: unknown) => JSON.stringify(datos).replace(/</g, "\\u003c");
