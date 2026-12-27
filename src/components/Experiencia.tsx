import { contenido, type Idioma } from "@/data/contenido";
import { paleta, variables } from "@/data/temas";

export function Experiencia({ idioma }: { idioma: Idioma }) {
  const c = contenido[idioma];

  return (
    <section id="experiencia" className="seccion" style={variables(paleta.marino)}>
      <div className="contenedor dos-columnas">
        <div>
          <h2 className="titulo-seccion">{c.secciones.experiencia.titulo}</h2>
          {/* La primera parte de «sobre mí» ya está en la portada. */}
          <p className="destacada">{c.sobreMi[1]}</p>
        </div>
        <ol className="puestos">
          {c.experiencia.map((p) => (
            <li key={p.empresa}>
              <h3>{p.puesto}</h3>
              <p className="puesto-donde">
                {p.empresa}. {p.periodo}
              </p>
              <ul className="vinetas">
                {p.logros.map((logro) => (
                  <li key={logro}>{logro}</li>
                ))}
              </ul>
              <p className="puesto-tags">{p.tags.join(", ")}.</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
