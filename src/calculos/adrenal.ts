import { numero, positivo } from "./base.ts"

export type EntradaAdrenalTc = {
  diametro: string
  semContraste: string
  homogeneo: "" | "sim" | "nao"
  pico: string
  tardio: string
}

export function adrenalTc(e: EntradaAdrenalTc) {
  const hu0 = numero(e.semContraste)
  const pico = numero(e.pico)
  const tardio = numero(e.tardio)
  const cm = positivo(e.diametro)

  let inicial = "Informe a atenuação sem contraste."
  let adenomaLipidico = false
  if (hu0 !== null) {
    if (hu0 >= 20) inicial = "≥20 UH sugere não lipídico. Fazer washout CT e/ou RM CSI."
    else if (hu0 > 10) inicial = "11–20 UH é indeterminado. Recomendar CT washout (ou RM CSI)."
    else if (e.homogeneo === "sim") {
      adenomaLipidico = true
      inicial = "≤10 UH e homogêneo → típico adenoma rico em lipídios. Washout não é necessário."
    } else if (e.homogeneo === "nao") inicial = "≤10 UH, mas heterogêneo: o critério de adenoma rico em lipídios exige lesão homogênea."
    else inicial = "Informe se a lesão é homogênea."
  }
  const avisoTamanho = cm !== null && cm >= 4
    ? "Lesões ≥4 cm têm maior risco de malignidade/atividade → correlacionar com contexto clínico/diretrizes."
    : ""

  let apw: number | null = null
  let rpw: number | null = null
  let interpretacao = "Preencha HU pico e tardio para calcular."
  let laudo = ""
  // Sem realce medido (pico ≤ sem contraste) a divisão dá um percentual sem sentido.
  const semRealce = pico !== null && (pico <= 0 || (hu0 !== null && pico <= hu0))
  if (semRealce) {
    interpretacao = "Confira os valores: o pico precisa ser maior que a atenuação sem contraste."
  } else if (pico !== null && tardio !== null) {
    if (hu0 !== null) apw = ((pico - tardio) / (pico - hu0)) * 100
    rpw = ((pico - tardio) / pico) * 100
    if ((apw !== null && apw >= 60) || rpw >= 40) {
      interpretacao = "Washout elevado (APW ≥60% ou RPW ≥40%) → compatível com adenoma pobre em lipídios."
      laudo = "Lesão adrenal compatível com adenoma (washout alto). Sugere-se seguimento apenas se clinicamente indicado."
    } else {
      interpretacao = "Washout baixo/indeterminado. Considerar RM CSI, evolução e correlação clínica."
      laudo = "Lesão adrenal indeterminada ao método. Recomenda-se investigação adicional ou seguimento conforme diretriz."
    }
  } else if (adenomaLipidico) {
    laudo = "Lesão adrenal ≤10 UH, homogênea: adenoma rico em lipídios. Sem necessidade de caracterização adicional."
  } else if (hu0 !== null && hu0 > 10 && pico === null && tardio === null) {
    laudo = "Lesão requer caracterização (washout CT ou RM CSI) conforme HU inicial."
  }
  return { inicial, avisoTamanho, apw, rpw, interpretacao, laudo }
}

export type EntradaAdrenalRm = { emFase: string; foraDeFase: string; semContraste: string }

export function adrenalRm(e: EntradaAdrenalRm) {
  const dentro = positivo(e.emFase)
  const fora = numero(e.foraDeFase) // zero é sinal medido: queda de 100%
  const hu = numero(e.semContraste)
  const queda = dentro === null || fora === null || fora < 0 ? null : ((dentro - fora) / dentro) * 100
  const tc = hu === null ? "" : hu <= 10 ? "HU sem contraste ≤10 favorece adenoma lipídico." : "HU >10 sugere caracterização adicional (washout)."

  let texto = "Informe sinais in/opposed-phase para calcular."
  let laudo = ""
  if (queda !== null) {
    if (queda >= 20) {
      texto = "Queda de sinal >20% → compatível com adenoma rico em lipídios."
      laudo = "Massa adrenal com queda significativa de sinal em opposed-phase, compatível com adenoma lipídico."
    } else if (queda >= 10) {
      texto = "Queda 10–20% → provável adenoma; correlacionar com HU sem contraste."
      laudo = "Massa adrenal com queda moderada de sinal (10–20%); favorece adenoma, sugerir correlação com HU inicial ou CT washout."
    } else {
      texto = "Queda <10% → sem gordura intracelular relevante; indeterminado."
      laudo = "Massa adrenal sem queda significativa em opposed-phase, indeterminada para adenoma. Considerar CT washout ou RM adicional."
    }
  }
  return { queda, tc, texto, laudo }
}
