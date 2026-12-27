import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CabeceraSitio } from "@/components/CabeceraSitio";
import { CapturaSegunPantalla } from "@/components/CapturaSegunPantalla";
import { Pie } from "@/components/Contacto";
import { imagenes, perfil } from "@/data/comun";
import { contenido, esIdioma, IDIOMAS, proyectoConVecinos, rutas } from "@/data/contenido";
import { temas, variables } from "@/data/temas";
import type { Figura } from "@/data/tipos";

type Props = { params: Promise<{ idioma: string; slug: string }> };

export function generateStaticParams() {
  return IDIOMAS.flatMap((idioma) =>
    contenido[idioma].proyectos.map((p) => ({ idioma, slug: p.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { idioma, slug } = await params;
  if (!esIdioma(idioma)) return {};
  const encontrado = proyectoConVecinos(idioma, slug);
  if (!encontrado) return {};

  const p = encontrado.proyecto;
  const url = rutas.proyecto(idioma, p.slug);
  const titulo = `${p.nombre}: ${p.frase}`;
  return {
    title: p.nombre,
    description: p.resumen,
    alternates: {
      canonical: url,
      languages: { es: rutas.proyecto("es", p.slug), en: rutas.proyecto("en", p.slug) },
    },
    openGraph: {
      type: "article",
      locale: idioma === "es" ? "es_DO" : "en_US",
      url,
      title: titulo,
      description: p.resumen,
      siteName: perfil.nombre,
    },
    twitter: { card: "summary_large_image", title: titulo, description: p.resumen },
  };
}

/** Capturas que a su tamaño de archivo se ven desproporcionadas: van más pequeñas y centradas. */
const ANCHO_MAXIMO: Partial<Record<Figura["recurso"], number>> = { "franky-registro": 560 };

/** Una captura del caso, nunca más grande que su archivo ni más alta que la pantalla. */
function Captura({ figura: f, principal = false }: { figura: Figura; principal?: boolean }) {
  const img = imagenes[f.recurso];
  const a = img.ancho / img.alto;
  const tope = ANCHO_MAXIMO[f.recurso];
  return (
    <figure
      className={tope ? "centrada" : undefined}
      style={{
        flex: `${a} 1 ${Math.round(a * 300)}px`,
        maxWidth: `min(100%, ${tope ?? img.ancho}px, calc(80svh * ${a}))`,
      }}
    >
      <CapturaSegunPantalla
        recurso={f.recurso}
        alt={f.alt}
        sizes={principal ? "(min-width: 1100px) 55vw, 100vw" : "(min-width: 1024px) 70vw, 100vw"}
        prioritaria={principal}
        className={img.src.endsWith(".png") ? "sin-marco" : undefined}
      />
      <figcaption>{f.pie}</figcaption>
    </figure>
  );
}

export default async function Caso({ params }: Props) {
  const { idioma, slug } = await params;
  if (!esIdioma(idioma)) notFound();
  const encontrado = proyectoConVecinos(idioma, slug);
  if (!encontrado) notFound();

  const { proyecto: p, anterior, siguiente } = encontrado;
  const c = contenido[idioma];
  const t = c.ui.caso;
  const tema = temas[p.slug];
  const [principal, ...resto] = p.figuras ?? [];

  const { intro, porQue, reto, hoy, aprendi, detalles } = p.caso;

  return (
    <div className="sitio" style={{ "--cab-tinta": tema.tinta } as React.CSSProperties}>
      <CabeceraSitio idioma={idioma} />
      <main id="contenido">
        <article className="seccion caso" style={variables(tema)}>
          <div className="contenedor">
            <p>
              <Link href={`${rutas.inicio(idioma)}#proyectos`} className="volver">
                {t.volver}
              </Link>
            </p>
            <div className="caso-cabeza">
              <div>
                <h1>{p.nombre}</h1>
                <p className="frase">{p.frase}</p>
                <p className="caso-intro">{intro}</p>
              </div>
              {principal && <Captura figura={principal} principal />}
            </div>

            <div className="caso-cuerpo">
              <div>
                <section className="bloque">
                  <h2>{t.porQue}</h2>
                  <p>{porQue}</p>
                </section>
                {reto && (
                  <section className="bloque reto">
                    <h2>
                      {t.reto}: {reto.titulo}
                    </h2>
                    <p>{reto.texto}</p>
                  </section>
                )}
                <section className="bloque">
                  <h2>{t.hoy}</h2>
                  <p>{hoy}</p>
                </section>
                {aprendi && (
                  <section className="bloque">
                    <h2>{t.aprendi}</h2>
                    <p>{aprendi}</p>
                  </section>
                )}
                <section className="bloque detalles">
                  <h2>{t.detalles}</h2>
                  <ul className="vinetas">
                    {detalles.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </section>
              </div>
              <aside>
                <dl>
                  <dt>{t.rol}</dt>
                  <dd>{p.rol}</dd>
                  <dt>{t.tecnologias}</dt>
                  <dd>{p.tags.join(", ")}.</dd>
                </dl>
                {p.enlace && (
                  <p>
                    <a href={p.enlace} className="boton boton-lleno" target="_blank" rel="noopener noreferrer">
                      {t.verProyecto}
                    </a>
                  </p>
                )}
              </aside>
            </div>

            {resto.length > 0 && (
              <div className="galeria">
                {resto.map((f) => (
                  <Captura key={f.recurso} figura={f} />
                ))}
              </div>
            )}
          </div>
        </article>

        <nav className="vecinos" aria-label={c.secciones.proyectos.titulo}>
          {[
            [t.anterior, anterior],
            [t.siguiente, siguiente],
          ].map(([rotulo, vecino]) => {
            const v = vecino as typeof p;
            return (
              <Link key={rotulo as string} href={rutas.proyecto(idioma, v.slug)} style={variables(temas[v.slug])}>
                <span>{rotulo as string}</span>
                <strong>{v.nombre}</strong>
              </Link>
            );
          })}
        </nav>
      </main>
      <Pie idioma={idioma} />
    </div>
  );
}
