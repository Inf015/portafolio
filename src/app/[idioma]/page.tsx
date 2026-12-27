import { notFound } from "next/navigation";
import { CabeceraSitio } from "@/components/CabeceraSitio";
import { ComoTrabajo } from "@/components/ComoTrabajo";
import { Contacto, Pie } from "@/components/Contacto";
import { Experiencia } from "@/components/Experiencia";
import { Formacion } from "@/components/Formacion";
import { Habilidades } from "@/components/Habilidades";
import { Portada } from "@/components/Portada";
import { Proyectos } from "@/components/Proyectos";
import { esIdioma } from "@/data/contenido";
import { jsonSeguro, persona } from "@/lib/persona";

export default async function Inicio({ params }: { params: Promise<{ idioma: string }> }) {
  const { idioma } = await params;
  if (!esIdioma(idioma)) notFound();

  return (
    <div className="sitio">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonSeguro(persona(idioma)) }} />
      <CabeceraSitio idioma={idioma} />
      <main id="contenido">
        <Portada idioma={idioma} />
        <Proyectos idioma={idioma} />
        <Experiencia idioma={idioma} />
        <Habilidades idioma={idioma} />
        <ComoTrabajo idioma={idioma} />
        <Formacion idioma={idioma} />
        <Contacto idioma={idioma} />
      </main>
      <Pie idioma={idioma} />
    </div>
  );
}
