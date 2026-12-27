"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Tema } from "@/data/temas";

export type Miniatura = {
  id: string;
  etiqueta: string;
  tema: Tema;
  src: string;
  ancho: number;
  alto: number;
  /** Recorte propio de cada miniatura. */
  clase: string;
};

type Props = {
  miniaturas: Miniatura[];
  textos: { etiqueta: string; anterior: string; siguiente: string; verTodos: string };
  /** Las escenas ya pintadas en el servidor, en el mismo orden que las miniaturas. */
  children: React.ReactNode;
};

/**
 * El selector de consola. Sin JavaScript las escenas se ven apiladas y las miniaturas son
 * enlaces a cada una; con él se superponen y solo se muestra la activa.
 */
export function Escenario({ miniaturas, textos, children }: Props) {
  const [activa, setActiva] = useState(0);
  const raiz = useRef<HTMLDivElement>(null);
  const toque = useRef<{ x: number; y: number } | null>(null);
  const { tema, id } = miniaturas[activa];

  const irA = useCallback(
    (destino: number) => {
      const i = (destino + miniaturas.length) % miniaturas.length;
      const enfocado = document.activeElement;
      const escenas = raiz.current!.querySelectorAll<HTMLElement>("[data-escena]");
      escenas.forEach((e, n) => e.toggleAttribute("data-activa", n === i));
      // El foco no puede quedarse en una escena que deja de verse.
      if (enfocado?.closest("[data-escena]")) escenas[i].focus({ preventScroll: true });
      else if (enfocado?.closest("[data-miniatura]")) {
        raiz.current!
          .querySelectorAll<HTMLElement>("[data-miniatura]")
          [i].focus({ preventScroll: true });
      }
      setActiva(i);
      history.replaceState(null, "", `#${miniaturas[i].id}`);
    },
    [miniaturas],
  );

  useEffect(() => {
    const desdeHash = () => {
      const i = miniaturas.findIndex((m) => `#${m.id}` === location.hash);
      if (i >= 0) irA(i);
    };
    desdeHash();
    window.addEventListener("hashchange", desdeHash);
    return () => window.removeEventListener("hashchange", desdeHash);
  }, [miniaturas, irA]);

  /*
   * La tira se queda pegada abajo solo si no tapa nada: cuando los botones de alguna escena
   * quedarían debajo en la primera vista, pasa a ir después del contenido.
   */
  useEffect(() => {
    const el = raiz.current!;
    const tira = el.querySelector<HTMLElement>(".tira")!;
    const medir = () => {
      const arriba = el.getBoundingClientRect().top;
      const fondo = Math.max(
        ...Array.from(el.querySelectorAll("[data-escena] .acciones"), (a) => a.getBoundingClientRect().bottom - arriba),
      );
      el.toggleAttribute("data-suelta", fondo > document.documentElement.clientHeight - tira.offsetHeight);
    };
    const observador = new ResizeObserver(medir);
    el.querySelectorAll(".portada-texto, .proyecto-texto").forEach((t) => observador.observe(t));
    window.addEventListener("resize", medir);
    return () => {
      observador.disconnect();
      window.removeEventListener("resize", medir);
    };
  }, []);

  // La cabecera flota sobre la escena y toma su tinta.
  useEffect(() => {
    const estilo = document.documentElement.style;
    estilo.setProperty("--cab-tinta", tema.tinta);
    return () => {
      estilo.removeProperty("--cab-tinta");
    };
  }, [tema]);

  return (
    <div
      ref={raiz}
      className="escenario"
      data-en={id}
      style={{ "--fondo": tema.fondo, "--tinta": tema.tinta } as React.CSSProperties}
      onKeyDown={(e) => {
        if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        irA(activa + (e.key === "ArrowRight" ? 1 : -1));
      }}
      onTouchStart={(e) => {
        toque.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }}
      onTouchEnd={(e) => {
        const inicio = toque.current;
        if (!inicio) return;
        const dx = e.changedTouches[0].clientX - inicio.x;
        const dy = e.changedTouches[0].clientY - inicio.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
          irA(activa + (dx < 0 ? 1 : -1));
        }
      }}
    >
      <div className="escenas">{children}</div>

      <nav className="tira" aria-label={textos.etiqueta}>
        <ul>
          {miniaturas.map((m, i) => (
            <li key={m.id}>
              <a
                href={`#${m.id}`}
                data-miniatura
                aria-current={i === activa ? "true" : undefined}
                className="mini"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                  e.preventDefault();
                  irA(i);
                }}
              >
                <span className={`mini-marco ${m.clase}`}>
                  <Image src={m.src} alt="" width={m.ancho} height={m.alto} sizes="240px" />
                </span>
                <span className="mini-texto">{m.etiqueta}</span>
              </a>
            </li>
          ))}
          <li>
            <a href="#proyectos" className="mini">
              <span className="mini-marco mini-todos" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className="mini-texto">{textos.verTodos}</span>
            </a>
          </li>
        </ul>
        <div className="flechas">
          {[
            { paso: -1, texto: textos.anterior, trazo: "M15 5l-7 7 7 7" },
            { paso: 1, texto: textos.siguiente, trazo: "M9 5l7 7-7 7" },
          ].map((f) => (
            <button key={f.paso} type="button" aria-label={f.texto} onClick={() => irA(activa + f.paso)}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={f.trazo} />
              </svg>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
