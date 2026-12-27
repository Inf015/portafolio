/** Lo común de las tarjetas que se ven al compartir un enlace. */

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const TAMANO_OG = { width: 1200, height: 630 };
export const TIPO_OG = "image/png";

export async function imagenOG(contenidoImagen: React.ReactElement) {
  // Sofia Sans Extra Condensed 800 (licencia OFL), la misma del sitio.
  const fuente = await readFile(join(process.cwd(), "src/app/[idioma]/fuente-og.ttf"));
  return new ImageResponse(contenidoImagen, {
    ...TAMANO_OG,
    fonts: [{ name: "Sofia", data: fuente, weight: 800 }],
  });
}
