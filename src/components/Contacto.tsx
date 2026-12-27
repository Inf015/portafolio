import { perfil } from "@/data/comun";
import { contenido, type Idioma } from "@/data/contenido";
import { paleta, variables } from "@/data/temas";

export function Contacto({ idioma }: { idioma: Idioma }) {
  const c = contenido[idioma];
  const t = c.ui.contacto;

  const enlaces = [
    { etiqueta: t.email, valor: perfil.email, href: `mailto:${perfil.email}` },
    { etiqueta: "LinkedIn", valor: perfil.linkedin.replace("https://linkedin.com/in/", ""), href: perfil.linkedin },
    { etiqueta: "GitHub", valor: perfil.github.replace("https://github.com/", ""), href: perfil.github },
  ];
  // El número llega por variable de entorno, así que puede no estar definido.
  if (perfil.mostrarTelefono && perfil.telefono) {
    enlaces.push({
      etiqueta: t.telefono,
      valor: perfil.telefono,
      href: `tel:${perfil.telefono.replace(/[^\d+]/g, "")}`,
    });
  }

  return (
    <section id="contacto" className="seccion" style={variables(paleta.coral)}>
      <div className="contenedor">
        <h2 className="titulo-contacto">{c.secciones.contacto.titulo}</h2>
        <p className="destacada">{perfil.disponible ? t.disponible : t.noDisponible}</p>
        <p className="acciones">
          <a href={`mailto:${perfil.email}`} className="boton boton-lleno">
            {t.escribirme}
          </a>
        </p>
        <dl className="enlaces">
          {enlaces.map((e) => (
            <div key={e.etiqueta}>
              <dt>{e.etiqueta}</dt>
              <dd>
                <a
                  href={e.href}
                  {...(e.href.startsWith("https") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {e.valor}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Pie({ idioma }: { idioma: Idioma }) {
  return (
    <footer className="pie" style={variables(paleta.noche)}>
      <p className="contenedor" lang={contenido[idioma].lang}>
        © {new Date().getFullYear()} {perfil.nombre}
      </p>
    </footer>
  );
}
