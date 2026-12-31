import { completo, incompleto, positivo, type Resultado } from "./base.ts"

export const TIPOS_RM = {
  fisiologico: "Pré-menopausa: folículo, cisto hemorrágico ou corpo lúteo ≤3 cm",
  uni_sem_realce: "Cisto unilocular sem realce da parede (qualquer conteúdo)",
  uni_simples: "Cisto unilocular simples ou endometrioma, parede lisa com realce",
  uni_outro: "Cisto unilocular proteináceo, hemorrágico ou mucinoso, parede lisa com realce",
  multilocular: "Cisto multilocular sem gordura, septos e parede lisos com realce",
  lipidio: "Lesão com gordura, sem tecido sólido com realce",
  lipidio_solido: "Lesão com gordura e grande volume de tecido sólido com realce",
  tuba_simples: "Tuba dilatada, líquido simples, parede fina e lisa",
  tuba_outra: "Tuba dilatada, líquido não simples ou parede espessa e lisa",
  paraovariano: "Cisto paraovariano, parede fina e lisa",
  escuro: "Tecido sólido escuro em T2 e DWI",
  solido: "Tecido sólido com realce (papila, nódulo mural, septo ou parede irregular)",
}

export type EntradaOradsMri = {
  tipo: "" | keyof typeof TIPOS_RM
  curva: "" | "baixo" | "intermediario" | "alto" | "sem_menor" | "sem_maior"
  tamanho: string
  peritonio: boolean
}

const ESCORE: Record<Exclude<EntradaOradsMri["tipo"], "" | "solido">, number> = {
  fisiologico: 1, uni_sem_realce: 2, uni_simples: 2, uni_outro: 3, multilocular: 3, lipidio: 2,
  lipidio_solido: 4, tuba_simples: 2, tuba_outra: 3, paraovariano: 2, escuro: 2,
}
const CURVA = { baixo: 3, intermediario: 4, alto: 5, sem_menor: 4, sem_maior: 5 }
const CURVA_TXT = {
  baixo: "curva de baixo risco",
  intermediario: "curva de risco intermediário",
  alto: "curva de alto risco",
  sem_menor: "sem DCE, realce menor ou igual ao do miométrio em 30–40 s",
  sem_maior: "sem DCE, realce maior que o do miométrio em 30–40 s",
}
const RISCO = [
  ["", ""],
  ["Fisiológico.", "Sem seguimento."],
  ["Quase certamente benigna (<0,5%).", "Seguimento de rotina."],
  ["Baixo risco (~5%).", "Seguimento ou avaliação ginecológica."],
  ["Risco intermediário (~50%).", "Avaliação especializada; considerar cirurgia."],
  ["Alto risco (~90%).", "Encaminhar à oncologia ginecológica."],
]

export function oradsMri(e: EntradaOradsMri): Resultado {
  if (!e.tipo) return incompleto(["tipo de lesão"])
  const s = positivo(e.tamanho)
  const curva = e.tipo === "solido" ? e.curva : ""
  if (e.tipo === "solido" && !curva && !e.peritonio) return incompleto(["curva de realce"])
  const cat = e.peritonio ? 5 : e.tipo === "solido" ? CURVA[curva as keyof typeof CURVA] : ESCORE[e.tipo]
  const [risco, conduta] = RISCO[cat]
  const achados = [
    TIPOS_RM[e.tipo],
    s === null ? "" : `${s.toFixed(1)} cm`,
    curva ? CURVA_TXT[curva] : "",
    e.peritonio ? "com nodularidade ou espessamento irregular peritoneal, mesentérico ou omental" : "",
  ].filter(Boolean).join(", ")
  return completo([`O-RADS MRI ${cat}`, risco, `Conduta: ${conduta}`], `${achados}. O-RADS MRI ${cat}. ${risco} Conduta: ${conduta}`)
}
