/**
 * Regras das calculadoras, separadas das telas para poderem ser testadas (`npm test`).
 * Campo vazio ou inválido nunca vira zero nem valor padrão: entra em `faltam` e não há sugestão.
 */
export type Resultado = {
  /** Campos que ainda impedem a sugestão. Se houver algum, `rotulos` e `laudo` ficam vazios. */
  faltam: string[]
  rotulos: string[]
  laudo: string
}

export const incompleto = (faltam: string[]): Resultado => ({ faltam, rotulos: [], laudo: "" })
export const completo = (rotulos: string[], laudo: string): Resultado => ({ faltam: [], rotulos, laudo })

/** Lê um número digitado com vírgula ou ponto. Aceita zero e negativos (ex.: UH). */
export function numero(texto: string): number | null {
  const t = texto.trim().replace(",", ".")
  if (!t) return null
  const n = Number(t)
  return Number.isFinite(n) ? n : null
}

/** Para medidas: zero e negativos contam como não preenchido. */
export function positivo(texto: string): number | null {
  const n = numero(texto)
  return n !== null && n > 0 ? n : null
}

/** Nomes dos campos cuja condição "falta" é verdadeira. */
export const listar = (campos: [boolean, string][]) => campos.filter(([falta]) => falta).map(([, nome]) => nome)
