import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import ListaArtigos from "@/components/lista-artigos";
import Titulo from "@/components/titulo";
import { textoDaBusca } from "@/lib/busca";
import { buscarArtigos } from "@/lib/pubmed";

export const metadata: Metadata = { title: "Artigos" };
export const maxDuration = 60;

async function Artigos({ inicial }: { inicial: string }) {
  await connection();
  const artigos = await buscarArtigos().catch((erro) => {
    console.error("Falha ao buscar artigos no PubMed:", erro);
    return null;
  });
  if (artigos) return <ListaArtigos key={inicial} artigos={artigos} inicial={inicial} />;

  return (
    <div className="border-t border-linha py-14">
      <h2 className="font-serif text-2xl">Os artigos não carregaram</h2>
      <p className="mt-2 max-w-md leading-relaxed text-suave">
        O PubMed não respondeu agora. Atualize a página em alguns minutos.
      </p>
    </div>
  );
}

export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const inicial = textoDaBusca((await searchParams).q);
  return (
    <>
      <Titulo nome="Artigos" resumo="O que saiu nas principais revistas de radiologia. Dados do PubMed, atualizados a cada hora." />
      <Suspense fallback={<p role="status" className="border-t border-linha py-14 text-suave">Carregando artigos…</p>}>
        <Artigos inicial={inicial} />
      </Suspense>
    </>
  );
}
