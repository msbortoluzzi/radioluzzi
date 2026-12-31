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
    if (hu0 > 20) inicial = ">20 UH sugere não lipídico. Fazer washout CT e/ou RM CSI."
    else if (hu0 > 10) inicial = "11–20 UH é indeterminado. Recomendar CT washout (ou RM CSI)."
    else if (e.homogeneo === "sim") {
      adenomaLipidico = true
      inicial = "≤10 UH e homogêneo → típico adenoma rico em lipídios. Washout não é necessário."
    } else if (e.homogeneo === "nao") inicial = "≤10 UH, mas heterogêneo: o critério de adenoma rico em lipídios exige lesão homogênea."
    else inicial = "Informe se a lesão é homogênea."
  }
  // ESE/ENSAT 2023: homogênea e ≤10 UH dispensa novos exames em qualquer tamanho.
  // Homogênea com 11–20 UH e ≥4 cm fica entre os grupos: a diretriz pede conduta individualizada (R.2.6).
  const intermediaria = e.homogeneo === "sim" && hu0 !== null && hu0 > 10 && hu0 <= 20
  const avisoTamanho = cm === null || cm < 4 || adenomaLipidico
    ? ""
    : intermediaria
      ? "Homogênea com 11–20 UH e ≥4 cm: conduta individualizada em equipe multidisciplinar; em geral, complementar a imagem já."
      : "Lesão ≥4 cm, se heterogênea ou >20 UH, tem risco relevante de malignidade → discutir em equipe multidisciplinar."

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
      interpretacao = "Washout elevado (APW ≥60% ou RPW ≥40%) → sugere adenoma pobre em lipídios. A evidência desses cortes é muito baixa (ESE/ENSAT 2023)."
      laudo = "Lesão adrenal com washout alto, o que sugere adenoma pobre em lipídios. Correlacionar com o contexto clínico."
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
    if (queda > 16.5) {
      texto = "Queda de sinal >16,5% → favorece adenoma rico em lipídios."
      laudo = "Lesão adrenal com queda significativa de sinal fora de fase, favorecendo adenoma rico em lipídios."
    } else {
      texto = "Queda ≤16,5% → sem gordura intracelular relevante; indeterminada."
      laudo = "Lesão adrenal sem queda significativa de sinal fora de fase, indeterminada para adenoma. Considerar TC sem contraste ou outra caracterização."
    }
  }
  return { queda, tc, texto, laudo }
}
