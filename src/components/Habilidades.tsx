import { contenido, type Idioma } from "@/data/contenido";
import { paleta, variables } from "@/data/temas";

export function Habilidades({ idioma }: { idioma: Idioma }) {
  const c = contenido[idioma];

  return (
    <section id="habilidades" className="seccion" style={variables(paleta.noche)}>
      <div className="contenedor">
        <h2 className="titulo-seccion">{c.secciones.habilidades.titulo}</h2>
        <dl className="habilidades">
          {c.habilidades.map((grupo) => (
            <div key={grupo.categoria}>
              <dt>{grupo.categoria}</dt>
              <dd>
                <ul>
                  {grupo.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
