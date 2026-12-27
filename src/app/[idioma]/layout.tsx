import type { Metadata } from "next";
import { Sofia_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google";
import { notFound } from "next/navigation";
import { perfil, SITIO } from "@/data/comun";
import { contenido, esIdioma, IDIOMAS, rutas } from "@/data/contenido";
import "../globals.css";

/*
 * Este es el layout raíz del sitio: no hay `app/layout.tsx`. Cuando todas las rutas
 * cuelgan de un segmento dinámico, Next toma el layout de ese segmento como raíz, que es
 * la única forma de poner el idioma en el <html> — un layout raíz no recibe parámetros.
 */

const display = Sofia_Sans_Extra_Condensed({
  variable: "--fuente-display",
  subsets: ["latin"],
});

const cuerpo = Sofia_Sans({
  variable: "--fuente-cuerpo",
  subsets: ["latin"],
});

export function generateStaticParams() {
  return IDIOMAS.map((idioma) => ({ idioma }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ idioma: string }>;
}): Promise<Metadata> {
  const { idioma } = await params;
  if (!esIdioma(idioma)) return {};

  const c = contenido[idioma];
  const descripcion = c.descripcion;

  return {
    metadataBase: new URL(SITIO),
    title: {
      default: `${perfil.nombre} — ${c.titulo}`,
      template: `%s · ${perfil.nombre}`,
    },
    description: descripcion,
    keywords: [perfil.nombre, c.titulo, ".NET", "C#", "Python", "Next.js", "QA", "IA", c.ubicacion],
    authors: [{ name: perfil.nombre, url: SITIO }],
    creator: perfil.nombre,
    alternates: {
      canonical: rutas.inicio(idioma),
      // `hreflang` para que un buscador entienda que son la misma página en dos idiomas
      // y no dos contenidos compitiendo entre sí.
      languages: { es: rutas.inicio("es"), en: rutas.inicio("en") },
    },
    openGraph: {
      type: "profile",
      locale: idioma === "es" ? "es_DO" : "en_US",
      url: `${SITIO}${rutas.inicio(idioma)}`,
      title: `${perfil.nombre} — ${c.titulo}`,
      description: descripcion,
      siteName: perfil.nombre,
    },
    twitter: {
      card: "summary_large_image",
      title: `${perfil.nombre} — ${c.titulo}`,
      description: descripcion,
    },
    robots: { index: true, follow: true },
  };
}

export default async function LayoutRaiz({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ idioma: string }> }>) {
  const { idioma } = await params;
  if (!esIdioma(idioma)) notFound();

  const c = contenido[idioma];

  // `suppressHydrationWarning`: el script del <head> agrega la clase `js` antes de la
  // hidratación, así que el HTML del servidor y el del cliente difieren a propósito.
  return (
    <html lang={c.lang} suppressHydrationWarning>
      <head>
        {/*
         * La clase `js` superpone las escenas antes del primer pintado, sin saltos. Si
         * React no llega a hidratar, el temporizador la quita y todo se ve apilado.
         */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js');window.__sinHidratar=setTimeout(function(){document.documentElement.classList.remove('js')},6000)`,
          }}
        />
      </head>
      <body className={`${display.variable} ${cuerpo.variable}`}>
        <a href="#contenido" className="saltar">
          {c.ui.saltarAlContenido}
        </a>
        {children}
      </body>
    </html>
  );
}
