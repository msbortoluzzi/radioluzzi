import { completo, incompleto, listar, positivo, type Resultado } from "./base.ts"

export type EntradaBosniak = {
  conteudo: "" | "simples" | "denso" | "heterogeneo_t1"
  septos: "" | "0" | "1-3" | "4+"
  espessura: "" | "2" | "3" | "4"
  realce: "" | "sim" | "nao"
  irregular: boolean
  nodulo: boolean
  calcificacao: boolean
  tamanho: string
}

/** Bosniak 2019. O tamanho entra só na descrição, nunca na classe. */
export function bosniak(e: EntradaBosniak): Resultado {
  const faltam = listar([
    [!e.conteudo, "conteúdo"],
    [!e.septos, "número de septos"],
    [!e.espessura, "espessura da parede ou dos septos"],
    [!e.realce, "realce da parede ou dos septos"],
  ])
  if (faltam.length) return incompleto(faltam)
  const s = positivo(e.tamanho)
  const alterado = e.nodulo || e.irregular || e.espessura !== "2" || e.septos === "4+"

  let r: [string, string, string]
  if (alterado && e.realce === "nao") {
    r = ["indeterminado", "As classes IIF, III e IV exigem realce da parede, do septo ou do nódulo.", "Confirmar o realce (subtração na RM) antes de classificar."]
  } else if (e.nodulo) {
    r = ["IV", "Nódulo com realce.", "Avaliação urológica; cerca de 90% são malignos."]
  } else if (e.espessura === "4" || e.irregular) {
    r = ["III", "Parede ou septo com realce, espesso (≥4 mm) ou irregular.", "Avaliação urológica; probabilidade intermediária de malignidade."]
  } else if (e.espessura === "3" || e.septos === "4+" || e.conteudo === "heterogeneo_t1") {
    r = ["IIF", e.espessura === "3" ? "Parede ou septo liso com realce, minimamente espessado (3 mm)." : e.septos === "4+" ? "Quatro ou mais septos finos com realce." : "Conteúdo heterogêneo com hipersinal em T1 com saturação de gordura.", "Imagem em 6 e 12 meses, depois anual até completar 5 anos."]
  } else if (e.septos !== "0" || e.calcificacao || e.conteudo === "denso") {
    r = ["II", "Septos finos, calcificação ou conteúdo denso homogêneo, sem espessamento.", "Sem seguimento."]
  } else {
    r = ["I", "Cisto simples, parede fina e lisa.", "Sem seguimento."]
  }

  const [cat, detalhe, conduta] = r
  const achados = [
    `Cisto renal${s === null ? "" : ` de ${s.toFixed(1)} cm`}`,
    { simples: "líquido simples homogêneo", denso: "conteúdo homogêneo denso, sem realce", heterogeneo_t1: "conteúdo heterogêneo com hipersinal em T1" }[e.conteudo as "simples"],
    e.septos === "0" ? "sem septos" : e.septos === "4+" ? "4 ou mais septos" : "1 a 3 septos",
    `parede ou septos ${{ "2": "finos (≤2 mm)", "3": "de 3 mm", "4": "de 4 mm ou mais" }[e.espessura as "2"]}${e.irregular ? ", irregulares" : ""}, ${e.realce === "sim" ? "com" : "sem"} realce`,
    e.nodulo ? "com nódulo" : "",
    e.calcificacao ? "com calcificação" : "",
  ].filter(Boolean).join(", ")
  return completo([`Bosniak ${cat}`, detalhe, `Conduta: ${conduta}`], `${achados}. Bosniak ${cat}. ${detalhe} Conduta: ${conduta}`)
}
