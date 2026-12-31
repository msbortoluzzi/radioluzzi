import { XMLParser } from "fast-xml-parser";
import type { Artigo } from "./artigo";

/** Nome da revista no PubMed (MedlineTA) e como ela aparece no site. */
export const REVISTAS: Record<string, string> = {
  Radiology: "Radiology",
  Radiographics: "RadioGraphics",
  "AJR Am J Roentgenol": "AJR",
  "Eur Radiol": "European Radiology",
  "Insights Imaging": "Insights into Imaging",
  "AJNR Am J Neuroradiol": "AJNR",
  "Radiol Clin North Am": "Radiologic Clinics",
  "Radiol Bras": "Radiologia Brasileira",
};

const TEMAS: [string, RegExp][] = [
  ["Mama", /\b(breast|mammogra\w*|tomosynthesis|bi-?rads)\b/i],
  ["Tórax", /\b(lungs?|pulmonary|chest|thora\w+|pleura\w*|mediastin\w*|pneumon\w+|lung-?rads)\b/i],
  ["Cardiovascular", /\b(cardi\w+|coronary|myocard\w+|heart|aort\w+|vascular|angiograph\w+|arter\w+|venous)\b/i],
  ["Neuro", /\b(brain|cerebr\w+|intracranial|neuro(?!endocrin|blastom)\w*|stroke|gliom\w+|glioblastoma|mening\w+|multiple sclerosis|alzheimer\w*|white matter)\b/i],
  ["Cabeça e pescoço", /\b(head and neck|thyroid|ti-?rads|sinonasal|temporal bone|orbit\w*|laryn\w+|parotid|salivary)\b/i],
  ["Abdome", /\b(abdom\w+|liver|hepat\w+|li-?rads|pancrea\w+|bil(?:e|iary)|bowel|colon\w*|rect(?:al|um)|gastr\w+|splen\w+|crohn\w*)\b/i],
  ["Urinário e pelve", /\b(renal|kidney|bladder|urinary|adrenal|prostat\w+|pi-?rads|pelvi\w+|ovar\w+|o-?rads|uter\w+|endometri\w+|cervical cancer)\b/i],
  ["Musculoesquelético", /\b(musculoskeletal|bones?|joints?|knee|shoulder|hip|spin(?:e|al)|muscle\w*|tendon\w*|cartilage|fractur\w+|osteo\w+|sarcom\w+)\b/i],
  ["Pediatria", /\b(p(?:a)?ediatric\w*|child\w*|infan\w+|neonat\w+|fetal|fetus)\b/i],
  ["Intervenção", /\b(interventional|embolization|ablation|biops\w+|drainage|percutaneous)\b/i],
  ["IA", /\b(artificial intelligence|deep learning|machine learning|neural networks?|large language models?|LLMs?|radiomics?|AI)\b/i],
];

const DA_NEURORRADIOLOGIA = ["Neuro", "Cabeça e pescoço", "Musculoesquelético"];

const TIPOS: [string, string][] = [
  ["Practice Guideline", "Diretriz"],
  ["Guideline", "Diretriz"],
  ["Consensus Statement", "Consenso"],
  ["Meta-Analysis", "Metanálise"],
  ["Systematic Review", "Revisão sistemática"],
  ["Randomized Controlled Trial", "Ensaio randomizado"],
  ["Review", "Revisão"],
  ["Case Reports", "Relato de caso"],
];

const LISTAS = new Set(["PubmedArticle", "AbstractText", "PublicationType", "Keyword", "ELocationID", "PubMedPubDate", "KeywordList"]);

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@",
  parseTagValue: false,
  processEntities: false,
  // Título e resumo podem ter <i>, <sup> e fórmulas no meio do texto.
  stopNodes: ["*.ArticleTitle", "*.VernacularTitle", "*.AbstractText", "*.Keyword"],
  isArray: (nome) => LISTAS.has(nome),
});

const ENTIDADES: Record<string, string> = { lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", amp: "&" };

function textoDe(no: any): string {
  const bruto = typeof no === "string" ? no : (no?.["#text"] ?? "");
  return String(bruto)
    .replace(/<[^>]+>/g, "")
    .replace(/&(#x[0-9a-f]+|#\d+|lt|gt|quot|apos|nbsp|amp);/gi, (_, e: string) => {
      if (e[0] !== "#") return ENTIDADES[e.toLowerCase()];
      const codigo = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return codigo <= 0x10ffff ? String.fromCodePoint(codigo) : "";
    })
    .replace(/\s+/g, " ")
    .trim();
}

function encurtar(texto: string, limite = 320): string {
  if (texto.length <= limite) return texto;
  return texto.slice(0, texto.lastIndexOf(" ", limite)).replace(/[\s,;:.]+$/, "") + "…";
}

const MESES = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

function dataDe(no: any): string | null {
  const ano = textoDe(no?.Year);
  const mesBruto = textoDe(no?.Month);
  const mes = /^\d+$/.test(mesBruto) ? Number(mesBruto) : MESES.indexOf(mesBruto.slice(0, 3).toLowerCase()) + 1;
  const dia = Number(textoDe(no?.Day)) || 1;
  if (!/^\d{4}$/.test(ano) || mes < 1 || mes > 12) return null;
  return `${ano}-${String(mes).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;
}

function resumoDe(partes: any[]): { trecho: string; conclusao: boolean } {
  const ehConclusao = (p: any) => /conclusion/i.test(`${p?.["@Label"] ?? ""} ${p?.["@NlmCategory"] ?? ""}`);
  const conclusao = partes.find(ehConclusao);
  if (conclusao) return { trecho: encurtar(textoDe(conclusao)), conclusao: true };

  const texto = partes.map(textoDe).join(" ");
  // Algumas revistas mandam o resumo num bloco só, com "Conclusion" no meio do texto.
  const noTexto = texto.match(/\bConclusions?\b:?\s+(?=[A-Z])(.{40,})$/);
  if (noTexto) return { trecho: encurtar(noTexto[1]), conclusao: true };
  return { trecho: encurtar(texto), conclusao: false };
}

export function lerArtigos(xml: string, hoje = new Date().toISOString().slice(0, 10)): Artigo[] {
  const itens: any[] = parser.parse(xml)?.PubmedArticleSet?.PubmedArticle ?? [];

  return itens.flatMap((item) => {
    const citacao = item?.MedlineCitation;
    const artigo = citacao?.Article;
    const id = textoDe(citacao?.PMID);
    const titulo = textoDe(artigo?.ArticleTitle).replace(/^\[(.+)\]\.?$/, "$1").replace(/\.$/, "");
    if (!id || !titulo) return [];

    const entrada = (item?.PubmedData?.History?.PubMedPubDate ?? []).find((d: any) => d?.["@PubStatus"] === "entrez");
    const publicada = dataDe([artigo?.ArticleDate].flat()[0]);
    const data = (publicada && publicada <= hoje ? publicada : null) ?? dataDe(entrada);
    if (!data) return [];

    const revistaPubmed = textoDe(citacao?.MedlineJournalInfo?.MedlineTA);
    const palavras = (citacao?.KeywordList ?? []).flatMap((l: any) => l?.Keyword ?? []).map(textoDe).join("; ");
    const tipos: string[] = (artigo?.PublicationTypeList?.PublicationType ?? []).map(textoDe);
    const doi = (artigo?.ELocationID ?? []).find((e: any) => e?.["@EIdType"] === "doi");
    const temas = TEMAS.filter(([, re]) => re.test(`${titulo}; ${palavras}`)).map(([nome]) => nome);
    // Na revista de neurorradiologia, "venous sinus" ou "embolization" se referem ao sistema nervoso.
    if (revistaPubmed === "AJNR Am J Neuroradiol" && !temas.some((t) => DA_NEURORRADIOLOGIA.includes(t))) temas.unshift("Neuro");
    const pubmed = `https://pubmed.ncbi.nlm.nih.gov/${id}/`;

    return [
      {
        id,
        titulo,
        ...resumoDe(artigo?.Abstract?.AbstractText ?? []),
        revista: REVISTAS[revistaPubmed] ?? revistaPubmed,
        temas,
        tipo: TIPOS.find(([nome]) => tipos.includes(nome))?.[1] ?? null,
        data,
        link: doi ? `https://doi.org/${encodeURI(textoDe(doi))}` : pubmed,
        pubmed,
      },
    ];
  });
}
