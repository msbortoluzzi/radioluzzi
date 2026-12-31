import { completo, incompleto, positivo, type Resultado } from "./base.ts"

export type EntradaLirads = {
  tamanho: string
  aphe: boolean
  washout: boolean
  capsula: boolean
  crescimento: boolean
  benigno: boolean
  targetoide: boolean
  tiv: boolean
}

function classificar(e: EntradaLirads, s: number | null): [string, string, string] | null {
  // Situações especiais não dependem do tamanho.
  if (e.benigno) return ["LR-1/2", "Achado inequivocamente benigno (cisto, hemangioma, HNF típica).", "Sem seguimento específico."]
  if (e.tiv) return ["LR-TIV", "Tumor em veia portal/hepática.", "Tratar como doença avançada; estadiar."]
  if (e.targetoide) return ["LR-M", "Realce alvo/restrição marcante sugere malignidade não HCC.", "Considerar biópsia/estadiamento."]
  if (s === null) return null

  // Tabela diagnóstica do LI-RADS v2018: tamanho, APHE e número de critérios maiores adicionais.
  const { aphe, washout, capsula, crescimento } = e
  const n = [washout, capsula, crescimento].filter(Boolean).length
  const faixa = s < 10 ? "<10 mm" : s < 20 ? "10–19 mm" : "≥20 mm"
  const adicionais = n === 0 ? "sem outro critério maior" : n === 1 ? "1 critério maior adicional" : `${n} critérios maiores adicionais`
  const detalhe = `${faixa}, ${aphe ? "com" : "sem"} APHE, ${adicionais}.`

  let cat: "LR-3" | "LR-4" | "LR-5"
  if (!aphe) cat = n >= (s < 20 ? 2 : 1) ? "LR-4" : "LR-3"
  else if (s < 10) cat = n === 0 ? "LR-3" : "LR-4"
  else if (s < 20) cat = n === 0 ? "LR-3" : n === 1 && capsula ? "LR-4" : "LR-5"
  else cat = n === 0 ? "LR-4" : "LR-5"

  const conduta = {
    "LR-3": "Repetir ou complementar a imagem em 3–6 meses.",
    "LR-4": "Discussão multidisciplinar; pode incluir biópsia.",
    "LR-5": "Tratar como HCC (multidisciplinar).",
  }[cat]
  return [cat, detalhe, conduta]
}

export function lirads(e: EntradaLirads): Resultado {
  const s = positivo(e.tamanho)
  const r = classificar(e, s)
  if (!r) return incompleto(["tamanho (mm)"])
  const [cat, detalhe, conduta] = r
  const partes: string[] = []
  if (e.aphe) partes.push("realce arterial não periférico")
  if (e.washout) partes.push("washout portal/tardio não periférico")
  if (e.capsula) partes.push("pseudocápsula tardia")
  if (e.crescimento) partes.push("crescimento limiar")
  const feats = partes.length ? partes.join(", ") : "sem critérios maiores marcantes"
  const tam = s === null ? "" : ` ${s.toFixed(1)} mm`
  return completo(
    [`Categoria: ${cat}`, detalhe, `Conduta: ${conduta}`],
    `Observação hepática${tam}${partes.length ? " com" : ","} ${feats}. Categoria ${cat}. ${detalhe} Conduta: ${conduta}`,
  )
}
