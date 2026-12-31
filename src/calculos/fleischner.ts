import { completo, incompleto, listar, positivo, type Resultado } from "./base.ts"

export type EntradaFleischner = {
  tipo: "" | "solido" | "vidro-fosco" | "part-solido"
  diametro: string
  solido: string
  altoRisco: boolean
}

function planejar(e: EntradaFleischner, s: number, ss: number | null): [string, string] | null {
  if (e.tipo === "solido") {
    if (s < 6) return ["Sólido <6 mm", e.altoRisco ? "Sem seguimento ou TC em 12 meses (opcional) para alto risco." : "Sem seguimento (risco baixo)."]
    if (s <= 8) return ["Sólido 6–8 mm", e.altoRisco ? "TC em 6–12 e 18–24 meses." : "TC em 6–12 meses; considerar 18–24 meses."]
    return ["Sólido >8 mm", "TC em ~3 meses; considerar PET/TC, biópsia ou ressecção."]
  }
  if (e.tipo === "vidro-fosco") {
    if (s < 6) return ["GGO <6 mm", "Sem seguimento específico."]
    return ["GGO ≥6 mm", "TC em 6–12 meses; se persistente, TC a cada 2 anos até 5 anos."]
  }
  if (s < 6) return ["Part-sólido <6 mm", "Sem seguimento de rotina."]
  if (ss === null) return null
  if (ss >= 6) return ["Part-sólido c/ sólido ≥6 mm", "TC em 3–6 meses; se persistente, considerar ressecção ou biópsia."]
  return ["Part-sólido, componente sólido <6 mm", "TC em 3–6 meses; se persistente e sólido <6 mm, TC anual por 5 anos."]
}

export function fleischner(e: EntradaFleischner): Resultado {
  const s = positivo(e.diametro)
  const ss = positivo(e.solido)
  if (!e.tipo || s === null) return incompleto(listar([[!e.tipo, "tipo do nódulo"], [s === null, "maior diâmetro (mm)"]]))
  const misto = e.tipo === "part-solido"
  if (misto && ss !== null && ss > s) return incompleto(["componente sólido menor ou igual ao diâmetro total"])
  const plano = planejar(e, s, ss)
  if (!plano) return incompleto(["componente sólido (mm)"])
  const [cat, conduta] = plano
  const tipoTxt = { solido: "sólido", "vidro-fosco": "vidro fosco", "part-solido": "part-sólido" }[e.tipo]
  const solTxt = misto && ss !== null ? `; sólido ${ss.toFixed(1)} mm` : ""
  return completo(
    [cat, `Conduta: ${conduta}`],
    `Nódulo ${tipoTxt} ${s.toFixed(1)} mm${solTxt}, ${e.altoRisco ? "alto risco" : "baixo risco"}. ${cat}. Conduta: ${conduta}`,
  )
}
