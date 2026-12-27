import Link from "next/link";
import { perfil, SITIO } from "@/data/comun";
import { contenido, IDIOMAS, rutas, type Idioma } from "@/data/contenido";

const sinEsquema = (url: string) => url.replace(/^https:\/\/(www\.)?/, "");

export function DocumentoCV({ idioma }: { idioma: Idioma }) {
  const c = contenido[idioma];
  const t = c.cv;
  const e = t.etiquetas;

  // Dos renglones decididos (quién soy, dónde encontrarme): así no depende de dónde
  // corte la línea, y el texto del PDF se extrae en orden.
  const contacto: { texto: string; href?: string }[][] = [[
    { texto: c.ubicacion },
    { texto: perfil.email, href: `mailto:${perfil.email}` },
    // También exige que haya número: sin la variable de entorno no se pinta nada.
    ...(perfil.mostrarTelefono && perfil.telefono
      ? [
          {
            texto: perfil.telefono,
            href: `tel:${perfil.telefono.replace(/[^+\d]/g, "")}`,
          },
        ]
      : []),
  ], [
    { texto: sinEsquema(perfil.linkedin), href: perfil.linkedin },
    { texto: sinEsquema(perfil.github), href: perfil.github },
    { texto: sinEsquema(SITIO), href: SITIO },
  ]];

  const destacados = c.proyectos.filter((p) => p.nivel === "destacado");

  // La que está en curso va sola y primero; las demás, juntas por quien las emite.
  const enCurso = c.certificaciones.filter((cert) => cert.emisor === "ISTQB");
  const porEmisor = Object.entries(
    c.certificaciones
      .filter((cert) => cert.emisor !== "ISTQB")
      .reduce<Record<string, string[]>>((grupos, cert) => {
        (grupos[cert.emisor] ??= []).push(cert.nombre);
        return grupos;
      }, {}),
  );

  return (
    <main id="contenido" className="cv">
      <header className="cv-banda">
        {/* Controles de pantalla: no se imprimen. */}
        <nav className="cv-controles">
          <Link href={rutas.inicio(idioma)}>{t.volver}</Link>
          {IDIOMAS.filter((otro) => otro !== idioma).map((otro) => (
            <Link
              key={otro}
              href={rutas.cv(otro)}
              hrefLang={otro}
              lang={otro}
            >
              {contenido[otro].nombreIdioma}
            </Link>
          ))}
          {/*
           * Enlace normal, no `download`: la ruta ya manda el Content-Disposition con el
           * nombre del archivo.
           */}
          <a href={rutas.pdf(idioma)} className="cv-descargar">
            {t.descargarPdf}
          </a>
        </nav>

        <h1>{perfil.nombre}</h1>
        <p className="cv-titular">{t.titular}</p>
        {contacto.map((renglon) => (
          <ul key={renglon[0].texto} className="cv-contacto">
            {renglon.map((dato) => (
              <li key={dato.texto}>
                {dato.href ? <a href={dato.href}>{dato.texto}</a> : dato.texto}
              </li>
            ))}
          </ul>
        ))}
      </header>

      <div className="cv-cuerpo">
        <section className="cv-bloque">
          <h2>{e.resumen}</h2>
          <p>{t.resumen}</p>
        </section>

        <section>
          <h2>{e.experiencia}</h2>
          {c.experiencia.map((puesto) => (
            <article key={`${puesto.empresa}-${puesto.puesto}`}>
              <div className="cv-entrada">
                <h3>
                  {puesto.puesto}, {puesto.empresa}.
                </h3>{" "}
                <p>{puesto.periodo}.</p>
              </div>
              <ul className="cv-logros">
                {puesto.logros.map((logro) => (
                  <li key={logro}>{logro}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section>
          <h2>{e.proyectos}</h2>
          {destacados.map((p) => (
            <article key={p.slug} className="cv-entrada">
              <h3>{p.nombre}.</h3> <p>{p.lineaCv ?? p.frase}.</p>
              <p>
                {p.tags.join(", ")}.{p.estado && ` ${p.estado}.`}
                {p.cifra && ` ${p.cifra.valor} ${p.cifra.nota}.`}
                {p.enlace && (
                  <>
                    {" "}
                    <a href={p.enlace}>{sinEsquema(p.enlace)}</a>
                  </>
                )}
              </p>
            </article>
          ))}
        </section>

        <section className="cv-bloque">
          <h2>{e.habilidades}</h2>
          {c.habilidades.map((grupo) => (
            <p key={grupo.categoria}>
              <strong>{grupo.categoria}:</strong> {grupo.items.join(", ")}.
            </p>
          ))}
        </section>

        <section className="cv-bloque">
          <h2>{e.educacion}</h2>
          <div className="cv-entrada">
            <h3>
              {c.educacion.titulo}, {c.educacion.siglas}.
            </h3>{" "}
            <p>{c.educacion.periodo}.</p>
          </div>
          <p>
            {c.educacion.distincion && `${c.educacion.distincion}. `}
            {e.proyectoFinal}: {c.educacion.proyectoFinal.nombre}.{" "}
            {c.educacion.proyectoFinal.detalle}
          </p>
        </section>

        <section className="cv-bloque">
          <h2>{e.certificaciones}</h2>
          {enCurso.map((cert) => (
            <p key={cert.nombre}>
              <strong>{cert.nombre}</strong>
              {cert.estado && `: ${cert.estado}`}.
            </p>
          ))}
          <p>
            {porEmisor
              .map(([emisor, nombres]) => `${nombres.join(", ")} (${emisor})`)
              .join("; ")}
            .
          </p>
        </section>

        <section className="cv-bloque">
          <h2>{e.idiomas}</h2>
          <p>
            {c.idiomas
              .map((item) => `${item.idioma}: ${item.nivel}`)
              .join(". ")}
            .
          </p>
        </section>
      </div>
    </main>
  );
}
