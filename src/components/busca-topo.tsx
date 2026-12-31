"use client";

import Form from "next/form";
import { useEffect, useRef } from "react";

/** Leva à página de ferramentas, que também oferece a mesma busca nos artigos. Tecle / para começar. */
export default function BuscaTopo() {
  const campo = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.ctrlKey || e.metaKey || (e.target as HTMLElement).closest("input, textarea, select")) return;
      e.preventDefault();
      (document.getElementById("busca") ?? campo.current)?.focus();
    };
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, []);

  return (
    <Form action="/ferramentas" role="search" className="hidden md:block">
      <input
        ref={campo}
        name="q"
        type="search"
        aria-label="Buscar ferramenta ou artigo"
        placeholder="Buscar ferramenta ou artigo"
        autoComplete="off"
        className="h-10 w-72 rounded-lg border border-transparent bg-campo px-3.5 text-[0.9375rem] placeholder:text-suave"
      />
    </Form>
  );
}
