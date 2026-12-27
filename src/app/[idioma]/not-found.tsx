import Link from "next/link";
import { contenido, IDIOMA_POR_DEFECTO, rutas } from "@/data/contenido";
import { paleta, variables } from "@/data/temas";

/*
 * La 404 no recibe los parámetros de la ruta, así que no puede saber el idioma. Se sirve
 * en el idioma por defecto; al volver al inicio el proxy decide otra vez.
 */
export default function NoEncontrado() {
  const t = contenido[IDIOMA_POR_DEFECTO].ui.noEncontrado;

  return (
    <div className="sitio">
      <main id="contenido" className="no-encontrado" style={variables(paleta.hielo)}>
        <p className="no-encontrado-codigo">{t.codigo}</p>
        <h1>{t.titulo}</h1>
        <p>{t.texto}</p>
        <p className="acciones">
          <Link href={rutas.inicio(IDIOMA_POR_DEFECTO)} className="boton boton-lleno">
            {t.volver}
          </Link>
        </p>
      </main>
    </div>
  );
}
