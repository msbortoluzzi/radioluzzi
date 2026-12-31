import { completo, incompleto, type Resultado } from "./base.ts"

type Grau = [grau: string, detalhe: string, conduta: string]

const fechar = (partes: string[], grau: Grau | null): Resultado =>
  grau
    ? completo([grau[0], grau[1], `Conduta: ${grau[2]}`], `${partes.join("; ")}. ${grau[0]}. ${grau[1]} Conduta: ${grau[2]}`)
    : incompleto(["ao menos um achado"])

/** "subcapsular>50/roto" vira "subcapsular >50% ou roto". */
const lerHematoma = (h: string) =>
  h.replace(/([<>]?\d+(?:-\d+)?)/, ` $1${h.startsWith("sub") ? "%" : " cm"}`).replace("-", "–").replace(/\/(rupto|roto)/, " ou roto")

export type EntradaBaco = {
  hematoma: "nenhum" | "subcapsular<10" | "subcapsular10-50" | "subcapsular>50/rupto" | "intraparenquimatoso<5" | "intraparenquimatoso>5"
  hematomaExpansivo: boolean
  laceracao: "nenhuma" | "<1" | "1-3" | ">3"
  sangramento: "nao" | "contido" | "peritonio"
  segmentar: boolean
  hilar: boolean
  destroco: boolean
}

export function aastBaco(e: EntradaBaco): Resultado {
  const { hematoma, laceracao } = e
  // "Expansivo" só vale com hematoma marcado (o campo some da tela sem ele).
  const expansivo = hematoma !== "nenhum" && e.hematomaExpansivo
  let g: Grau | null = null
  if (e.hilar || e.destroco || e.sangramento === "peritonio") {
    g = [
      "AAST V",
      e.destroco ? "Baço destroçado / fragmentado." : e.hilar ? "Lesão hilar com devascularização." : "Lesão vascular com sangramento ativo para o peritônio.",
      "Trauma grave: considerar esplenectomia ou manejo intervencionista urgente.",
    ]
  } else if (e.segmentar || e.sangramento === "contido") {
    g = [
      "AAST IV",
      e.segmentar ? "Laceração de vasos segmentares ou hilares com >25% de desvascularização." : "Lesão vascular ou sangramento ativo contido na cápsula.",
      "Avaliação com IR/cirurgia; manejo conforme hemodinâmica.",
    ]
  } else if (hematoma === "subcapsular>50/rupto" || expansivo || hematoma === "intraparenquimatoso>5" || laceracao === ">3") {
    g = ["AAST III", "Hematoma subcapsular >50%/rupto ou intraparenquimatoso >5 cm ou expansivo; laceração >3 cm.", "Manejo não operatório se estável; considerar embolização/TC de controle."]
  } else if (laceracao === "1-3" || hematoma === "subcapsular10-50" || hematoma === "intraparenquimatoso<5") {
    g = ["AAST II", "Laceração 1–3 cm de profundidade; hematoma subcapsular 10–50% ou intraparenquimatoso <5 cm.", "Manejo conservador com observação."]
  } else if (laceracao === "<1" || hematoma === "subcapsular<10") {
    g = ["AAST I", "Laceração capsular <1 cm ou hematoma subcapsular <10% sem expansão.", "Observação; sem intervenção."]
  }
  const partes: string[] = []
  if (hematoma !== "nenhum") partes.push(`hematoma ${lerHematoma(hematoma)}${expansivo ? " expansivo" : ""}`)
  if (laceracao !== "nenhuma") partes.push(`laceração ${laceracao} cm`)
  if (e.sangramento !== "nao") partes.push(e.sangramento === "contido" ? "lesão vascular ou sangramento contido na cápsula" : "sangramento ativo para o peritônio")
  if (e.segmentar) partes.push("desvascularização >25%")
  if (e.hilar) partes.push("lesão hilar")
  if (e.destroco) partes.push("baço destroçado")
  return fechar(partes, g)
}

export type EntradaFigado = {
  hematoma: "nenhum" | "subcapsular<10" | "subcapsular10-50" | "subcapsular>50/roto" | "intraparenquimatoso<10" | "intraparenquimatoso>10"
  laceracao: "nenhuma" | "<1" | "1-3" | ">3"
  sangramento: "nao" | "contido" | "peritonio"
  disrupcao: "nenhuma" | "25-75" | ">75"
  venosa: boolean
}

export function aastFigado(e: EntradaFigado): Resultado {
  const { hematoma, laceracao, disrupcao, sangramento } = e
  let g: Grau | null = null
  if (disrupcao === ">75" || e.venosa) {
    g = ["AAST V", e.venosa ? "Lesão venosa justa-hepática (cava retro-hepática ou veias hepáticas centrais)." : "Disrupção de >75% de um lobo.", "Trauma grave: equipe multidisciplinar, possível cirurgia/IR emergente."]
  } else if (disrupcao === "25-75" || sangramento === "peritonio") {
    g = ["AAST IV", disrupcao === "25-75" ? "Disrupção parenquimatosa de 25–75% de um lobo." : "Sangramento ativo que ultrapassa o parênquima para o peritônio.", "Avaliação especializada; considerar IR conforme hemodinâmica."]
  } else if (laceracao === ">3" || sangramento === "contido" || hematoma === "subcapsular>50/roto" || hematoma === "intraparenquimatoso>10") {
    g = ["AAST III", "Laceração >3 cm, hematoma subcapsular >50% ou roto, intraparenquimatoso >10 cm, ou sangramento contido no parênquima.", "Manejo conservador se estável; TC/IR se sangramento."]
  } else if (laceracao === "1-3" || hematoma === "subcapsular10-50" || hematoma === "intraparenquimatoso<10") {
    g = ["AAST II", "Laceração 1–3 cm, hematoma subcapsular 10–50% ou intraparenquimatoso <10 cm.", "Conservador; observação/TC conforme protocolo."]
  } else if (laceracao === "<1" || hematoma === "subcapsular<10") {
    g = ["AAST I", "Laceração <1 cm ou hematoma subcapsular <10%.", "Observação; sem intervenção."]
  }
  const partes: string[] = []
  if (hematoma !== "nenhum") partes.push(`hematoma ${lerHematoma(hematoma)}`)
  if (laceracao !== "nenhuma") partes.push(`laceração ${laceracao} cm`)
  if (sangramento !== "nao") partes.push(sangramento === "contido" ? "lesão vascular ou sangramento contido no parênquima" : "sangramento ativo para o peritônio")
  if (disrupcao !== "nenhuma") partes.push(`disrupção de ${disrupcao}% do lobo`)
  if (e.venosa) partes.push("lesão venosa justa-hepática")
  return fechar(partes, g)
}

export type EntradaRim = {
  hematoma: "nenhum" | "subcapsular" | "perirrenal"
  laceracao: "nenhuma" | "<=1" | ">1"
  sangramento: "nao" | "contido" | "alem"
  coletor: boolean
  segmentar: boolean
  hilar: boolean
  destroco: boolean
}

export function aastRim(e: EntradaRim): Resultado {
  const { hematoma, laceracao, sangramento } = e
  let g: Grau | null = null
  if (e.destroco || e.hilar) {
    g = ["AAST V", e.destroco ? "Rim destroçado." : "Lesão hilar com devascularização.", "Avaliação urológica urgente; considerar abordagem cirúrgica/intervencionista."]
  } else if (e.segmentar || e.coletor || sangramento === "alem") {
    g = [
      "AAST IV",
      e.segmentar ? "Infarto segmentar / lesão vascular segmentar." : e.coletor ? "Lesão do sistema coletor com extravasamento urinário." : "Sangramento ativo além da fáscia de Gerota.",
      "Tratamento conservador vs. intervenção; urologia/IR.",
    ]
  } else if (laceracao === ">1" || sangramento === "contido") {
    g = ["AAST III", sangramento === "contido" ? "Lesão vascular ou sangramento contido na fáscia de Gerota." : "Laceração >1 cm, sem lesão do sistema coletor.", "Manejo conservador com vigilância; urologia/IR conforme hemodinâmica."]
  } else if (laceracao === "<=1" || hematoma === "perirrenal") {
    g = ["AAST II", laceracao === "<=1" ? "Laceração ≤1 cm, sem extravasamento urinário." : "Hematoma perirrenal confinado à fáscia de Gerota.", "Conservador; TC de controle se dúvida clínica."]
  } else if (hematoma === "subcapsular") {
    g = ["AAST I", "Hematoma subcapsular ou contusão, sem laceração.", "Sem intervenção; observação clínica."]
  }
  const partes: string[] = []
  if (hematoma !== "nenhum") partes.push(`hematoma ${lerHematoma(hematoma)}`)
  if (laceracao !== "nenhuma") partes.push(`laceração ${laceracao === ">1" ? ">1" : "≤1"} cm`)
  if (sangramento !== "nao") partes.push(sangramento === "contido" ? "lesão vascular ou sangramento contido na fáscia de Gerota" : "sangramento ativo além da fáscia de Gerota")
  if (e.coletor) partes.push("lesão do sistema coletor")
  if (e.segmentar) partes.push("lesão/infarto segmentar")
  if (e.hilar) partes.push("lesão hilar")
  if (e.destroco) partes.push("rim destroçado")
  return fechar(partes, g)
}
