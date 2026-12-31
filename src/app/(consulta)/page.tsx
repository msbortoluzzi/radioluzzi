import { Suspense } from "react";
import { connection } from "next/server";
import Capa, { CabecalhoDeSecao } from "@/components/capa";
import Indice from "@/components/indice";
import { CATALOGO } from "@/conteudo/catalogo";
import { montarCapa } from "@/lib/capa";
import { buscarArtigos } from "@/lib/pubmed";

export const maxDuration = 60;

async function Jornal() {
  await connection();
  const artigos = await buscarArtigos().catch((erro) => {
    console.error("Falha ao buscar artigos no PubMed:", erro);
    return null;
  });
  if (artigos) return <Capa {...montarCapa(artigos)} />;

  return (
    <div className="py-10">
      <h1 className="font-serif text-3xl font-medium">Os artigos não carregaram</h1>
      <p className="mt-2 max-w-md leading-relaxed text-suave">
        O PubMed não respondeu agora. Atualize a página em alguns minutos. As ferramentas abaixo funcionam normalmente.
      </p>
    </div>
  );
}

export default function Inicio() {
  return (
    <>
      <Suspense
        fallback={
          <p role="status" className="grid min-h-[34rem] place-items-center text-suave">
            Buscando os artigos mais novos…
          </p>
        }
      >
        <Jornal />
      </Suspense>
      <section className="mt-10 border-t border-linha pt-9">
        <CabecalhoDeSecao nome="Ferramentas" href="/ferramentas" acao="Ver todas" />
        <div className="mt-4">
          <Indice itens={CATALOGO} resumido />
        </div>
      </section>
    </>
  );
}
