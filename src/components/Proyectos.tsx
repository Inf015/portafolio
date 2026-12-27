import { imagenes, type ClaveImagen } from "@/data/comun";
import { contenido, datoDe, rutas, type Idioma, type Slug } from "@/data/contenido";
import { paleta, variables } from "@/data/temas";
import { Indice } from "./Indice";

/** Captura que el índice muestra en lugar de la primera de la ficha, cuando la ficha lo pide. */
const EN_INDICE: Partial<Record<Slug, ClaveImagen>> = {
  gestor: "gestor-indice",
  "la-infanteria": "infanteria-indice",
  delta: "delta-indice",
  facturacion: "facturacion-indice",
};

export function Proyectos({ idioma }: { idioma: Idioma }) {
  const c = contenido[idioma];
  return (
    <section id="proyectos" className="seccion" style={variables(paleta.azul)}>
      <div className="contenedor">
        <Indice
          titulo={c.secciones.proyectos.titulo}
          textos={c.ui.filtros}
          fichas={c.proyectos.map((p) => ({
            slug: p.slug,
            nombre: p.nombre,
            frase: p.frase,
            nivel: p.nivel,
            categorias: p.categorias,
            href: rutas.proyecto(idioma, p.slug),
            dato: datoDe(p),
            imagen: (p.figuras || EN_INDICE[p.slug]) && imagenes[EN_INDICE[p.slug] ?? p.figuras![0].recurso],
          }))}
        />
      </div>
    </section>
  );
}
