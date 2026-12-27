import Link from "next/link";
import { contenido, rutas, type Idioma } from "@/data/contenido";
import { paleta, variables } from "@/data/temas";

export function Formacion({ idioma }: { idioma: Idioma }) {
  const c = contenido[idioma];
  const e = c.educacion;
  const t = c.ui.formacion;

  return (
    <section id="formacion" className="seccion" style={variables(paleta.escarcha)}>
      <div className="contenedor">
        <h2 className="titulo-seccion">{c.secciones.formacion.titulo}</h2>
        <div className="formacion">
          <div>
            <h3>{t.educacion}</h3>
            <p className="destacada">{e.titulo}</p>
            <p>
              {e.institucion}, {e.periodo}.{e.distincion && ` ${e.distincion}.`}
            </p>
            <p>
              {t.proyectoFinal}:{" "}
              <Link href={rutas.proyecto(idioma, e.proyectoFinal.slug)}>{e.proyectoFinal.nombre}</Link>.{" "}
              {e.proyectoFinal.detalle}
            </p>
          </div>
          <div>
            <h3>{t.certificaciones}</h3>
            <ul>
              {c.certificaciones.map((x) => (
                <li key={x.nombre}>
                  <strong>{x.nombre}</strong>
                  <span>
                    {[x.emisor, x.estado, x.anio].filter(Boolean).join(", ")}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>{t.idiomas}</h3>
            <ul>
              {c.idiomas.map((x) => (
                <li key={x.idioma}>
                  <strong>{x.idioma}</strong>
                  <span>{x.nivel}</span>
                </li>
              ))}
            </ul>
            <h3>{t.intereses}</h3>
            <ul>
              {c.intereses.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
