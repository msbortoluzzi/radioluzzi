import { numero, positivo } from "./base.ts"

/** Volume do elipsoide em mL, com medidas em cm. */
export function volumeElipsoide(medidas: string[], fator: number): number | null {
  const v = medidas.map(positivo)
  return v.some((x) => x === null) ? null : v.reduce<number>((p, x) => p * x!, fator)
}

export function doseContraste(peso: string, fator: string): number | null {
  const p = positivo(peso)
  const f = positivo(fator)
  return p === null || f === null ? null : p * f
}

export type Sexo = "M" | "F"

/** CKD-EPI 2021, sem raça, em mL/min/1,73 m². */
export function egfr(creatinina: string, idade: string, sexo: Sexo | ""): number | null {
  const creat = positivo(creatinina)
  const anos = positivo(idade)
  if (creat === null || anos === null || !sexo) return null
  const k = sexo === "F" ? 0.7 : 0.9
  const a = sexo === "F" ? -0.241 : -0.302
  return 142 * Math.min(creat / k, 1) ** a * Math.max(creat / k, 1) ** -1.2 * 0.9938 ** anos * (sexo === "F" ? 1.012 : 1)
}

/** Faixas do consenso ACR/NKF 2020 para contraste iodado intravenoso. */
export function riscoContraste(taxa: number): { nivel: string; plano: string } {
  if (taxa >= 45) return { nivel: "Quase nulo (eGFR ≥45)", plano: "Proceder conforme a rotina. Profilaxia não indicada." }
  if (taxa >= 30) return { nivel: "Baixo (eGFR 30–44)", plano: "Profilaxia não é de rotina; considerar em casos selecionados de alto risco, a critério do médico solicitante." }
  return { nivel: "Aumentado (eGFR <30)", plano: "Hidratação venosa profilática indicada, salvo contraindicação (ex.: insuficiência cardíaca) ou diálise. Não negar um exame necessário só pela função renal." }
}

export type Recist = { variacaoBasal: number; variacaoNadir: number | null; resposta: string }

/** RECIST 1.1 para lesões-alvo. Somas em cm; progressão exige +20% e +5 mm sobre a menor soma. */
export function recist(basal: string, menor: string, atual: string): Recist | null {
  const b = positivo(basal)
  const m = numero(menor)
  const a = numero(atual)
  if (b === null || m === null || a === null || m < 0 || a < 0) return null
  const nadir = Math.min(b, m)
  const aumento = a - nadir
  const variacaoBasal = ((a - b) / b) * 100
  const variacaoNadir = nadir > 0 ? (aumento / nadir) * 100 : null
  // Folga mínima para o arredondamento de somas decimais (ex.: 3,0 − 2,5).
  const maior = (x: number, limite: number) => x >= limite - 1e-9
  let resposta = "Doença estável"
  if (maior(aumento, 0.5) && (variacaoNadir === null || maior(variacaoNadir, 20))) resposta = "Progressão (≥20% e ≥5 mm sobre a menor soma)"
  else if (a === 0) resposta = "Resposta completa das lesões-alvo (linfonodos: eixo curto <10 mm)"
  else if (maior(-variacaoBasal, 30)) resposta = "Resposta parcial (≤−30% sobre o basal)"
  return { variacaoBasal, variacaoNadir, resposta }
}
