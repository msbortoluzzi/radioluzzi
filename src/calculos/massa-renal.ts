import { completo, incompleto, listar, positivo, type Resultado } from "./base.ts"

export type EntradaMassaRenal = {
  tipo: "" | "cisto" | "solido" | "indeterminado"
  realce: "" | "sim" | "nao"
  tamanho: string
  trombose: boolean
  metastatico: boolean
}

function planejar(e: EntradaMassaRenal, s: number | null): [string, string] | null {
  const realce = e.realce === "sim"
  if (e.metastatico) return ["Contexto oncológico", "Seguimento/estadiamento conforme oncologia (não segue ACR incidental puro)."]
  if (e.trombose) return ["Achado suspeito", "Encaminhar urologia/oncologia; estadiar."]
  if (e.tipo === "cisto" && !realce) return ["Cisto simples", "Sem seguimento."]
  if (e.tipo === "indeterminado" && !realce) return ["Indeterminado", "Fazer TC/RM com contraste (fase corticomedular/nefrográfica) para caracterizar."]
  // Sólido, ou qualquer lesão com realce.
  if (s === null) return null
  if (s < 1) return ["Sólido <1 cm", "TC/RM em 6–12 meses para crescimento."]
  if (s <= 2) return ["Sólido 1–2 cm", "RM/TC multiphase; considerar seguimento vs. biópsia."]
  if (s <= 4) return ["Sólido 2–4 cm", "Avaliação urologia; ressecção parcial vs. biópsia."]
  return ["Sólido >4 cm", "Alta suspeição: urologia oncológica, ressecção/estadiamento."]
}

export function massaRenal(e: EntradaMassaRenal): Resultado {
  const s = positivo(e.tamanho)
  if (!e.tipo || !e.realce) return incompleto(listar([[!e.tipo, "tipo da lesão"], [!e.realce, "realce"]]))
  const plano = planejar(e, s)
  if (!plano) return incompleto(["maior diâmetro (cm)"])
  const [cat, conduta] = plano
  const flags = listar([[e.trombose, "trombo/veia dilatada"], [e.metastatico, "paciente oncológico"]])
  const tamTxt = s === null ? "" : ` ${s.toFixed(1)} cm`
  const tipoTxt = { cisto: "cisto", solido: "sólido", indeterminado: "indeterminado" }[e.tipo]
  return completo(
    [cat, `Conduta: ${conduta}`],
    `Massa renal incidental${tamTxt}, ${tipoTxt}, ${e.realce === "sim" ? "com realce" : "sem realce definido"}${flags.length ? ` (${flags.join(", ")})` : ""}. Categoria: ${cat}. Conduta: ${conduta}`,
  )
}
