import { completo, incompleto, listar, positivo, type Resultado } from "./base.ts"

export type EntradaLungRads = {
  tipo: "" | "solido" | "part-solido" | "vidro-fosco"
  situacao: "" | "basal" | "estavel" | "novo" | "cresceu"
  diametro: string
  solido: string
  suspeito: boolean
}

type Categoria = "2" | "3" | "4A" | "4B"

const CONDUTAS: Record<Categoria | "4X", string> = {
  "2": "LDCT em 12 meses.",
  "3": "LDCT em 6 meses.",
  "4A": "LDCT em 3 meses; considerar PET/TC se houver nódulo ou componente sólido ≥8 mm.",
  "4B": "Avaliação clínica, TC de tórax diagnóstica, PET/TC (se ≥8 mm) e/ou biópsia.",
  "4X": "Conduzir como 4B, conforme o achado suspeito.",
}

/** Tabela do Lung-RADS v2022. Devolve null no caso que a tabela não cobre. */
function classificar(e: EntradaLungRads, s: number, ss: number): Categoria | null {
  const { tipo, situacao } = e
  if (tipo === "vidro-fosco") {
    if (s < 30 || situacao === "estavel") return "2"
    return situacao === "cresceu" ? null : "3"
  }
  if (tipo === "solido") {
    if (situacao === "novo") return s < 4 ? "2" : s < 6 ? "3" : s < 8 ? "4A" : "4B"
    if (situacao === "cresceu") return s < 8 ? "4A" : "4B"
    return s < 6 ? "2" : s < 8 ? "3" : s < 15 ? "4A" : "4B"
  }
  if (situacao === "cresceu") return ss < 4 ? "4A" : "4B"
  if (situacao === "novo") return s < 6 ? "3" : ss < 4 ? "4A" : "4B"
  if (s < 6) return "2"
  return ss < 6 ? "3" : ss < 8 ? "4A" : "4B"
}

export function lungRads(e: EntradaLungRads): Resultado {
  const s = positivo(e.diametro)
  const ss = positivo(e.solido)
  const misto = e.tipo === "part-solido"
  // Part-sólido com total <6 mm já se classifica pelo total, a menos que esteja crescendo.
  const pedeSolido = misto && ss === null && (e.situacao === "cresceu" || s === null || s >= 6)
  if (!e.tipo || !e.situacao || s === null || pedeSolido) {
    return incompleto(listar([
      [!e.tipo, "tipo do nódulo"],
      [!e.situacao, "situação"],
      [s === null, "diâmetro médio (mm)"],
      [pedeSolido, "componente sólido (mm)"],
    ]))
  }
  if (misto && ss !== null && ss > s) return incompleto(["componente sólido menor ou igual ao diâmetro total"])

  const tipoTxt = { solido: "sólido", "part-solido": "part-sólido", "vidro-fosco": "em vidro fosco" }[e.tipo]
  const situacaoTxt = { basal: "no exame inicial", estavel: "estável no controle", novo: "novo", cresceu: "em crescimento (>1,5 mm em 12 meses)" }[e.situacao]
  const achado = `Nódulo ${tipoTxt} de ${s.toFixed(1)} mm${misto && ss !== null ? `, componente sólido de ${ss.toFixed(1)} mm` : ""}, ${situacaoTxt}`

  const base = classificar(e, s, ss ?? 0)
  if (base === null && !e.suspeito) {
    const texto = "A tabela não dá categoria para vidro fosco ≥30 mm em crescimento; se dobrou de tamanho em 1 ano, é 4X."
    return completo(["Lung-RADS: caso fora da tabela", texto], `${achado}. ${texto}`)
  }
  // Estável no controle recomendado: 3 passa a 2 e 4A passa a 3.
  let cat: Categoria | "4X" = base ?? "4X"
  if (e.situacao === "estavel") cat = base === "3" ? "2" : base === "4A" ? "3" : cat
  if (e.suspeito && cat !== "2") cat = "4X"
  const extra = cat === "4X" ? " com achado suspeito adicional" : ""
  return completo([`Lung-RADS ${cat}`, `Conduta: ${CONDUTAS[cat]}`], `${achado}${extra}. Lung-RADS ${cat}. Conduta: ${CONDUTAS[cat]}`)
}
