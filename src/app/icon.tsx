import { ImageResponse } from "next/og";
import { paleta } from "@/data/temas";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** Favicon generado: iniciales en hielo sobre tinta. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: paleta.hielo.tinta,
          color: paleta.hielo.fondo,
          borderRadius: 7,
          fontSize: 18,
          fontWeight: 700,
        }}
      >
        OI
      </div>
    ),
    size,
  );
}
