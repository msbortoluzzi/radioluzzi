import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import BuscaFerramentas from "@/components/busca-ferramentas";
import { buscarArtigos } from "@/lib/pubmed";

export const maxDuration = 60;

async function Recentes() {
  await connection();
  const artigos = await buscarArtigos().catch(() => null);
  if (!artigos) return <p className="py-4 text-sm text-suave">Os artigos não carregaram agora.</p>;

  // O mais novo de cada revista.
  const recentes = artigos.filter((a, i) => artigos.findIndex((b) => b.revista === a.revista) === i);

  return (
    <ul>
      {recentes.slice(0, 6).map((a) => (
        <li key={a.id} className="border-b border-linha py-4">
          <a href={a.link} target="_blank" rel="noopener noreferrer" className="block font-serif leading-snug hover:text-marca" lang="en">
            {a.titulo}
          </a>
          <p className="mt-1.5 text-sm text-suave">{a.revista}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Inicio() {
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_19rem] lg:gap-14">
      <div className="min-w-0">
        <BuscaFerramentas />
      </div>
      <aside>
        <div className="flex items-baseline justify-between border-b border-linha pb-2">
          <h2 className="text-sm font-medium text-suave">Artigos recentes</h2>
          <Link href="/artigos" className="text-sm text-marca underline-offset-4 hover:underline">
            Ver todos
          </Link>
        </div>
        <Suspense fallback={<p role="status" className="py-4 text-sm text-suave">Carregando artigos…</p>}>
          <Recentes />
        </Suspense>
      </aside>
    </div>
  );
}
