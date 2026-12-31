import { completo, incompleto, listar, positivo, type Resultado } from "./base.ts"

export type EntradaPancreas = {
  idade: string
  diametro: string
  ducto: "" | "sim" | "nao"
  multiplas: boolean
  ductoDilatado: boolean
  parede: boolean
  noduloMural: boolean
  solido: boolean
  ictericia: boolean
}

/** ACR 2017 (Megibow e cols.). Onde o texto não traz os intervalos, a conduta remete ao fluxograma. */
function planejar(idade: number, s: number, e: EntradaPancreas, alarme: boolean): [string, string] | null {
  if (alarme) {
    return ["Com sinal de alarme", s > 2.5
      ? "Ecoendoscopia com punção e avaliação cirúrgica."
      : "RM/MRCP ou TC de protocolo pancreático e avaliação em centro especializado; considerar ecoendoscopia."]
  }
  if (idade >= 80) {
    return [`80 anos ou mais, ${s <= 2.5 ? "≤2,5 cm" : ">2,5 cm"}`, "Seguir só se houver condição de tratar; decidir com o paciente, conforme a saúde geral. Seguimento menos frequente."]
  }
  if (s < 1.5) {
    const pequeno = s < 0.5 ? " Se <5 mm e estável em 2 anos, pode encerrar." : ""
    return idade < 65
      ? ["<1,5 cm, menos de 65 anos", `RM ou TC anual por 5 anos; se estável, a cada 2 anos por mais 4 anos.${pequeno}`]
      : ["<1,5 cm, 65 a 79 anos", `RM ou TC a cada 2 anos, até 10 anos ou até os 80 anos de idade.${pequeno}`]
  }
  if (s <= 2.5) {
    if (!e.ducto) return null
    if (e.ducto === "nao") return ["1,5–2,5 cm, sem comunicação definida com o ducto", "Seguimento por imagem a intervalos curtos ou ecoendoscopia com punção (intervalos no fluxograma 2B do ACR)."]
    return s < 2
      ? ["1,5–1,9 cm, comunica com o ducto", "RM ou TC anual por 5 anos; se estável, a cada 2 anos por mais 4 anos."]
      : ["2,0–2,5 cm, comunica com o ducto", "RM ou TC a cada 6 meses por 2 anos, anual por 2 anos e a cada 2 anos por mais 6 anos."]
  }
  return [">2,5 cm, sem sinal de alarme", "Seguimento por imagem cuidadoso, mesmo se ≥3 cm (intervalos no fluxograma 3 do ACR). Se cistoadenoma seroso, conduta pelos sintomas; cirurgia se sintomático ou >4 cm."]
}

export function pancreas(e: EntradaPancreas): Resultado {
  const idade = positivo(e.idade)
  const s = positivo(e.diametro)
  if (idade === null || s === null) return incompleto(listar([[idade === null, "idade"], [s === null, "maior diâmetro (cm)"]]))
  const sinais = listar([
    [e.ductoDilatado, "ducto principal ≥7 mm"],
    [e.parede, "parede espessa ou com realce"],
    [e.noduloMural, "nódulo mural"],
    [e.solido, "componente sólido com realce"],
    [e.ictericia, "icterícia obstrutiva"],
  ])
  const plano = planejar(idade, s, e, sinais.length > 0)
  if (!plano) return incompleto(["comunicação com o ducto principal"])
  const [cat, conduta] = plano
  const ducto = e.ducto ? `, ${e.ducto === "sim" ? "com" : "sem"} comunicação definida com o ducto principal` : ""
  return completo(
    [cat, `Conduta: ${conduta}`],
    `Cisto pancreático incidental de ${s.toFixed(1)} cm${ducto}, ${sinais.length ? `com ${sinais.join(", ")}` : "sem sinais de alarme"}${e.multiplas ? "; múltiplos cistos" : ""}. Conduta: ${conduta}`,
  )
}
