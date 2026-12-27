"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { IDIOMAS, type Idioma } from "@/data/idiomas";

type Props = {
  idioma: Idioma;
  nombre: string;
  secciones: { id: string; titulo: string }[];
  /** Cada idioma con su nombre en su propia lengua. */
  idiomas: Record<Idioma, string>;
  textos: {
    navegacion: string;
    abrir: string;
    cerrar: string;
    cambiarIdioma: string;
    verCV: string;
  };
};

export function Cabecera({ idioma, nombre, secciones, idiomas, textos }: Props) {
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);
  const [desplazado, setDesplazado] = useState(false);
  const boton = useRef<HTMLButtonElement>(null);
  const lista = useRef<HTMLUListElement>(null);
  const inicio = `/${idioma}`;

  useEffect(() => {
    // React hidrató: se cancela la red de seguridad declarada en el <head>.
    clearTimeout((window as { __sinHidratar?: number }).__sinHidratar);
    const alDesplazar = () => setDesplazado(window.scrollY > 8);
    alDesplazar();
    window.addEventListener("scroll", alDesplazar, { passive: true });
    return () => window.removeEventListener("scroll", alDesplazar);
  }, []);

  useEffect(() => {
    if (!abierto) return;
    lista.current?.querySelector("a")?.focus();
    const alPulsar = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAbierto(false);
      boton.current?.focus();
    };
    document.addEventListener("keydown", alPulsar);
    return () => document.removeEventListener("keydown", alPulsar);
  }, [abierto]);

  return (
    <header
      className="cab"
      data-solida={desplazado || abierto || undefined}
      // Si el foco sale de la cabecera, el menú se cierra para no tapar lo enfocado.
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) {
          setAbierto(false);
        }
      }}
    >
      <nav aria-label={textos.navegacion} className="cab-nav">
        <Link href={inicio} className="cab-nombre">
          {nombre}
        </Link>

        <button
          ref={boton}
          type="button"
          className="cab-boton"
          aria-expanded={abierto}
          aria-controls="cab-lista"
          aria-label={abierto ? textos.cerrar : textos.abrir}
          onClick={() => setAbierto((v) => !v)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={abierto ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>

        <ul id="cab-lista" ref={lista} className="cab-lista" data-abierto={abierto || undefined}>
          {secciones.map((s) => (
            <li key={s.id}>
              <Link href={`${inicio}#${s.id}`} onClick={() => setAbierto(false)}>
                {s.titulo}
              </Link>
            </li>
          ))}
          <li>
            <Link href={`${inicio}/cv`} className="cab-cv" onClick={() => setAbierto(false)}>
              {textos.verCV}
            </Link>
          </li>
        </ul>

        <div className="cab-idiomas" role="group" aria-label={textos.cambiarIdioma}>
          {IDIOMAS.map((otro) => (
            <Link
              key={otro}
              // Cambia solo el prefijo: se queda en la misma página.
              href={ruta.replace(`/${idioma}`, `/${otro}`)}
              hrefLang={otro}
              lang={otro}
              aria-current={otro === idioma ? "true" : undefined}
            >
              <span aria-hidden="true">{otro === "es" ? "Es" : "En"}</span>
              <span className="sr-only">{idiomas[otro]}</span>
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
