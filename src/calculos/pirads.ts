import { completo, incompleto, listar, numero, positivo, type Resultado } from "./base.ts"

export type EntradaPirads = {
  zona: "" | "periferica" | "transicional"
  t2: string
  dwi: string
  dce: boolean
  tamanho: string
  local: string
}

export function pirads(e: EntradaPirads): Resultado {
  const t2 = numero(e.t2)
  const dwi = numero(e.dwi)
  const s = positivo(e.tamanho)
  if (!e.zona || t2 === null || dwi === null) {
    return incompleto(listar([[!e.zona, "zona"], [t2 === null, "escore T2"], [dwi === null, "escore DWI/ADC"]]))
  }

  // PI-RADS v2.1: DWI domina na zona periférica e T2 na transicional.
  const periferica = e.zona === "periferica"
  const dominante = periferica ? dwi : t2
  let cat = dominante
  if (periferica && dwi === 3 && e.dce) cat = 4
  if (!periferica && t2 === 2 && dwi >= 4) cat = 3
  if (!periferica && t2 === 3 && dwi === 5) cat = 4
  if (dominante === 4) {
    // 15 mm separa o escore 4 do 5 na sequência dominante. Não vale para quem chegou a 4 por DCE ou DWI.
    if (s === null) return incompleto(["tamanho (mm), que decide entre PI-RADS 4 e 5"])
    if (s >= 15) cat = 5
  }

  const conduta =
    cat <= 2
      ? "Provavelmente benigno. Seguir protocolo clínico/histórico."
      : cat === 3
        ? "Indeterminado. Considerar seguimento curto ou biópsia conforme risco."
        : "Suspeito para câncer. Considerar biópsia direcionada / fusão."
  const zonaTxt = e.zona === "periferica" ? "zona periférica" : "zona transicional"
  const localTxt = e.local.trim() ? ` (${e.local.trim()})` : ""
  const tamTxt = s === null ? "" : `, ${s.toFixed(1)} mm`
  const dceTxt = e.dce ? "DCE focal positivo" : "DCE negativo/indeterminado"
  return completo(
    [`PI-RADS ${cat}`, conduta],
    `Lesão em ${zonaTxt}${localTxt}${tamTxt}. T2=${t2}, DWI/ADC=${dwi}, ${dceTxt}. PI-RADS ${cat}. ${conduta}`,
  )
}
