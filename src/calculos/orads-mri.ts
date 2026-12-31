import { completo, incompleto, listar, numero, positivo, type Resultado } from "./base.ts"

export type EntradaOradsMri = {
  morf: "" | "cisto_simples" | "hemorragico" | "endometrioma" | "solido_enh" | "mural"
  restricao: boolean
  tic: string
  tamanho: string
  papilas: string
  muralEnh: boolean
}

const NOMES = {
  cisto_simples: "cisto simples",
  hemorragico: "cisto hemorrágico",
  endometrioma: "endometrioma",
  solido_enh: "lesão sólida com realce",
  mural: "cisto com realce mural",
}

export function oradsMri(e: EntradaOradsMri): Resultado {
  if (!e.morf) return incompleto(["morfologia / realce"])
  const s = positivo(e.tamanho)
  const tamTxt = s === null ? "" : `, ${s.toFixed(1)} cm`
  const fechar = (cat: string, detalhe: string, conduta: string, achados = "") =>
    completo([cat, detalhe, `Conduta: ${conduta}`], `Massa anexial: ${NOMES[e.morf as keyof typeof NOMES]}${tamTxt}${achados}. ${cat}. ${detalhe} Conduta: ${conduta}`)

  // Benignos clássicos: a categoria não usa curva nem papilas.
  if (e.morf === "cisto_simples") return fechar("O-RADS MRI 2", "Cisto simples sem realce.", "Seguimento de rotina.")
  if (e.morf === "hemorragico") return fechar("O-RADS MRI 2", "Cisto hemorrágico típico (T1 alto, sem realce sólido).", "Seguimento de rotina.")
  if (e.morf === "endometrioma") return fechar("O-RADS MRI 3", "Endometrioma típico (T1 alto, T2 shading).", "Seguimento ou avaliação ginecológica.")

  const papilas = numero(e.papilas)
  const semPapilas = papilas === null || papilas < 0
  if (!e.tic || semPapilas) return incompleto(listar([[!e.tic, "curva TIC"], [semPapilas, "número de papilas (0 se não houver)"]]))

  const achados = [
    "",
    papilas > 0 ? `${papilas} papila(s)` : "sem papilas",
    e.restricao ? "restrição à difusão" : "sem restrição marcada",
    e.muralEnh || e.morf === "mural" ? "realce mural focal" : "sem realce mural",
    `TIC tipo ${e.tic}`,
  ].join(", ")
  const alto =
    (e.restricao && (e.tic === "3" || papilas >= 3 || e.muralEnh)) ||
    (e.morf === "solido_enh" && (e.tic === "3" || e.restricao))
  return alto
    ? fechar("O-RADS MRI 5", "Sólido realçando + restrição/TIC3/papilas numerosas.", "Encaminhar gineco oncológica / cirurgia.", achados)
    : fechar("O-RADS MRI 4", "Realce sólido/mural ou restrição/TIC3 sem critérios francos de alto risco.", "Avaliação especializada; considerar cirurgia.", achados)
}
