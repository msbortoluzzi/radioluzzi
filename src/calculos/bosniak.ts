import { completo, incompleto, positivo, type Resultado } from "./base.ts"

export type EntradaBosniak = {
  realce: "" | "sim" | "nao"
  septo: boolean
  numeroSeptos: string
  espesso: boolean
  nodulo: boolean
  calcGrossa: boolean
  tamanho: string
}

export function bosniak(e: EntradaBosniak): Resultado {
  if (!e.realce) return incompleto(["realce"])
  const { septo, nodulo, calcGrossa } = e
  const n = positivo(e.numeroSeptos)
  if (septo && n === null) return incompleto(["número de septos"])
  // "Espessos" só vale com septos marcados (o campo some da tela sem eles).
  const espesso = septo && e.espesso
  const s = positivo(e.tamanho)

  let r: [string, string, string]
  if (e.realce === "nao" && !septo && !nodulo && !calcGrossa) {
    if (s === null) return incompleto(["maior diâmetro (cm)"])
    r = s <= 3
      ? ["I", "Cisto simples fino, sem realce.", "Sem seguimento."]
      : ["II", "Cisto minimamente complexo sem realce.", "Sem seguimento."]
  } else if (nodulo) {
    r = ["IV", "Nódulo/parênquima realçado na parede ou septo.", "Alta suspeição → considerar ressecção/avaliação urológica."]
  } else if (espesso) {
    r = ["III", "Parede/septo espessos com realce.", "Avaliação cirúrgica ou vigilância especializada."]
  } else if (septo && n! <= 3 && !calcGrossa) {
    r = ["II", "Poucos septos finos com realce discreto.", "Sem seguimento."]
  } else if (calcGrossa && !septo) {
    r = ["II", "Calcificação grosseira sem partes moles realçadas.", "Sem seguimento."]
  } else if (septo && !calcGrossa) {
    r = ["IIF", "Vários septos finos com realce discreto, sem nódulo/espessamento.", "TC/RM em 6–12m, depois anual até 5 anos."]
  } else {
    r = ["Indeterminado", "Combinação não clássica.", "Revisar imagens e critérios completos Bosniak v2019."]
  }

  const [cat, detalhe, conduta] = r
  const achados = [
    `Cisto renal${s === null ? "" : ` ${s.toFixed(1)} cm`}`,
    septo ? `${n} septo(s) (${espesso ? "espessados" : "finos"})` : "sem septos",
    nodulo ? "nódulo presente" : "sem nódulo",
    calcGrossa ? "calcificação grosseira" : "sem calcificação grosseira",
  ].join(", ")
  return completo([`Bosniak ${cat}`, detalhe, `Conduta: ${conduta}`], `${achados}. Bosniak ${cat}. ${detalhe} Conduta: ${conduta}`)
}
