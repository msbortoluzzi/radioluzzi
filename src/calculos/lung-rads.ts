import { completo, incompleto, listar, positivo, type Resultado } from "./base.ts"

export type EntradaLungRads = {
  tipo: "" | "solido" | "part-solido" | "vidro-fosco"
  diametro: string
  solido: string
  novo: boolean
  cresceu: boolean
}

function classificar(tipo: string, s: number, ss: number, flag: boolean): [string, string, string] {
  if (tipo === "vidro-fosco") {
    if (s >= 30) return ["Lung-RADS 3", "Vidro fosco ≥30 mm.", "LDCT em 6 meses."]
    return ["Lung-RADS 2", "Vidro fosco <30 mm.", "LDCT anual."]
  }
  if (tipo === "part-solido") {
    if (ss >= 6) return ["Lung-RADS 4B", "Componente sólido ≥6 mm.", "LDCT em 3 meses ou PET/TC/biópsia."]
    if (ss >= 4) return ["Lung-RADS 4A", "Componente sólido 4–5.9 mm.", "LDCT em 3 meses."]
    return ["Lung-RADS 3", "Part-sólido com componente sólido <4 mm.", "LDCT em 6 meses."]
  }
  if (flag) {
    if (s < 6) return ["Lung-RADS 3", "Sólido <6 mm novo/cresceu.", "LDCT em 6 meses."]
    if (s < 8) return ["Lung-RADS 4A", "Sólido 6–7.9 mm novo/cresceu.", "LDCT em 3 meses; considerar PET/TC."]
    return ["Lung-RADS 4B", "Sólido ≥8 mm novo/cresceu.", "PET/TC e/ou biópsia."]
  }
  if (s < 6) return ["Lung-RADS 2", "Sólido <6 mm estável.", "LDCT anual."]
  if (s < 8) return ["Lung-RADS 3", "Sólido 6–7.9 mm estável.", "LDCT em 6 meses."]
  if (s < 15) return ["Lung-RADS 4A", "Sólido 8–14.9 mm estável.", "LDCT em 3 meses; considerar PET/TC."]
  return ["Lung-RADS 4B", "Sólido ≥15 mm estável.", "Avaliação diagnóstica (PET/TC, biópsia)."]
}

export function lungRads(e: EntradaLungRads): Resultado {
  const s = positivo(e.diametro)
  const ss = positivo(e.solido)
  const misto = e.tipo === "part-solido"
  if (!e.tipo || s === null || (misto && ss === null)) {
    return incompleto(listar([[!e.tipo, "tipo do nódulo"], [s === null, "maior diâmetro (mm)"], [misto && ss === null, "componente sólido (mm)"]]))
  }
  if (misto && ss! > s) return incompleto(["componente sólido menor ou igual ao diâmetro total"])

  const [cat, detalhe, conduta] = classificar(e.tipo, s, ss ?? 0, e.novo || e.cresceu)
  const solTxt = misto ? `; sólido ${ss!.toFixed(1)} mm` : ""
  const flags = listar([[e.novo, "nódulo novo"], [e.cresceu, "crescimento ≥1.5 mm"]])
  const flagTxt = flags.length ? ` (${flags.join(", ")})` : ""
  const tipoTxt = { solido: "sólido", "part-solido": "part-sólido", "vidro-fosco": "vidro fosco" }[e.tipo]
  return completo(
    [cat, detalhe, `Conduta: ${conduta}`],
    `Nódulo ${tipoTxt} ${s.toFixed(1)} mm${solTxt}${flagTxt}. ${cat}. ${detalhe} Conduta: ${conduta}`,
  )
}
