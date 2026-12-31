import { positivo } from "./base.ts"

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
