import { completo, incompleto, listar, positivo, type Resultado } from "./base.ts"

export type Opcao = { label: string; valor: number; texto: string }

export const OPCOES = {
  composicao: [
    { label: "Cística (0)", valor: 0, texto: "nódulo cístico" },
    { label: "Espongiforme (0)", valor: 0, texto: "nódulo espongiforme" },
    { label: "Misto (1)", valor: 1, texto: "nódulo misto sólido-cístico" },
    { label: "Sólido (2)", valor: 2, texto: "nódulo sólido" },
  ],
  ecogenicidade: [
    { label: "Anecoico (0)", valor: 0, texto: "anecoico" },
    { label: "Iso/Hiperecogênico (1)", valor: 1, texto: "isoecogênico ou hiperecogênico" },
    { label: "Hipoecogênico (2)", valor: 2, texto: "hipoecogênico" },
    { label: "Muito hipoecogênico (3)", valor: 3, texto: "muito hipoecogênico" },
  ],
  margens: [
    { label: "Lisas (0)", valor: 0, texto: "margens lisas" },
    { label: "Mal definidas (0)", valor: 0, texto: "margens mal definidas" },
    { label: "Lobuladas/Irregulares (2)", valor: 2, texto: "margens lobuladas/irregulares" },
    { label: "Extensão extratireoidiana (3)", valor: 3, texto: "extensão extratireoidiana" },
  ],
  forma: [
    { label: "Larga > Alta (0)", valor: 0, texto: "mais largo que alto" },
    { label: "Alta > Larga (3)", valor: 3, texto: "mais alto que largo" },
  ],
}

const ESPONGIFORME = OPCOES.composicao[1]

export const FOCOS = [
  { key: "comet", label: "Cauda de cometa (0)", valor: 0, texto: "cauda de cometa" },
  { key: "macro", label: "Macrocalc. (1)", valor: 1, texto: "macrocalcificações" },
  { key: "rim", label: "Periférica (2)", valor: 2, texto: "calcificação periférica" },
  { key: "micro", label: "Microcalc. (3)", valor: 3, texto: "microcalcificações" },
]

export type EntradaTirads = {
  composicao: Opcao | null
  ecogenicidade: Opcao | null
  margens: Opcao | null
  forma: Opcao | null
  focos: Record<string, boolean>
  tamanho: string
  lobo: string
  istmo: string
  observacao: string
}

const LIMIARES: Record<string, { paaf: number; seg: number; plano: string }> = {
  TR3: { paaf: 2.5, seg: 1.5, plano: "US em 1, 3 e 5 anos" },
  TR4: { paaf: 1.5, seg: 1.0, plano: "US em 1, 2, 3 e 5 anos" },
  TR5: { paaf: 1.0, seg: 0.5, plano: "US todo ano por até 5 anos" },
}

function categoriaPorPontos(pontos: number) {
  if (pontos === 0) return "TR1"
  if (pontos <= 2) return "TR2"
  if (pontos === 3) return "TR3"
  if (pontos <= 6) return "TR4"
  return "TR5"
}

function conduta(tr: string, s: number): [string, string] {
  const cfg = LIMIARES[tr]
  if (s >= cfg.paaf) return ["PAAF recomendada", `Maior diâmetro ${s.toFixed(1)} cm (limiar ${cfg.paaf} cm).`]
  if (s >= cfg.seg) return ["Seguimento por ultrassom", `${cfg.plano} (tamanho ${s.toFixed(1)} cm).`]
  return ["Sem seguimento rotineiro", "Abaixo dos limiares de seguimento."]
}

export function tirads(e: EntradaTirads): Resultado {
  const { composicao, ecogenicidade, margens, forma } = e
  const espongiforme = composicao === ESPONGIFORME
  if (!composicao || (!espongiforme && (!ecogenicidade || !margens || !forma))) {
    return incompleto(listar([[!composicao, "composição"], [!ecogenicidade, "ecogenicidade"], [!margens, "margens"], [!forma, "forma"]]))
  }
  // Espongiforme fecha em 0 ponto: as outras categorias não somam nem são exigidas.
  const itens = [composicao, ecogenicidade, margens, forma, ...FOCOS.filter((f) => e.focos[f.key])].filter((i) => i !== null)
  const pontos = espongiforme ? 0 : itens.reduce((soma, i) => soma + i.valor, 0)
  const tr = categoriaPorPontos(pontos)

  const s = positivo(e.tamanho)
  // A categoria não depende do tamanho; a conduta de TR3 em diante depende.
  const cond: [string, string] | null = !(tr in LIMIARES)
    ? ["Sem seguimento rotineiro", "Categoria de baixo risco."]
    : s === null ? null : conduta(tr, s)

  const local = e.lobo.trim() ? ` no lobo ${e.lobo.trim()}` : /^s/i.test(e.istmo.trim()) ? " no istmo" : ""
  const tam = s === null ? "" : `, medindo ${e.tamanho.trim()} cm`
  const obs = e.observacao.trim() ? ` ${e.observacao.trim()}` : ""
  const descricao = itens.map((i) => i.texto).join(", ")
  const descrito = descricao.charAt(0).toUpperCase() + descricao.slice(1)
  return completo(
    [`Pontos: ${pontos}`, `Categoria: ${tr}`, ...(cond ? [`Conduta: ${cond[0]}`, cond[1]] : ["Informe o tamanho para ver a conduta"])],
    `${descrito}${local}${tam}.${obs} Categoria ${tr} (total ${pontos} pontos).${cond ? ` ${cond[0]}. ${cond[1]}` : ""}`,
  )
}
