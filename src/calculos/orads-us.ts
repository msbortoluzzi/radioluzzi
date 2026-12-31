import { completo, incompleto, listar, positivo, type Resultado } from "./base.ts"

export const TIPOS_US = {
  simples: "Cisto simples",
  unilocular: "Cisto unilocular não simples, liso",
  unilocular_irregular: "Cisto unilocular, parede irregular",
  bilocular: "Cisto bilocular, liso",
  bilocular_irregular: "Cisto bilocular, irregular",
  multilocular: "Cisto multilocular, liso",
  multilocular_irregular: "Cisto multilocular, parede ou septo irregular",
  uni_solido: "Cisto unilocular com componente sólido",
  multi_solido: "Cisto bi ou multilocular com componente sólido",
  solida_lisa: "Lesão sólida, contorno liso",
  solida_irregular: "Lesão sólida, contorno irregular",
  tipica: "Típico: dermoide, endometrioma ou cisto hemorrágico",
}

export type EntradaOradsUs = {
  tipo: "" | keyof typeof TIPOS_US
  menopausa: "" | "pre" | "pos"
  tamanho: string
  color: "" | "1" | "2" | "3" | "4"
  papilas: "" | "0-3" | "4+"
  sombra: "" | "sim" | "nao"
  ascite: boolean
  bilateral: boolean
}

/** Campos que só fazem diferença em alguns tipos de lesão. */
export const usaColor = (t: string) => ["multilocular", "multi_solido", "solida_lisa"].includes(t)
export const usaPapilas = (t: string) => t === "uni_solido"
export const usaSombra = (e: EntradaOradsUs) => e.tipo === "solida_lisa" && (e.color === "2" || e.color === "3")
const usaTamanho = (t: string) => ["simples", "unilocular", "bilocular", "multilocular", "tipica"].includes(t)

const CONDUTAS: Record<string, string> = {
  "3": "Especialista em ultrassom ou RM; acompanhamento com ginecologia.",
  "4": "Especialista em ultrassom ou RM; ginecologia com apoio da oncologia ginecológica.",
  "5": "Encaminhar à oncologia ginecológica.",
}

function classificar(e: EntradaOradsUs, s: number): [string, string] {
  const color = Number(e.color)
  const pos = e.menopausa === "pos"
  switch (e.tipo) {
    case "simples":
      if (s <= 3) return pos ? ["2", "Sem seguimento."] : ["1", "Fisiológico (folículo); sem seguimento."]
      if (s <= 5) return ["2", pos ? "US em 1 ano." : "Sem seguimento."]
      return s < 10 ? ["2", "US em 1 ano."] : ["3", CONDUTAS["3"]]
    case "unilocular":
    case "bilocular":
      if (s <= 3) return ["2", pos ? "US em 1 ano." : "Sem seguimento."]
      return s < 10 ? ["2", "US em 6 meses."] : ["3", CONDUTAS["3"]]
    case "tipica":
      return s < 10 ? ["2", "Conforme o tipo de lesão (ver a tabela de lesões benignas típicas do O-RADS)."] : ["3", CONDUTAS["3"]]
    case "unilocular_irregular":
      return ["3", CONDUTAS["3"]]
    case "multilocular":
      return s < 10 && color <= 3 ? ["3", CONDUTAS["3"]] : ["4", CONDUTAS["4"]]
    case "bilocular_irregular":
    case "multilocular_irregular":
      return ["4", CONDUTAS["4"]]
    case "uni_solido":
      return e.papilas === "4+" ? ["5", CONDUTAS["5"]] : ["4", CONDUTAS["4"]]
    case "multi_solido":
      return color >= 3 ? ["5", CONDUTAS["5"]] : ["4", CONDUTAS["4"]]
    case "solida_lisa":
      if (color === 4) return ["5", CONDUTAS["5"]]
      return color === 1 || e.sombra === "sim" ? ["3", CONDUTAS["3"]] : ["4", CONDUTAS["4"]]
    default:
      return ["5", CONDUTAS["5"]]
  }
}

export function oradsUs(e: EntradaOradsUs): Resultado {
  if (!e.tipo) return incompleto(["tipo de lesão"])
  const s = positivo(e.tamanho)
  if (!e.ascite) {
    const faltam = listar([
      [["simples", "unilocular", "bilocular"].includes(e.tipo) && !e.menopausa, "menopausa"],
      [usaTamanho(e.tipo) && s === null, "maior diâmetro (cm)"],
      [usaColor(e.tipo) && !e.color, "color score"],
      [usaPapilas(e.tipo) && !e.papilas, "número de papilas"],
      [usaSombra(e) && !e.sombra, "sombra acústica"],
    ])
    if (faltam.length) return incompleto(faltam)
  }
  const [cat, conduta] = e.ascite
    ? ["5", `${CONDUTAS["5"]} Considerar outras causas de ascite.`]
    : classificar(e, s ?? 0)
  const achados = [
    TIPOS_US[e.tipo],
    s === null ? "" : `${s.toFixed(1)} cm`,
    usaPapilas(e.tipo) && e.papilas ? (e.papilas === "4+" ? "4 ou mais papilas" : "até 3 papilas") : "",
    usaColor(e.tipo) && e.color ? `color score ${e.color}` : "",
    usaSombra(e) && e.sombra ? `${e.sombra === "sim" ? "com" : "sem"} sombra acústica` : "",
    e.ascite ? "com ascite ou nódulos peritoneais" : "",
    e.bilateral ? "bilateral" : "",
  ].filter(Boolean).join(", ")
  return completo([`O-RADS ${cat}`, `Conduta: ${conduta}`], `${achados}. O-RADS US ${cat}. Conduta: ${conduta}`)
}
