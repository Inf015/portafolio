/**
 * Lo que no se traduce: identidad, formas de contacto y los archivos de imagen.
 *
 * Vive aparte de `es.ts` y `en.ts` a propósito. Un correo o una URL repetidos en dos
 * idiomas son dos sitios donde equivocarse al cambiarlos; aquí hay uno solo.
 */

export const perfil = {
  nombre: "Oliver Infante",
  email: "oliver_jose@live.com",

  /*
   * El teléfono no vive en el repositorio: es público, y un número en el código lo
   * encuentran los rastreadores de spam aunque el sitio nunca lo muestre.
   *
   * Para incluirlo, defínelo como NEXT_PUBLIC_TELEFONO en `.env.local` —que git ignora—
   * y en Vercel como variable de entorno, y pon `mostrarTelefono` en true.
   */
  telefono: process.env.NEXT_PUBLIC_TELEFONO ?? "",
  mostrarTelefono: true,

  // Sin `www` ni barra final: el CV lo muestra tal cual, quitándole solo el esquema.
  linkedin: "https://linkedin.com/in/oliver-infante-perez",
  github: "https://github.com/Inf015",

  disponible: true,
};

/**
 * Las imágenes del documento. Cada idioma referencia estas claves y aporta su propio
 * texto alternativo y su pie, que sí se traducen.
 */
export const imagenes = {
  retrato: { src: "/fotos/retrato.jpg", ancho: 933, alto: 1400 },
  "botqa-reporte": { src: "/capturas/botqa-reporte.jpg", ancho: 1200, alto: 911 },
  "delta-telemetria": {
    src: "/capturas/delta-telemetria.jpg",
    ancho: 1400,
    alto: 687,
  },
  "franky-panel": { src: "/capturas/franky-panel.jpg", ancho: 1600, alto: 970 },
  "franky-registro": { src: "/capturas/franky-registro.jpg", ancho: 884, alto: 715 },
  "gestor-cobros": { src: "/capturas/gestor-cobros.jpg", ancho: 1000, alto: 1250 },
  "gestor-movil": { src: "/capturas/gestor-movil.jpg", ancho: 640, alto: 1385 },
  "gestor-ficha": { src: "/capturas/gestor-ficha.jpg", ancho: 1000, alto: 1250 },
  "kepubli-web": { src: "/capturas/kepubli-web.jpg", ancho: 1600, alto: 887 },
  "kepubli-movil": { src: "/capturas/kepubli-movil.jpg", ancho: 640, alto: 1017 },
  "ing-pista-panel": { src: "/capturas/ing-pista-panel.png", ancho: 802, alto: 572 },
  "ing-pista-posiciones": { src: "/capturas/ing-pista-posiciones.png", ancho: 802, alto: 670 },
  "ing-pista-trazado": { src: "/capturas/ing-pista-trazado.png", ancho: 802, alto: 440 },
  "tinta-vestibulo": { src: "/capturas/tinta-de-luna.jpg", ancho: 1600, alto: 1000 },
  "demo-junco": { src: "/capturas/demo-junco.jpg", ancho: 1600, alto: 1000 },
  "infanteria-inicio": { src: "/capturas/infanteria-inicio.jpg", ancho: 1600, alto: 700 },
  "infanteria-servicios": { src: "/capturas/infanteria-servicios.jpg", ancho: 1600, alto: 945 },
  "infanteria-movil": { src: "/capturas/infanteria-movil.jpg", ancho: 640, alto: 1385 },
  "facturacion-lista": { src: "/capturas/facturacion-lista.jpg", ancho: 1600, alto: 720 },
  "facturacion-detalle": { src: "/capturas/facturacion-detalle.jpg", ancho: 640, alto: 1385 },
  "facturacion-reportes": { src: "/capturas/facturacion-reportes.jpg", ancho: 640, alto: 1385 },
  "delta-mapa": { src: "/capturas/delta-mapa.jpg", ancho: 976, alto: 743 },
  "tinta-biblioteca": { src: "/capturas/tinta-biblioteca.jpg", ancho: 1600, alto: 1000 },
  /* Recortes para el índice: lo que se reconoce a tamaño de miniatura. */
  "infanteria-indice": { src: "/capturas/infanteria-indice.jpg", ancho: 1320, alto: 825 },
  "facturacion-indice": { src: "/capturas/facturacion-indice.jpg", ancho: 944, alto: 590 },
  "delta-indice": { src: "/capturas/delta-indice.jpg", ancho: 976, alto: 600 },
  /* Recorte de Gestor para el índice: hasta el hueco después de la tercera tarjeta. */
  "gestor-indice": { src: "/capturas/gestor-indice.jpg", ancho: 1866, alto: 1166 },
} as const;

export type ClaveImagen = keyof typeof imagenes;

/**
 * El dominio canónico. Con `www`: el apex redirige aquí con un 308, así que usar el apex
 * haría que cada rastreador pasara antes por un salto al leer los metadatos.
 */
export const SITIO = "https://www.oliver-infante.dev";

/**
 * Resultado de la última ejecución de las suites, medido de verdad (no contado en el
 * código). Es la fuente única de las cifras de pruebas: los textos traducidos no repiten
 * estos números, los piden con `cifraDe`.
 *
 * Al volver a ejecutar las suites, actualizar aquí las fechas y los conteos.
 */
export const ejecucion = {
  /** Las suites no se miden todas el mismo día: van de `desde` a `fecha`. */
  desde: "2026-10-07",
  fecha: "2026-12-26",
  suites: [
    { nombre: "Franky", pruebas: 3373 },
    { nombre: "Kepubli", pruebas: 1013 },
    { nombre: "La Infantería", pruebas: 326 },
    { nombre: "Facturación", pruebas: 121 },
    { nombre: "Delta", pruebas: 100 },
    { nombre: "botqa", pruebas: 75 },
    { nombre: "Panel", pruebas: 38 },
    { nombre: "Tinta de Luna", pruebas: 22 },
  ],
} as const;

type Suite = (typeof ejecucion.suites)[number]["nombre"];

/** Las pruebas de una o varias suites, sumadas y con separador de millares. */
export function cifraDe(...nombres: Suite[]) {
  const total = ejecucion.suites
    .filter((suite) => nombres.includes(suite.nombre))
    .reduce((suma, suite) => suma + suite.pruebas, 0);
  return new Intl.NumberFormat("en-US").format(total);
}
