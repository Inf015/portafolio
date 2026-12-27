import Image from "next/image";
import { imagenes, perfil } from "@/data/comun";
import { contenido, datoDe, rutas, type Idioma, type Proyecto } from "@/data/contenido";
import { paleta, temas, variables } from "@/data/temas";
import { CapturaSegunPantalla } from "./CapturaSegunPantalla";
import { Escenario, type Miniatura } from "./Escenario";

/** Recorte de la miniatura de cada destacado. */
const RECORTE: Record<string, string> = {
  "ing-pista-ai": "mini-pista",
  franky: "mini-franky",
  gestor: "mini-gestor",
  kepubli: "mini-kepubli",
};

/** La primera pantalla: Oliver y los cuatro destacados, una escena cada uno. */
export function Portada({ idioma }: { idioma: Idioma }) {
  const c = contenido[idioma];
  const destacados = c.proyectos.filter((p) => p.nivel === "destacado");

  const miniaturas: Miniatura[] = [
    {
      id: "inicio",
      etiqueta: perfil.nombre.split(" ")[0],
      tema: paleta.hielo,
      ...imagenes.retrato,
      clase: "mini-retrato",
    },
    ...destacados.map((p) => ({
      id: p.slug,
      etiqueta: p.nombre,
      tema: temas[p.slug],
      // Un destacado sin capturas usa el retrato antes que inventar una pantalla.
      ...imagenes[p.figuras?.[0].recurso ?? "retrato"],
      clase: RECORTE[p.slug] ?? "",
    })),
  ];

  return (
    <Escenario miniaturas={miniaturas} textos={c.ui.selector}>
      <section
        id="inicio"
        className="escena portada"
        style={variables(paleta.hielo)}
        data-escena
        data-activa=""
        tabIndex={-1}
        aria-label={perfil.nombre}
      >
        <div className="portada-foto">
          <Image
            src={imagenes.retrato.src}
            alt={c.ui.retrato}
            fill
            sizes="(min-width: 1024px) 47vw, 100vw"
            loading="eager"
            fetchPriority="high"
          />
        </div>
        <div className="portada-texto">
          <h1>
            {perfil.nombre.split(" ").map((parte) => (
              <span key={parte}>{parte} </span>
            ))}
          </h1>
          <p className="portada-titular">{c.titular}</p>
          <p className="portada-bajada">
            {c.sobreMi[0]} {c.disponibilidad} <span className="sin-corte">{c.ubicacion}.</span>
          </p>
          <p className="acciones">
            <a href="#contacto" className="boton boton-lleno">
              {c.ui.hablemos}
            </a>
            <a href={rutas.cv(idioma)} className="boton">
              {c.ui.verCV}
            </a>
          </p>
        </div>
      </section>

      {destacados.map((p) => (
        <EscenaProyecto key={p.slug} proyecto={p} idioma={idioma} />
      ))}
    </Escenario>
  );
}

function EscenaProyecto({ proyecto: p, idioma }: { proyecto: Proyecto; idioma: Idioma }) {
  const c = contenido[idioma];
  const [principal, segunda] = p.figuras ?? [];
  // La segunda captura solo acompaña si es vertical, como la de un teléfono.
  const movil =
    segunda && imagenes[segunda.recurso].alto > imagenes[segunda.recurso].ancho
      ? segunda
      : undefined;
  const capturas = [principal, movil].filter((f) => f !== undefined);
  const proporcion = capturas.reduce(
    (suma, f) => suma + imagenes[f.recurso].ancho / imagenes[f.recurso].alto,
    0,
  );
  const unaSola = capturas.length === 1 && principal;
  const dato = datoDe(p);

  return (
    <section
      id={p.slug}
      className="escena proyecto"
      style={variables(temas[p.slug])}
      data-escena
      tabIndex={-1}
      aria-labelledby={`titulo-${p.slug}`}
    >
      <div className="proyecto-texto">
        <h2 id={`titulo-${p.slug}`}>{p.nombre}</h2>
        <p className={`frase ${p.frase.length > 44 ? "frase-larga" : ""}`}>{p.frase}</p>
        <p className="proyecto-datos">
          {p.tags.join(", ")}.{dato && <span>{dato}</span>}
        </p>
        <p className="acciones">
          <a href={rutas.proyecto(idioma, p.slug)} className="boton boton-lleno">
            {c.ui.caso.verCaso}
            <span className="sr-only">: {p.nombre}</span>
          </a>
        </p>
      </div>

      <div className={`capturas ${movil ? "capturas-par" : ""}`}>
        {capturas.length > 0 ? (
          <div
            className="capturas-fila"
            style={
              {
                "--prop": proporcion,
                "--prop-movil": movil
                  ? imagenes[movil.recurso].ancho / imagenes[movil.recurso].alto
                  : proporcion,
                // Nunca más grande que el archivo, para que no se vea borrosa.
                "--tope": unaSola ? `${imagenes[unaSola.recurso].ancho}px` : "100%",
              } as React.CSSProperties
            }
          >
            {capturas.map((f) => {
              const img = imagenes[f.recurso];
              return (
                <CapturaSegunPantalla
                  key={f.recurso}
                  recurso={f.recurso}
                  alt={f.alt}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  // En cientos: con una suma menor que 1, flex no reparte todo el ancho.
                  style={{ flexGrow: (img.ancho / img.alto) * 100 }}
                  className={img.src.endsWith(".png") ? "sin-marco" : undefined}
                />
              );
            })}
          </div>
        ) : (
          <p className="capturas-texto" aria-hidden="true">
            {p.nombre}
          </p>
        )}
      </div>
    </section>
  );
}
