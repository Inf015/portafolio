import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { perfil } from "@/data/comun";
import { contenido, esIdioma, IDIOMAS } from "@/data/contenido";
import { paleta } from "@/data/temas";

/* La tarjeta que se ve al compartir el enlace: la primera pantalla del sitio. */

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${perfil.nombre}, ${contenido.es.titulo}`;

export function generateStaticParams() {
  return IDIOMAS.map((idioma) => ({ idioma }));
}

export default async function ImagenOG({ params }: { params: Promise<{ idioma: string }> }) {
  const { idioma } = await params;
  const c = contenido[esIdioma(idioma) ? idioma : "es"];
  const [fuente, foto] = await Promise.all([
    // Sofia Sans Extra Condensed 800 (licencia OFL), la misma del sitio.
    readFile(join(process.cwd(), "src/app/[idioma]/fuente-og.ttf")),
    readFile(join(process.cwd(), "public/fotos/retrato.jpg"), "base64"),
  ]);

  return new ImageResponse(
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
    { ...size, fonts: [{ name: "Sofia", data: fuente, weight: 800 }] },
  );
}
