import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { perfil } from "@/data/comun";
import { contenido, esIdioma, IDIOMAS } from "@/data/contenido";
import { paleta } from "@/data/temas";
import { imagenOG, TAMANO_OG, TIPO_OG } from "@/lib/og";

/* La tarjeta que se ve al compartir el enlace: la primera pantalla del sitio. */

export function generateStaticParams() {
  return IDIOMAS.map((idioma) => ({ idioma }));
}

const textosDe = async (params: { idioma: string } | Promise<{ idioma: string }>) => {
  const { idioma } = await params;
  return contenido[esIdioma(idioma) ? idioma : "es"];
};

export async function generateImageMetadata({ params }: { params: { idioma: string } }) {
  const c = await textosDe(params);
  return [{ id: "og", alt: `${perfil.nombre}, ${c.titulo}`, size: TAMANO_OG, contentType: TIPO_OG }];
}

export default async function ImagenOG({ params }: { params: Promise<{ idioma: string }> }) {
  const c = await textosDe(params);
  const foto = await readFile(join(process.cwd(), "public/fotos/retrato.jpg"), "base64");

  return imagenOG(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: paleta.hielo.fondo,
          color: paleta.hielo.tinta,
          fontFamily: "Sofia",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            width: 780,
            padding: "0 0 0 64px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", fontSize: 190, lineHeight: 0.85 }}>
            {perfil.nombre.split(" ").map((parte) => (
              <div key={parte} style={{ display: "flex" }}>
                {parte}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", marginTop: 40, fontSize: 56 }}>{c.titulo}</div>
        </div>
        <img
          alt=""
          src={`data:image/jpeg;base64,${foto}`}
          width={420}
          height={630}
          style={{ objectFit: "cover" }}
        />
      </div>
    ),
  );
}
