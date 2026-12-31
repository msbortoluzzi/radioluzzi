import { listar } from "./base.ts"

export type BiradsCat = "0" | "2" | "3" | "4" | "4A" | "4B" | "4C" | "5" | ""

export type AchadoMama = {
  tipo: "nódulo" | "cisto"
  mama: string
  hora: string
  medidas: string[]
  distPele: string
  distPapila: string
  forma: string
  orientacao: string
  margens: string[]
  ecogenicidade: string
  acustica: string
  calcificacoes: string
  observacao: string
  birads: BiradsCat
  associados: { lnSus: boolean; distorcao: boolean; espDuctal: boolean }
  axila: { cortical: boolean; hilo: boolean; arredondado: boolean }
  correlacaoMammo: string
  /** Pré-laudo editado à mão. */
  texto?: string
}

export const achadoVazio = (): AchadoMama => ({
  tipo: "nódulo",
  mama: "",
  hora: "",
  medidas: ["", "", ""],
  distPele: "",
  distPapila: "",
  forma: "",
  orientacao: "",
  margens: [],
  ecogenicidade: "",
  acustica: "",
  calcificacoes: "",
  observacao: "",
  birads: "",
  associados: { lnSus: false, distorcao: false, espDuctal: false },
  axila: { cortical: false, hilo: false, arredondado: false },
  correlacaoMammo: "",
})

export function faltamBirads(a: AchadoMama): string[] {
  if (a.tipo === "cisto") return listar([[!a.ecogenicidade, "ecogenicidade"]])
  return listar([
    [!a.forma, "forma"],
    [!a.orientacao, "orientação"],
    [a.margens.length === 0, "margens"],
    [!a.ecogenicidade, "ecogenicidade"],
    [!a.acustica, "efeito acústico"],
    [!a.calcificacoes, "calcificações"],
  ])
}

/** Achado que, sozinho, tira o nódulo do padrão benigno. */
function suspeito(a: AchadoMama): boolean {
  return (
    a.forma === "irregular" ||
    a.orientacao === "não paralela" ||
    a.margens.some((m) => !["circunscritas", "regulares"].includes(m)) ||
    a.ecogenicidade === "complexo" ||
    a.acustica === "atenuação" ||
    a.calcificacoes === "microcalcificações" ||
    (a.observacao === "em crescimento" && a.ecogenicidade !== "anecoico") ||
    Object.values(a.associados).some(Boolean) ||
    Object.values(a.axila).some(Boolean) ||
    a.correlacaoMammo.toLowerCase().includes("suspeita")
  )
}

/**
 * Sem soma de pontos. Padrão benigno típico: 3 (cisto simples: 2). Com achado suspeito: 4, e a
 * subdivisão A/B/C (ou 5) é do radiologista. Fora desses padrões não há sugestão ("").
 */
export function sugerirBirads(a: AchadoMama): BiradsCat {
  if (faltamBirads(a).length) return ""
  if (suspeito(a)) return "4"
  if (a.tipo === "cisto") return a.ecogenicidade === "anecoico" ? "2" : ""
  const tipico =
    a.forma === "oval" &&
    ["isoecogênico", "hipoecoico"].includes(a.ecogenicidade) &&
    (a.acustica.startsWith("sem") || a.acustica === "reforço") &&
    a.calcificacoes === "sem calcificações"
  return tipico ? "3" : ""
}

export function fraseBirads(a: AchadoMama): string {
  if (a.texto?.trim()) return a.texto.trim()

  // Só entra na frase o que foi preenchido.
  const medidas = a.medidas.filter((m) => m.trim())
  const nome = a.tipo === "cisto" ? "Cisto" : ["Nódulo", a.forma, a.orientacao].filter(Boolean).join(" ")
  const local = `na mama${a.mama ? ` ${a.mama}` : ""}${a.hora ? `, eixo ${a.hora}h` : ""}`
  const distancias = listar([[!!a.distPele, `${a.distPele} cm da pele`], [!!a.distPapila, `${a.distPapila} cm da papila`]])
  const partes = [`${nome} ${local}`]
  if (medidas.length) partes.push(`medindo ${medidas.join(" x ")} cm`)
  if (distancias.length) partes.push(`a ${distancias.join(" e ")}`)
  if (a.margens.length) partes.push(`margens ${a.margens.join("/")}`)
  if (a.ecogenicidade) partes.push(a.tipo === "cisto" ? `conteúdo ${a.ecogenicidade}` : `ecogenicidade ${a.ecogenicidade}`)
  if (a.tipo === "nódulo" && a.acustica) partes.push(a.acustica.startsWith("sem") ? a.acustica : `efeito acústico ${a.acustica}`)
  if (a.tipo === "nódulo" && a.calcificacoes) partes.push(a.calcificacoes)

  const associados = listar([[a.associados.lnSus, "linfonodo suspeito"], [a.associados.distorcao, "distorção arquitetural"], [a.associados.espDuctal, "ectasia/espessamento ductal"]])
  const axila = listar([[a.axila.cortical, "linfonodo com cortical espessada"], [a.axila.hilo, "linfonodo sem hilo"], [a.axila.arredondado, "linfonodo arredondado"]])
  const bi = a.birads || sugerirBirads(a)
  return [
    `${partes.join(", ")}.`,
    a.observacao ? `Achado ${a.observacao}.` : "",
    associados.length ? `Achados associados: ${associados.join(", ")}.` : "",
    axila.length ? `Axila: ${axila.join(", ")}.` : "",
    a.correlacaoMammo ? `Correlação mamográfica: ${a.correlacaoMammo}.` : "",
    bi ? `BI-RADS ${bi}.` : "",
  ].filter(Boolean).join(" ")
}
