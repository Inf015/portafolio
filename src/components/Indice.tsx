"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Categoria, Nivel } from "@/data/tipos";

export type Ficha = {
  slug: string;
  nombre: string;
  frase: string;
  nivel: Nivel;
  categorias: Categoria[];
  href: string;
  /** Estado y cifra: la tercera línea de las tarjetas sin captura. */
  dato: string;
  imagen?: { src: string; ancho: number; alto: number };
};

type Props = {
  titulo: string;
  fichas: Ficha[];
  textos: {
    etiqueta: string;
    todos: string;
    mostrando: string;
    categorias: Record<Categoria, string>;
  };
};

/** Todos los proyectos, con el tamaño según el peso de cada uno. */
export function Indice({ titulo, fichas, textos }: Props) {
  const [filtro, setFiltro] = useState<Categoria | null>(null);
  const visibles = fichas.filter((f) => !filtro || f.categorias.includes(filtro));
  const opciones = [null, ...(Object.keys(textos.categorias) as Categoria[])];

  return (
    <>
      <div className="indice-cabeza">
        <h2 className="titulo-seccion">{titulo}</h2>
        <div className="filtros" role="group" aria-label={textos.etiqueta}>
          {opciones.map((o) => (
            <button key={o ?? "todos"} type="button" aria-pressed={filtro === o} onClick={() => setFiltro(o)}>
              {o ? textos.categorias[o] : textos.todos}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status">
        {textos.mostrando}: {visibles.length}
      </p>

      <ul className="indice">
        {fichas.map((f) => {
          // Un proyecto de peso medio sin captura se presenta como tarjeta de texto.
          const deTexto = f.nivel === "secundario" && !f.imagen;
          return (
            <li
              key={f.slug}
              className={`ficha ficha-${f.nivel}${deTexto ? " ficha-texto" : ""}`}
              data-slug={f.slug}
              hidden={!visibles.includes(f)}
            >
              <Link href={f.href}>
                {f.imagen && f.nivel !== "lista" && (
                  <span className="ficha-media" aria-hidden="true">
                    <Image
                      src={f.imagen.src}
                      alt=""
                      width={f.imagen.ancho}
                      height={f.imagen.alto}
                      sizes={f.nivel === "destacado" ? "(min-width: 800px) 50vw, 100vw" : "(min-width: 800px) 25vw, 50vw"}
                    />
                  </span>
                )}
                <h3>{f.nombre}</h3>
                <p>{f.frase}</p>
                {deTexto && <p className="ficha-dato">{f.dato}</p>}
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
