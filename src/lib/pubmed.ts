import "server-only";
import { unstable_cache } from "next/cache";
import type { Artigo } from "./artigo";
import { lerArtigos, REVISTAS } from "./pubmed-xml";

const API = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils";
const POR_REVISTA = 25;
const JANELA_DIAS = 90;
// Sem chave, o PubMed aceita até 3 pedidos por segundo.
const PEDIDOS_POR_VEZ = 3;

const esperar = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function pedir(caminho: string, parametros: Record<string, string>): Promise<Response> {
  const corpo = new URLSearchParams({ db: "pubmed", tool: "radioluzzi", ...parametros });
  for (let tentativa = 1; ; tentativa++) {
    try {
      const res = await fetch(`${API}/${caminho}`, {
        method: "POST",
        body: corpo,
        cache: "no-store",
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) throw new Error(`PubMed respondeu ${res.status}`);
      return res;
    } catch (erro) {
      if (tentativa === 2) throw erro;
      await esperar(1_200);
    }
  }
}

async function idsDaRevista(revista: string): Promise<string[]> {
  const res = await pedir("esearch.fcgi", {
    term: `"${revista}"[ta] AND hasabstract NOT (letter[pt] OR comment[pt] OR editorial[pt] OR "published erratum"[pt])`,
    datetype: "edat",
    reldate: String(JANELA_DIAS),
    retmax: String(POR_REVISTA),
    retmode: "json",
  });
  const ids = (await res.json())?.esearchresult?.idlist;
  if (!Array.isArray(ids)) throw new Error(`Busca sem resultado válido: ${revista}`);
  return ids;
}

async function carregar(): Promise<Artigo[]> {
  const revistas = Object.keys(REVISTAS);
  const ids: string[] = [];
  for (let i = 0; i < revistas.length; i += PEDIDOS_POR_VEZ) {
    ids.push(...(await Promise.all(revistas.slice(i, i + PEDIDOS_POR_VEZ).map(idsDaRevista))).flat());
    await esperar(1_000);
  }

  const res = await pedir("efetch.fcgi", { id: ids.join(","), retmode: "xml" });
  const artigos = lerArtigos(await res.text());
  if (artigos.length === 0) throw new Error("PubMed não devolveu artigos");

  // No mesmo dia, alterna as revistas para uma só não ocupar o topo da lista.
  const vez = new Map<string, number>();
  const contagem = new Map<string, number>();
  for (const a of artigos) {
    const chave = `${a.data} ${a.revista}`;
    vez.set(a.id, contagem.get(chave) ?? 0);
    contagem.set(chave, (contagem.get(chave) ?? 0) + 1);
  }
  return artigos.sort(
    (a, b) => b.data.localeCompare(a.data) || vez.get(a.id)! - vez.get(b.id)! || Number(b.id) - Number(a.id),
  );
}

// Se uma atualização falhar, a última lista boa continua no ar.
export const buscarArtigos = unstable_cache(carregar, ["artigos-pubmed-3"], { revalidate: 3600 });
