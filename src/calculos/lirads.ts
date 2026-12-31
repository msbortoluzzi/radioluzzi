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

  const { aphe, washout, capsula, crescimento } = e
  const outro = washout || capsula || crescimento
  if (s < 10) return ["LR-3", "Lesão <10 mm em fígado de risco.", "Imagem em 3–6 meses."]
  if (s < 20) {
    if (aphe && washout && (capsula || crescimento)) return ["LR-5", "10–19 mm com APHE + washout + cápsula/threshold growth.", "Tratar como HCC (multidisciplinar)."]
    if (aphe && outro) return ["LR-4", "APHE + um maior adicional em 10–19 mm.", "Curto seguimento ou biópsia."]
    if (aphe) return ["LR-3", "APHE isolado em 10–19 mm.", "Imagem em 3–6 meses."]
    return ["LR-3", "Sem APHE em 10–19 mm.", "Imagem em 3–6 meses."]
  }
  if (aphe && outro) return ["LR-5", "≥20 mm com APHE + washout/cápsula/threshold growth.", "Tratar como HCC (multidisciplinar)."]
  if (aphe) return ["LR-4", "≥20 mm com APHE isolado.", "Biópsia ou seguimento curto."]
  return ["LR-3", "≥20 mm sem APHE.", "Imagem em curto prazo; considerar avaliação adicional."]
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
