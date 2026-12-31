import { ilustracaoDoArtigo, type Ilustracao } from "@/conteudo/orgaos";
import type { Artigo } from "./artigo";

export type Destaque = { artigo: Artigo; ilustracao: Ilustracao };
export type Capa = { manchete: Destaque | null; destaques: Destaque[]; novidades: Artigo[] };

const TITULO_DE_MANCHETE = 110;
const DESTAQUES = 4;
const NOVIDADES = 6;
const NOVIDADES_POR_REVISTA = 2;

/** Monta a capa a partir da lista já ordenada do mais novo para o mais antigo. */
export function montarCapa(artigos: Artigo[]): Capa {
  const ilustrados = artigos.flatMap((artigo): Destaque[] => {
    const ilustracao = ilustracaoDoArtigo(artigo);
    return ilustracao ? [{ artigo, ilustracao }] : [];
  });

  const manchete =
    ilustrados.find(({ artigo }) => artigo.trecho && artigo.titulo.length <= TITULO_DE_MANCHETE) ?? ilustrados[0] ?? null;

  // Um órgão diferente em cada destaque.
  const usados = new Set(manchete ? [manchete.ilustracao.imagem.src] : []);
  const destaques: Destaque[] = [];
  for (const d of ilustrados) {
    if (destaques.length === DESTAQUES) break;
    if (usados.has(d.ilustracao.imagem.src)) continue;
    usados.add(d.ilustracao.imagem.src);
    destaques.push(d);
  }

  const naCapa = new Set([manchete, ...destaques].map((d) => d?.artigo.id));
  const porRevista = new Map<string, number>();
  const novidades: Artigo[] = [];
  for (const a of artigos) {
    if (novidades.length === NOVIDADES) break;
    const total = porRevista.get(a.revista) ?? 0;
    if (naCapa.has(a.id) || total === NOVIDADES_POR_REVISTA) continue;
    porRevista.set(a.revista, total + 1);
    novidades.push(a);
  }
  return { manchete, destaques, novidades };
}
