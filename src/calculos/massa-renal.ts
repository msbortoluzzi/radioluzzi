import { completo, incompleto, listar, numero, positivo, type Resultado } from "./base.ts"

export type EntradaMassaRenal = {
  tipo: "" | "cisto" | "solido" | "gordura" | "indeterminado"
  realce: "" | "sim" | "nao"
  homogenea: "" | "sim" | "nao"
  uh: string
  fase: "" | "sem" | "com"
  tamanho: string
  sintomas: boolean
  trombose: boolean
  metastatico: boolean
}

type Plano = [string, string] | { faltam: string[] }
const BOSNIAK = "Classificar pelo Bosniak: I e II sem seguimento; IIF com seguimento de pelo menos 5 anos; III e IV para urologia."
const CARACTERIZAR: Plano = ["Indeterminada", "Caracterizar com RM ou TC sem e com contraste (RM de preferência se <1,5 cm)."]

/** ACR 2018 (Herts e cols.). */
function planejar(e: EntradaMassaRenal, s: number | null, uh: number | null): Plano {
  if (e.metastatico) return ["Contexto oncológico", "Seguimento/estadiamento conforme oncologia (não segue o ACR de achado incidental)."]
  if (e.trombose) return ["Achado suspeito", "Encaminhar urologia/oncologia; estadiar."]

  if (e.tipo === "cisto") {
    if (!e.realce) return { faltam: ["realce"] }
    return e.realce === "sim" ? ["Massa cística com realce", BOSNIAK] : ["Cisto simples", "Sem seguimento."]
  }
  if (e.tipo === "gordura") {
    if (e.sintomas) return ["Angiomiolipoma provável, sintomático ou em crescimento rápido", "Encaminhar à urologia."]
    if (s === null) return { faltam: ["maior diâmetro (cm)"] }
    return s < 4
      ? ["Angiomiolipoma provável <4 cm", "Sem seguimento por imagem se assintomático. Se também houver calcificação, fazer TC ou RM sem e com contraste."]
      : ["Angiomiolipoma provável ≥4 cm", "Encaminhar para avaliar tratamento profilático."]
  }
  if (e.tipo === "solido") {
    if (s === null) return { faltam: ["maior diâmetro (cm)"] }
    if (s < 1) return ["Sólida <1 cm", "RM ou TC semestral e depois anual; encaminhar se passar de 1 cm."]
    if (s <= 4) return ["Sólida 1–4 cm", "Encaminhar à urologia; considerar biópsia."]
    return ["Sólida >4 cm", "Encaminhar para tratamento; biópsia em geral só se houver comorbidade importante."]
  }

  // Ainda não caracterizada: decide por homogeneidade e atenuação.
  if (!e.homogenea) return { faltam: ["homogeneidade"] }
  if (e.homogenea === "nao") return CARACTERIZAR
  if (uh === null || !e.fase) return { faltam: listar([[uh === null, "atenuação (UH)"], [!e.fase, "fase da medida"]]) }
  if (uh < -10) return ["Atenuação de gordura", "Avaliar como lesão com gordura macroscópica (angiomiolipoma)."]
  if (uh <= 20) return ["Cisto simples", "Sem seguimento."]
  if (uh >= 70 && e.fase === "sem") return ["Cisto hiperdenso, Bosniak II", "Sem seguimento."]
  return CARACTERIZAR
}

export function massaRenal(e: EntradaMassaRenal): Resultado {
  if (!e.tipo) return incompleto(["tipo da lesão"])
  const s = positivo(e.tamanho)
  const uh = numero(e.uh)
  const plano = planejar(e, s, uh)
  if ("faltam" in plano) return incompleto(plano.faltam)
  const [cat, conduta] = plano
  const indet = e.tipo === "indeterminado"
  const achados = [
    `Massa renal incidental${s === null ? "" : ` de ${s.toFixed(1)} cm`}`,
    { cisto: "cística", solido: "sólida", gordura: "com gordura macroscópica", indeterminado: "" }[e.tipo],
    e.tipo === "cisto" && e.realce ? (e.realce === "sim" ? "com realce" : "sem realce") : "",
    indet && e.homogenea ? (e.homogenea === "sim" ? "homogênea" : "heterogênea") : "",
    indet && e.homogenea === "sim" && uh !== null && e.fase ? `${uh} UH ${e.fase === "sem" ? "sem" : "com"} contraste` : "",
    e.trombose ? "com trombo em veia renal/VCI" : "",
    e.metastatico ? "em paciente oncológico" : "",
  ].filter(Boolean).join(", ")
  return completo([cat, `Conduta: ${conduta}`], `${achados}. ${cat}. Conduta: ${conduta}`)
}
