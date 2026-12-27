import { contenido, type Idioma } from "@/data/contenido";
import { paleta, variables } from "@/data/temas";

function Dato({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <div>
      <h4>{titulo}</h4>
      {children}
    </div>
  );
}

function Pasos({ items }: { items: string[] }) {
  return (
    <ol className="vinetas">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ol>
  );
}

export function ComoTrabajo({ idioma }: { idioma: Idioma }) {
  const c = contenido[idioma];
  const { casoDePrueba: caso, reporteDefecto: defecto } = c;
  const t = c.ui.detalles;

  return (
    <section id="como-trabajo" className="seccion" style={variables(paleta.hielo)}>
      <div className="contenedor">
        <h2 className="titulo-seccion">{c.secciones.comoTrabajo.titulo}</h2>
        <p className="bajada">{c.secciones.comoTrabajo.descripcion}</p>

        <ol className="ciclo">
          {c.flujoTrabajo.map((etapa) => (
            <li key={etapa.paso}>
              <h3>{etapa.paso}</h3>
              <p>{etapa.detalle}</p>
            </li>
          ))}
        </ol>

        <div className="ejemplos">
          <details>
            <summary>
              {t.casoDePrueba}
              <span>{caso.titulo}</span>
            </summary>
            <div className="ejemplo">
              <p>
                {caso.id}. {caso.tipo}. {t.modulo}: {caso.modulo}. {t.prioridad}: {caso.prioridad}.
              </p>
              <Dato titulo={t.precondiciones}>
                <Pasos items={caso.precondiciones} />
              </Dato>
              <Dato titulo={t.pasos}>
                <Pasos items={caso.pasos} />
              </Dato>
              <Dato titulo={t.resultadoEsperado}>
                <p>{caso.esperado}</p>
              </Dato>
              <Dato titulo={t.resultadoObtenido}>
                <p>{caso.obtenido}</p>
              </Dato>
              <p>
                <strong>{caso.estado}.</strong> {t.derivoEn} {caso.defecto}.
              </p>
            </div>
          </details>

          <details>
            <summary>
              {t.reporteDefecto}
              <span>{defecto.titulo}</span>
            </summary>
            <div className="ejemplo">
              <p>
                {defecto.id}. {t.severidad}: {defecto.severidad}. {t.prioridad}: {defecto.prioridad}.{" "}
                {t.modulo}: {defecto.modulo}. {t.entorno}: {defecto.entorno}.
              </p>
              <Dato titulo={t.pasosParaReproducir}>
                <Pasos items={defecto.pasos} />
              </Dato>
              <Dato titulo={t.resultadoEsperado}>
                <p>{defecto.esperado}</p>
              </Dato>
              <Dato titulo={t.resultadoObtenido}>
                <p>{defecto.obtenido}</p>
              </Dato>
              <Dato titulo={t.impacto}>
                <p>{defecto.impacto}</p>
              </Dato>
              <Dato titulo={t.evidencia}>
                <p>{defecto.evidencia}</p>
              </Dato>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
