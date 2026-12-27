import Image, { getImageProps } from "next/image";
import { imagenes, type ClaveImagen } from "@/data/comun";

type Imagen = { src: string; ancho: number; alto: number };

/**
 * Capturas que tienen un recorte propio para el teléfono. El recorte de Franky muestra los
 * dos primeros recursos y los primeros servicios, legibles a 390px.
 */
const MOVILES: Partial<Record<ClaveImagen, Imagen>> = {
  "franky-panel": { src: "/capturas/franky-panel-movil.jpg", ancho: 1200, alto: 876 },
};

type Props = {
  recurso: ClaveImagen;
  alt: string;
  sizes: string;
  style?: React.CSSProperties;
  className?: string;
  /** La primera captura de la página: se carga ya, como LCP. */
  prioritaria?: boolean;
};

/**
 * La captura de escritorio, o su recorte de teléfono bajo 1024px. Con `<picture>` el
 * navegador descarga solo una de las dos; los `srcSet` salen de `getImageProps`, como
 * indica la documentación de next/image para el arte dirigido.
 */
export function CapturaSegunPantalla({ recurso, alt, sizes, style, className, prioritaria = false }: Props) {
  const carga = prioritaria ? { loading: "eager" as const, fetchPriority: "high" as const } : {};
  const escritorio = imagenes[recurso];
  const movil = MOVILES[recurso];

  if (!movil) {
    return (
      <Image
        src={escritorio.src}
        alt={alt}
        width={escritorio.ancho}
        height={escritorio.alto}
        sizes={sizes}
        style={style}
        className={className}
        {...carga}
      />
    );
  }

  const {
    props: { srcSet: srcSetEscritorio, ...img },
  } = getImageProps({
    alt,
    sizes,
    src: escritorio.src,
    width: escritorio.ancho,
    height: escritorio.alto,
  });
  const {
    props: { srcSet: srcSetMovil },
  } = getImageProps({
    alt,
    sizes: "100vw",
    src: movil.src,
    width: movil.ancho,
    height: movil.alto,
  });

  return (
    <picture className="captura-pantalla">
      <source media="(max-width: 1023px)" srcSet={srcSetMovil} sizes="100vw" />
      <source media="(min-width: 1024px)" srcSet={srcSetEscritorio} sizes={sizes} />
      <img {...img} {...carga} alt={alt} srcSet={srcSetEscritorio} style={style} className={className} />
    </picture>
  );
}
