"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ilustracaoDoTema } from "@/conteudo/orgaos";
import type { Artigo } from "@/lib/artigo";

const POR_PAGINA = 20;

const semAcento = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const formatoDia = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const dia = (data: string) => formatoDia.format(new Date(`${data}T00:00:00Z`));

function contar(valores: string[]): [string, number][] {
  const total = new Map<string, number>();
  for (const v of valores) total.set(v, (total.get(v) ?? 0) + 1);
  return [...total].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "pt-BR"));
}

export default function ListaArtigos({ artigos, inicial = "" }: { artigos: Artigo[]; inicial?: string }) {
  const [busca, setBusca] = useState(inicial);
  const [tema, setTema] = useState("");
  const [revista, setRevista] = useState("");
  const [limite, setLimite] = useState(POR_PAGINA);

  const temas = useMemo(() => contar(artigos.flatMap((a) => a.temas)), [artigos]);
  const revistas = useMemo(() => contar(artigos.map((a) => a.revista)), [artigos]);

  const filtrados = useMemo(() => {
    const termos = semAcento(busca).split(/\s+/).filter(Boolean);
    return artigos.filter((a) => {
      if (tema && !a.temas.includes(tema)) return false;
      if (revista && a.revista !== revista) return false;
      const texto = semAcento([a.titulo, a.trecho, a.revista, a.tipo ?? "", ...a.temas].join(" "));
      return termos.every((t) => texto.includes(t));
    });
  }, [artigos, busca, tema, revista]);

  const visiveis = filtrados.slice(0, limite);
  const ilustracao = ilustracaoDoTema(tema);
  const filtrando = Boolean(busca.trim() || tema || revista);

  const mudar = (acao: () => void) => {
    acao();
    setLimite(POR_PAGINA);
  };
  const limpar = () =>
    mudar(() => {
      setBusca("");
      setTema("");
      setRevista("");
    });

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-[1fr_auto_auto]">
        <input
          type="search"
          value={busca}
          onChange={(e) => mudar(() => setBusca(e.target.value))}
          placeholder="Buscar em inglês, ex.: prostate MRI"
          aria-label="Buscar artigos"
          className="h-12 w-full rounded-md border border-linha bg-painel px-4 text-base placeholder:text-suave"
        />
        <Selecao rotulo="Tema" todos="Todos os temas" valor={tema} opcoes={temas} aoMudar={(v) => mudar(() => setTema(v))} />
        <Selecao
          rotulo="Revista"
          todos="Todas as revistas"
          valor={revista}
          opcoes={revistas}
          aoMudar={(v) => mudar(() => setRevista(v))}
        />
      </div>

      <div className="mt-5 flex min-h-6 items-center gap-4 text-sm text-suave">
        <p aria-live="polite">
          {filtrados.length === 1 ? "1 artigo" : `${filtrados.length} artigos`}
        </p>
        {filtrando && (
          <button type="button" onClick={limpar} className="-my-2 py-2 text-marca underline-offset-4 hover:underline">
            Limpar filtros
          </button>
        )}
      </div>

      {ilustracao && (
        <div className="mt-5 flex h-56 items-center justify-between overflow-hidden rounded-xl bg-[radial-gradient(70%_110%_at_75%_50%,#1d2329,#101418)] px-6 sm:px-8">
          <h2 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">{tema}</h2>
          <Image src={ilustracao.imagem} alt="" sizes="320px" className="h-52 w-1/2 object-contain object-right sm:pr-8" />
        </div>
      )}

      {filtrados.length === 0 ? (
        <div className="mt-5 border-t border-linha py-14">
          <h2 className="font-serif text-2xl">Nenhum artigo com esses filtros</h2>
          <p className="mt-2 max-w-md leading-relaxed text-suave">
            Os títulos estão em inglês. Tente um termo como &quot;liver&quot; ou &quot;knee&quot;, ou limpe os filtros.
          </p>
        </div>
      ) : (
        <ol className="mt-5">
          {visiveis.map((a) => (
            <li key={a.id} className="border-t border-linha py-7 sm:grid sm:grid-cols-[11rem_1fr] sm:gap-8">
              <div className="mb-3 flex flex-wrap gap-x-3 gap-y-1 text-sm leading-relaxed sm:mb-0 sm:block sm:pt-1">
                <p className="font-medium text-texto">{a.revista}</p>
                <p className="text-suave">
                  <time dateTime={a.data}>{dia(a.data)}</time>
                </p>
                {a.tipo && <p className="text-suave">{a.tipo}</p>}
              </div>

              <article className="min-w-0">
                <h2 className="text-pretty font-serif text-xl font-medium leading-snug sm:text-[1.375rem]">
                  <a href={a.link} target="_blank" rel="noopener noreferrer" className="hover:text-marca">
                    {a.titulo}
                  </a>
                </h2>
                {a.trecho && (
                  <p className="mt-2.5 max-w-[65ch] leading-relaxed text-suave">
                    {a.conclusao && <span className="font-medium text-texto">Conclusão: </span>}
                    <span lang="en">{a.trecho}</span>
                  </p>
                )}
                <p className="mt-3 flex flex-wrap items-center gap-x-5 text-sm">
                  <a href={a.link} target="_blank" rel="noopener noreferrer" className="py-1.5 text-marca underline-offset-4 hover:underline">
                    Ler na revista
                  </a>
                  {a.link !== a.pubmed && (
                    <a href={a.pubmed} target="_blank" rel="noopener noreferrer" className="py-1.5 text-marca underline-offset-4 hover:underline">
                      Ver no PubMed
                    </a>
                  )}
                  {a.temas.length > 0 && <span className="py-1.5 text-suave">{a.temas.join(", ")}</span>}
                </p>
              </article>
            </li>
          ))}
        </ol>
      )}

      {filtrados.length > limite && (
        <button
          type="button"
          onClick={() => setLimite((n) => n + POR_PAGINA)}
          className="mt-2 w-full rounded-md border border-linha py-3.5 text-sm font-medium hover:border-suave"
        >
          Mostrar mais artigos
        </button>
      )}
    </>
  );
}

function Selecao(props: {
  rotulo: string;
  todos: string;
  valor: string;
  opcoes: [string, number][];
  aoMudar: (valor: string) => void;
}) {
  return (
    <select
      aria-label={props.rotulo}
      value={props.valor}
      onChange={(e) => props.aoMudar(e.target.value)}
      className="h-12 w-full rounded-md border border-linha bg-painel px-3 text-base sm:w-52"
    >
      <option value="">{props.todos}</option>
      {props.opcoes.map(([nome, total]) => (
        <option key={nome} value={nome}>
          {nome} ({total})
        </option>
      ))}
    </select>
  );
}
