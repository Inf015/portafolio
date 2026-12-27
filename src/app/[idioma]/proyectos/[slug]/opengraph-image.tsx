import { perfil } from "@/data/comun";
import { contenido, esIdioma, IDIOMAS, proyectoConVecinos } from "@/data/contenido";
import { temas } from "@/data/temas";
import { imagenOG, TAMANO_OG, TIPO_OG } from "@/lib/og";

/* La tarjeta de cada caso: su nombre y su frase sobre su color. */

type Params = { idioma: string; slug: string };

export function generateStaticParams() {
  return IDIOMAS.flatMap((idioma) => contenido[idioma].proyectos.map((p) => ({ idioma, slug: p.slug })));
}

const proyectoDe = async (params: Params | Promise<Params>) => {
  const { idioma, slug } = await params;
  return proyectoConVecinos(esIdioma(idioma) ? idioma : "es", slug)?.proyecto;
};

export async function generateImageMetadata({ params }: { params: Params }) {
  const p = await proyectoDe(params);
  return p ? [{ id: "og", alt: `${p.nombre}: ${p.frase}`, size: TAMANO_OG, contentType: TIPO_OG }] : [];
}

export default async function ImagenOG({ params }: { params: Promise<Params> }) {
  const p = (await proyectoDe(params))!;
  const tema = temas[p.slug];

  return imagenOG(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        background: tema.fondo,
        color: tema.tinta,
        fontFamily: "Sofia",
      }}
    >
      <div style={{ display: "flex", fontSize: 64 }}>{p.nombre}</div>
      <div style={{ display: "flex", fontSize: 128, lineHeight: 0.92 }}>{p.frase}</div>
      <div style={{ display: "flex", fontSize: 44 }}>{perfil.nombre}</div>
    </div>,
  );
}
