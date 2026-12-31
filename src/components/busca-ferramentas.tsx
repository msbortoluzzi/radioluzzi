"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { buscarNoCatalogo } from "@/conteudo/catalogo";
import Indice from "./indice";

export default function BuscaFerramentas({ inicial = "" }: { inicial?: string }) {
  const [texto, setTexto] = useState(inicial);
  const router = useRouter();
  const itens = buscarNoCatalogo(texto);

  return (
    <>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          if (texto.trim() && itens[0]) router.push(itens[0].href);
        }}
      >
        <label htmlFor="busca" className="block font-serif text-3xl font-medium tracking-tight sm:text-4xl">
          O que você precisa calcular ou consultar?
        </label>
        <input
          id="busca"
          type="search"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Ex.: nódulo, rim, contraste"
          autoComplete="off"
          className="mt-5 h-14 w-full rounded-lg border border-linha bg-painel px-4 text-lg placeholder:text-suave"
        />
        <p className="mt-2 hidden text-sm text-suave md:block">
          Tecle / para buscar e Enter para abrir o primeiro resultado.
        </p>
      </form>

      {texto.trim() && (
        <p className="mt-4">
          <Link href={`/artigos?q=${encodeURIComponent(texto.trim())}`} className="py-2 text-marca underline-offset-4 hover:underline">
            Buscar &quot;{texto.trim()}&quot; nos artigos
          </Link>
        </p>
      )}

      <div className="mt-8" aria-live="polite">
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
