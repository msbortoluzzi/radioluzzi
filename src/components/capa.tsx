import Image from "next/image";
import Link from "next/link";
import { ilustracaoDoArtigo } from "@/conteudo/orgaos";
import type { Artigo } from "@/lib/artigo";
import type { Capa as DadosDaCapa } from "@/lib/capa";

const formatoDia = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", timeZone: "UTC" });
const dia = (data: string) => formatoDia.format(new Date(`${data}T00:00:00Z`));

function Origem({ tema, detalhe }: { tema?: string; detalhe: string }) {
  return (
    <p className="text-sm font-medium text-marca">
      {tema && <span className="mr-2.5">{tema}</span>}
      <span className="font-normal text-suave">{detalhe}</span>
    </p>
  );
}

function TituloDoArtigo({ artigo }: { artigo: Artigo }) {
  return (
    <a href={artigo.link} target="_blank" rel="noopener noreferrer" lang="en" className="hover:text-marca">
      {artigo.titulo}
    </a>
  );
}

export default function Capa({ manchete, destaques, novidades }: DadosDaCapa) {
  return (
    <>
      {manchete && (
        <section className="grid items-center lg:min-h-[34rem] lg:grid-cols-2 lg:gap-6">
          <Image
            src={manchete.ilustracao.imagem}
            alt=""
            priority
            sizes="(min-width: 1024px) 620px, 100vw"
            className="mx-auto h-72 w-full object-contain sm:h-96 lg:order-2 lg:h-[32rem]"
          />
          <div className="pt-5 lg:pt-0">
            <Origem tema={manchete.ilustracao.tema} detalhe={`${manchete.artigo.revista}, ${dia(manchete.artigo.data)}`} />
            <h1 className="mt-3 text-balance font-serif text-[2.1875rem] font-medium leading-[1.06] tracking-tight lg:text-[3.125rem]">
              <TituloDoArtigo artigo={manchete.artigo} />
            </h1>
            {manchete.artigo.trecho && (
              <p lang="en" className="mt-4 max-w-[34rem] leading-relaxed text-texto/80 lg:text-[1.0625rem]">
                {manchete.artigo.trecho}
              </p>
            )}
          </div>
        </section>
      )}

      {destaques.length > 0 && (
        <section aria-label="Destaques" className="mt-9 grid gap-6 sm:grid-cols-2 sm:gap-7 lg:mt-4 lg:grid-cols-4">
          {destaques.map(({ artigo, ilustracao }) => (
            <article key={artigo.id} className="grid grid-cols-[7.375rem_1fr] items-start gap-4 sm:block">
              <div className="flex h-[7.375rem] items-center justify-center overflow-hidden rounded-[0.625rem] bg-[radial-gradient(75%_85%_at_50%_45%,#1d2329,#0f1215)] p-2 sm:mb-4 sm:h-[13.5rem] sm:p-3.5">
                <Image src={ilustracao.imagem} alt="" sizes="280px" className="h-full w-full object-contain" />
              </div>
              <div className="min-w-0">
                <Origem tema={ilustracao.tema} detalhe={artigo.revista} />
                <h2 className="mt-1.5 text-pretty font-serif text-[1.1875rem] font-medium leading-snug sm:text-[1.3125rem]">
                  <TituloDoArtigo artigo={artigo} />
                </h2>
                {artigo.trecho && (
                  <p lang="en" className="mt-2 hidden text-[0.90625rem] leading-relaxed text-suave sm:line-clamp-4">
                    {artigo.trecho}
                  </p>
                )}
              </div>
            </article>
          ))}
        </section>
      )}

      <section className="mt-12 border-t border-linha pt-9">
        <CabecalhoDeSecao nome="Mais novidades" href="/artigos" acao="Ver todos os artigos" />
        <ul className="mt-4 grid gap-x-14 md:grid-cols-2">
          {novidades.map((a) => (
            <li key={a.id} className="border-t border-linha/70 py-4">
              <Origem tema={ilustracaoDoArtigo(a)?.tema ?? a.temas[0]} detalhe={a.revista} />
              <h3 className="mt-1 text-pretty font-serif text-[1.1875rem] leading-snug">
                <TituloDoArtigo artigo={a} />
              </h3>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export function CabecalhoDeSecao({ nome, href, acao }: { nome: string; href: string; acao: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <h2 className="font-serif text-[1.75rem] font-medium tracking-tight sm:text-[2rem]">{nome}</h2>
      <Link href={href} className="whitespace-nowrap py-2 text-[0.9375rem] font-medium text-marca underline-offset-4 hover:underline">
        {acao}
      </Link>
    </div>
  );
}
