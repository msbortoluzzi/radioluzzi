import type { StaticImageData } from "next/image";
import type { Artigo } from "@/lib/artigo";
import abdome from "@/imagens/abdome.webp";
import cabeca from "@/imagens/cabeca.webp";
import cerebro from "@/imagens/cerebro.webp";
import coluna from "@/imagens/coluna.webp";
import coracao from "@/imagens/coracao.webp";
import gineco from "@/imagens/gineco.webp";
import mama from "@/imagens/mama.webp";
import rins from "@/imagens/rins.webp";
import torax from "@/imagens/torax.webp";
import trauma from "@/imagens/trauma.webp";
import vasos from "@/imagens/vasos.webp";

export const ORGAO_DA_AREA: Record<string, StaticImageData> = {
  Mama: mama,
  "Tórax": torax,
  "Cabeça e pescoço": cabeca,
  Abdome: abdome,
  Urologia: rins,
  Ginecologia: gineco,
  Trauma: trauma,
  Contraste: vasos,
  "Medidas gerais": coluna,
};

/** Em ordem de preferência: um artigo de aneurisma cerebral é "Cardiovascular" e "Neuro", e fica com o cérebro. */
const ORGAOS_DOS_TEMAS: [string, StaticImageData][] = [
  ["Neuro", cerebro],
  ["Cabeça e pescoço", cabeca],
  ["Mama", mama],
  ["Abdome", abdome],
  ["Urinário e pelve", rins],
  ["Musculoesquelético", coluna],
  ["Tórax", torax],
  ["Cardiovascular", coracao],
  ["Intervenção", vasos],
];

const GINECO = /\b(ovar\w+|o-?rads|uter\w+|endometri\w+|cervical cancer|adnexal)\b/i;

export type Ilustracao = { tema: string; imagem: StaticImageData };

export function ilustracaoDoTema(tema: string): Ilustracao | null {
  const achado = ORGAOS_DOS_TEMAS.find(([nome]) => nome === tema);
  return achado ? { tema, imagem: achado[1] } : null;
}

export function ilustracaoDoArtigo(artigo: Artigo): Ilustracao | null {
  const achado = ORGAOS_DOS_TEMAS.find(([nome]) => artigo.temas.includes(nome));
  if (!achado) return null;
  const [tema, imagem] = achado;
  return { tema, imagem: tema === "Urinário e pelve" && GINECO.test(artigo.titulo) ? gineco : imagem };
}
