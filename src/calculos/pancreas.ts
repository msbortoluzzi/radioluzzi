import { completo, incompleto, positivo, type Resultado } from "./base.ts"

export type EntradaPancreas = { diametro: string; multiplas: boolean; alarme: boolean }

function planejar(s: number, alarme: boolean): [string, string] {
  if (alarme) return ["Sinais de alto/alerta", "RM/MRCP ou TC de protocolo pancreático + avaliação em centro especializado; considerar ecoendoscopia."]
  if (s < 1.5) return ["<1,5 cm sem sinais", "Cisto presumidamente seroso/BD-IPMN de baixo risco → imagem em 2 anos; se estável, alta."]
  if (s < 2.5) return ["1,5–2,4 cm sem sinais", "RM/MRCP em 1 ano; se estável, seguir a cada 2 anos por até 5 anos."]
  if (s < 3) return ["2,5–2,9 cm sem sinais", "RM/MRCP ou TC em 6–12 meses; considerar ecoendoscopia para cisto mucinoso."]
  return ["≥3,0 cm sem sinais", "RM/TC + ecoendoscopia; avaliação multidisciplinar (cisto mucinoso de maior risco)."]
}

export function pancreas(e: EntradaPancreas): Resultado {
  const s = positivo(e.diametro)
  if (s === null) return incompleto(["maior diâmetro (cm)"])
  const [cat, conduta] = planejar(s, e.alarme)
  return completo(
    [cat, `Conduta: ${conduta}`],
    `Cisto pancreático incidental ${s.toFixed(1)} cm, ${e.alarme ? "com sinal de alarme" : "sem sinais de alarme"}${e.multiplas ? ", múltiplos cistos" : ""}. Plano: ${conduta}`,
  )
}
