import { completo, incompleto, listar, numero, positivo, type Resultado } from "./base.ts"

export type EntradaOradsUs = {
  tipo: "" | "simples" | "unilocular" | "multilocular" | "complexo"
  papilas: string
  solido: boolean
  ascite: boolean
  color: string
  tamanho: string
  bilateral: boolean
}

export function oradsUs(e: EntradaOradsUs): Resultado {
  const s = positivo(e.tamanho)
  const papilas = numero(e.papilas)
  const color = numero(e.color)
  const semPapilas = papilas === null || papilas < 0
  if (!e.tipo || semPapilas || color === null) {
    return incompleto(listar([[!e.tipo, "morfologia"], [semPapilas, "número de papilas (0 se não houver)"], [color === null, "color score"], [s === null, "maior diâmetro (cm)"]]))
  }

  let r: [string, string, string]
  if (e.ascite || papilas >= 4 || color >= 4 || (e.solido && papilas >= 3)) {
    r = ["O-RADS 5", "Alto risco: ascite, ≥4 papilas, cor 4 ou sólido marcado.", "Encaminhar para centro oncológico."]
  } else if (e.solido || papilas > 0) {
    r = ["O-RADS 4", "Médio/alto risco: componente sólido ou papilas.", "Avaliação por ginecologia oncológica / possível cirurgia."]
  } else if (s === null) {
    // Daqui em diante a categoria depende do tamanho.
    return incompleto(["maior diâmetro (cm)"])
  } else if (e.tipo === "multilocular" || e.tipo === "complexo") {
    r = s >= 10
      ? ["O-RADS 4", "Cisto multilocular ≥10 cm.", "Encaminhar para avaliação especializada."]
      : ["O-RADS 3", "Multilocular sem sólido/papila.", "Seguimento com especialista; considerar RM/CA-125 conforme idade."]
  } else {
    r = s >= 10
      ? ["O-RADS 3", "Cisto simples/unilocular ≥10 cm.", "Seguimento ou referência para avaliação cirúrgica eletiva."]
      : ["O-RADS 2", "Cisto simples/unilocular <10 cm, sem papila/sólido.", "Seguimento de rotina (ex.: US em 12 meses)."]
  }

  const [cat, detalhe, conduta] = r
  const achados = [
    `Massa ${e.tipo}`,
    s === null ? "tamanho não informado" : `${s.toFixed(1)} cm`,
    papilas > 0 ? `${papilas} papila(s)` : "sem papilas",
    e.solido ? "com componente sólido" : "sem sólido",
    `Color score ${color}`,
    e.ascite ? "ascite presente" : "sem ascite",
    e.bilateral ? "bilateral" : "unilateral",
  ].join(", ")
  return completo([cat, detalhe, `Conduta: ${conduta}`], `${achados}. ${cat}. ${detalhe} Conduta: ${conduta}`)
}
