"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { buscarNoCatalogo } from "@/conteudo/catalogo";
import Indice from "./indice";

export default function BuscaFerramentas() {
  const [texto, setTexto] = useState("");
  const campo = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const itens = buscarNoCatalogo(texto);

  useEffect(() => {
    const aoTeclar = (e: KeyboardEvent) => {
      const alvo = e.target as HTMLElement;
      if (e.key !== "/" || e.ctrlKey || e.metaKey || alvo.closest("input, textarea, select")) return;
      e.preventDefault();
      campo.current?.focus();
    };
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, []);

  return (
    <>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          if (texto.trim() && itens[0]) router.push(itens[0].href);
        }}
      >
        <label htmlFor="busca" className="block font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
          O que você precisa calcular ou consultar?
        </label>
        <input
          ref={campo}
          id="busca"
          type="search"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Ex.: nódulo, rim, contraste"
          autoComplete="off"
          className="mt-5 h-14 w-full rounded-md border border-linha bg-painel px-4 text-lg placeholder:text-suave"
        />
        <p className="mt-2 hidden text-sm text-suave md:block">
          Tecle / para buscar e Enter para abrir o primeiro resultado.
        </p>
      </form>

      <div className="mt-10" aria-live="polite">
        {itens.length > 0 ? (
          <Indice itens={itens} />
        ) : (
          <p className="leading-relaxed text-suave">
            Nada encontrado para &quot;{texto.trim()}&quot;. Tente o órgão, como &quot;fígado&quot;, ou o nome da classificação.
          </p>
        )}
      </div>
    </>
  );
}
