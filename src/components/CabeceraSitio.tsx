import { perfil } from "@/data/comun";
import { contenido, type Idioma } from "@/data/contenido";
import type { ClaveSeccion } from "@/data/tipos";
import { Cabecera } from "./Cabecera";

/** El id de cada sección en la portada. */
export const ANCLAS: Record<ClaveSeccion, string> = {
  proyectos: "proyectos",
  experiencia: "experiencia",
  habilidades: "habilidades",
  comoTrabajo: "como-trabajo",
  formacion: "formacion",
  contacto: "contacto",
};

/** Saca del contenido solo lo que la cabecera necesita en el navegador. */
export function CabeceraSitio({ idioma }: { idioma: Idioma }) {
  const c = contenido[idioma];
  return (
    <Cabecera
      idioma={idioma}
      nombre={perfil.nombre}
      secciones={(Object.keys(ANCLAS) as ClaveSeccion[]).map((clave) => ({
        id: ANCLAS[clave],
        titulo: c.secciones[clave].titulo,
      }))}
      idiomas={{ es: contenido.es.nombreIdioma, en: contenido.en.nombreIdioma }}
      textos={{
        navegacion: c.ui.navegacionPrincipal,
        abrir: c.ui.abrirMenu,
        cerrar: c.ui.cerrarMenu,
        cambiarIdioma: c.ui.cambiarIdioma,
        verCV: c.ui.verCV,
      }}
    />
  );
}
