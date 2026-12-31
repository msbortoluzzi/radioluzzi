import { completo, incompleto, type Resultado } from "./base.ts"

type Grau = [grau: string, detalhe: string, conduta: string]

const fechar = (partes: string[], grau: Grau | null): Resultado =>
  grau
    ? completo([grau[0], grau[1], `Conduta: ${grau[2]}`], `${partes.join("; ")}. ${grau[0]}. ${grau[1]} Conduta: ${grau[2]}`)
    : incompleto(["ao menos um achado"])

export type EntradaBaco = {
  hematoma: "nenhum" | "subcapsular<10" | "subcapsular10-50" | "subcapsular>50/rupto" | "intraparenquimatoso<5" | "intraparenquimatoso>5"
  hematomaExpansivo: boolean
  laceracao: "nenhuma" | "<1" | "1-3" | ">3"
  extravasamento: boolean
  segmentar: boolean
  hilar: boolean
  destroco: boolean
}

export function aastBaco(e: EntradaBaco): Resultado {
  const { hematoma, laceracao } = e
  // "Expansivo" só vale com hematoma marcado (o campo some da tela sem ele).
  const expansivo = hematoma !== "nenhum" && e.hematomaExpansivo
  let g: Grau | null = null
  if (e.hilar || e.destroco) {
    g = ["AAST V", e.destroco ? "Baço destroçado / fragmentado." : "Lesão hilar com devascularização.", "Trauma grave: considerar esplenectomia ou manejo intervencionista urgente."]
  } else if (e.segmentar) {
    g = ["AAST IV", "Lesão vascular segmentar com infarto devascularizado.", "Avaliação com IR/cirurgia; manejo conforme hemodinâmica."]
  } else if (e.extravasamento || hematoma === "subcapsular>50/rupto" || expansivo || hematoma === "intraparenquimatoso>5" || laceracao === ">3") {
    g = ["AAST III", "Hematoma subcapsular >50%/rupto ou intraparenquimatoso >5 cm ou expansivo; laceração >3 cm.", "Manejo não operatório se estável; considerar embolização/TC de controle."]
  } else if (laceracao === "1-3" || hematoma === "subcapsular10-50" || hematoma === "intraparenquimatoso<5") {
    g = ["AAST II", "Laceração 1–3 cm de profundidade; hematoma subcapsular 10–50% ou intraparenquimatoso <5 cm.", "Manejo conservador com observação."]
  } else if (laceracao === "<1" || hematoma === "subcapsular<10") {
    g = ["AAST I", "Laceração capsular <1 cm ou hematoma subcapsular <10% sem expansão.", "Observação; sem intervenção."]
  }
  const partes: string[] = []
  if (hematoma !== "nenhum") partes.push(`hematoma ${hematoma}${expansivo ? " expansivo" : ""}`)
  if (laceracao !== "nenhuma") partes.push(`laceração ${laceracao} cm`)
  if (e.extravasamento) partes.push("extravasamento ativo")
  if (e.segmentar) partes.push("lesão vascular segmentar / infarto")
  if (e.hilar) partes.push("lesão hilar")
  if (e.destroco) partes.push("baço destroçado")
  return fechar(partes, g)
}

export type EntradaFigado = {
  hematoma: "nenhum" | "subcapsular<10" | "subcapsular10-50" | "subcapsular>50/expansivo" | "intraparenquimatoso"
  laceracao: "nenhuma" | "<1" | "1-3" | ">3"
  extravasamento: boolean
  disrupcao: "nenhuma" | "25-75" | ">75" | "avulsao"
  lesaoVascular: boolean
}

export function aastFigado(e: EntradaFigado): Resultado {
  const { hematoma, laceracao, disrupcao } = e
  let g: Grau | null = null
  if (disrupcao === "avulsao" || disrupcao === ">75" || e.lesaoVascular) {
    g = ["AAST V/VI", disrupcao === "avulsao" ? "Avulsão hepática / desvascularização maciça." : "Disrupção >75% ou lesão vascular/hilar.", "Trauma grave: equipe multidisciplinar, possível cirurgia/IR emergente."]
  } else if (disrupcao === "25-75") {
    g = ["AAST IV", "Disrupção parenquimatosa envolvendo 25–75% de um lobo ou >1 segmento dentro de um lobo.", "Avaliação especializada; manejo não operatório com vigilância, considerar IR."]
  } else if (laceracao === ">3" || e.extravasamento || hematoma === "subcapsular>50/expansivo") {
    g = ["AAST III", "Laceração >3 cm de profundidade ou hematoma subcapsular >50%/expansivo.", "Manejo conservador se estável; TC/IR se sangramento."]
  } else if (laceracao === "1-3" || hematoma === "subcapsular10-50" || hematoma === "intraparenquimatoso") {
    g = ["AAST II", "Laceração 1–3 cm ou hematoma subcapsular 10–50% ou intraparenquimatoso 1–10 cm.", "Conservador; observação/TC conforme protocolo."]
  } else if (laceracao === "<1" || hematoma === "subcapsular<10") {
    g = ["AAST I", "Laceração superficial <1 cm ou hematoma subcapsular <10% sem expansão.", "Observação; sem intervenção."]
  }
  const partes: string[] = []
  if (hematoma !== "nenhum") partes.push(`hematoma ${hematoma}`)
  if (laceracao !== "nenhuma") partes.push(`laceração ${laceracao} cm`)
  if (e.extravasamento) partes.push("extravasamento ativo")
  if (disrupcao !== "nenhuma") partes.push(`disrupção ${disrupcao}`)
  if (e.lesaoVascular) partes.push("lesão vascular/hilar")
  return fechar(partes, g)
}

export type EntradaRim = {
  hematoma: "nenhum" | "subcapsular" | "perirrenal"
  hematomaExpansivo: boolean
  laceracao: boolean
  profundidade: "" | "<1" | "1-10" | ">10"
  extravasamento: boolean
  coletor: boolean
  segmentar: boolean
  hilar: boolean
  destroco: boolean
}

export function aastRim(e: EntradaRim): Resultado {
  const { hematoma, profundidade } = e
  const expansivo = hematoma !== "nenhum" && e.hematomaExpansivo
  // A profundidade só decide o grau quando nada mais grave está marcado.
  const grave = e.destroco || e.hilar || e.segmentar || e.coletor || e.extravasamento
  if (e.laceracao && !profundidade && !grave) return incompleto(["profundidade da laceração"])
  let g: Grau | null = null
  if (e.destroco || e.hilar) {
    g = ["AAST V", "Rim destroçado ou lesão hilar com devascularização.", "Avaliação urológica urgente; considerar abordagem cirúrgica/intervencionista."]
  } else if (e.segmentar || e.coletor) {
    g = ["AAST IV", e.segmentar ? "Infarto segmentar / lesão vascular segmentar." : "Laceração com extravasamento do sistema coletor.", "Tratamento conservador vs. intervenção; urologia/IR."]
  } else if (e.laceracao && e.extravasamento) {
    g = ["AAST IV", "Laceração com extravasamento ativo.", "Avaliar embolização / tratamento cirúrgico conforme hemodinâmica."]
  } else if (e.laceracao && profundidade !== "<1") {
    g = ["AAST III", "Laceração cortical >1 cm sem extravasamento.", profundidade === ">10" ? "Manejo conservador com vigilância; TC de controle conforme protocolo." : "Manejo conservador; urologia."]
  } else if (e.laceracao) {
    g = ["AAST II", "Laceração cortical <1 cm, sem extravasamento.", "Conservador; TC controle se sintomas/instabilidade."]
  } else if (hematoma === "perirrenal" || expansivo) {
    g = ["AAST II", "Hematoma perirrenal confinado (não expansivo).", "Conservador; TC controle se dúvida clínica."]
  } else if (hematoma === "subcapsular") {
    g = ["AAST I", "Hematoma subcapsular não expansivo ou contusão.", "Sem intervenção; observação clínica."]
  }
  const partes: string[] = []
  if (hematoma !== "nenhum") partes.push(`hematoma ${hematoma}${expansivo ? " expansivo" : ""}`)
  if (e.laceracao) partes.push(`laceração${profundidade ? ` (${profundidade} cm)` : ""}${e.extravasamento ? " com extravasamento" : ""}`)
  if (e.coletor) partes.push("lesão do sistema coletor")
  if (e.segmentar) partes.push("lesão/infarto segmentar")
  if (e.hilar) partes.push("lesão hilar")
  if (e.destroco) partes.push("rim destroçado")
  return fechar(partes, g)
}
