import { listar } from "./base.ts"

export type BiradsCat = "0" | "2" | "3" | "4A" | "4B" | "4C" | "5" | ""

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

/** Cisto anecoico ou complexo é classificado só pela ecogenicidade. */
const cistoDireto = (a: AchadoMama) => a.tipo === "cisto" && /aneco|complexo/.test(a.ecogenicidade)

export function faltamBirads(a: AchadoMama): string[] {
  if (cistoDireto(a)) return []
  return listar([
    [!a.forma, "forma"],
    [!a.orientacao, "orientação"],
    [a.margens.length === 0, "margens"],
    [!a.ecogenicidade, "ecogenicidade"],
    [!a.acustica, "efeito acústico"],
    [!a.calcificacoes, "calcificações"],
  ])
}

export function sugerirBirads(a: AchadoMama): BiradsCat {
  if (faltamBirads(a).length) return ""
  if (cistoDireto(a)) return a.ecogenicidade.includes("aneco") ? "2" : "4A"

  const tem = (m: string) => a.margens.includes(m)
  let sus = 0
  if (a.forma === "irregular") sus += 1
  if (a.orientacao === "não paralela") sus += 1
  if (tem("indistintas")) sus += 1
  if (tem("angular")) sus += 1
  if (tem("microlobuladas")) sus += 1
  if (tem("espiculadas")) sus += 2
  if (/hipoeco|heterog|complex/.test(a.ecogenicidade)) sus += 1
  if (/atenua|sombra/.test(a.acustica)) sus += 1
  if (a.calcificacoes.includes("micro")) sus += 1
  if (a.associados.lnSus) sus += 2
  if (a.associados.distorcao) sus += 2
  if (a.associados.espDuctal) sus += 1
  if (a.axila.cortical || a.axila.hilo || a.axila.arredondado) sus += 1
  if (a.correlacaoMammo.toLowerCase().includes("suspeita")) sus += 1
  return (["2", "3", "4A", "4B", "4C"] as const)[sus] ?? "5"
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
