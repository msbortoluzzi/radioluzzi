"use client"

import { useState } from "react"
import { bosniak, type EntradaBosniak } from "@/calculos/bosniak"
import { Caixa, Medida, Regras, Selecao } from "@/components/campos"
import ResultadoCalculo from "@/components/resultado-calculo"

const VAZIO: EntradaBosniak = { conteudo: "", septos: "", espessura: "", realce: "", irregular: false, nodulo: false, calcificacao: false, tamanho: "" }

export default function BosniakPage() {
  const [e, setE] = useState(VAZIO)
  const mudar = (parte: Partial<EntradaBosniak>) => setE((atual) => ({ ...atual, ...parte }))

  return (
    <div className="space-y-6 max-w-4xl text-texto">
      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">Bosniak v2019 (cisto renal)</h1>
        <p className="text-sm text-suave">Para massa cística renal. O tamanho não muda a classe.</p>
      </div>

      <section className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-linha bg-painel p-4 space-y-3 text-sm">
          <Selecao rotulo="Conteúdo" valor={e.conteudo} onMudar={(conteudo) => mudar({ conteudo })} opcoes={[["", "Escolha…"], ["simples", "Líquido simples homogêneo (−9 a 20 UH)"], ["denso", "Homogêneo e denso, sem realce (ex.: ≥70 UH sem contraste)"], ["heterogeneo_t1", "RM: heterogêneo com hipersinal em T1 com saturação de gordura"]]} />
          <Selecao rotulo="Septos" valor={e.septos} onMudar={(septos) => mudar({ septos })} opcoes={[["", "Escolha…"], ["0", "Nenhum"], ["1-3", "1 a 3"], ["4+", "4 ou mais"]]} />
          <Selecao rotulo="Maior espessura da parede ou dos septos" valor={e.espessura} onMudar={(espessura) => mudar({ espessura })} opcoes={[["", "Escolha…"], ["2", "Fina, até 2 mm"], ["3", "3 mm"], ["4", "4 mm ou mais"]]} />
          <Selecao rotulo="Realce da parede ou dos septos" valor={e.realce} onMudar={(realce) => mudar({ realce })} opcoes={[["", "Escolha…"], ["sim", "Sim"], ["nao", "Não"]]} />
          <Caixa rotulo="Parede ou septo irregular (saliências ≤3 mm, ângulo obtuso)" marcado={e.irregular} onMudar={(irregular) => mudar({ irregular })} />
          <Caixa rotulo="Nódulo com realce (≥4 mm com ângulo obtuso, ou qualquer tamanho com ângulo agudo)" marcado={e.nodulo} onMudar={(nodulo) => mudar({ nodulo })} />
          <Caixa rotulo="Calcificação" marcado={e.calcificacao} onMudar={(calcificacao) => mudar({ calcificacao })} />
          <Medida rotulo="Maior diâmetro (cm), opcional" valor={e.tamanho} onMudar={(tamanho) => mudar({ tamanho })} />
        </div>

        <Regras
          itens={[
            "I: líquido simples, parede fina e lisa (≤2 mm), sem septo nem calcificação.",
            "II: 1 a 3 septos finos, calcificação de qualquer tipo, ou conteúdo denso homogêneo.",
            "IIF: 4 ou mais septos finos com realce, ou parede ou septo liso de 3 mm com realce.",
            "III: parede ou septo com realce, de 4 mm ou mais ou irregular.",
            "IV: nódulo com realce.",
            "Seguimento do IIF: 6 e 12 meses, depois anual até 5 anos.",
          ]}
          nota="Não usar se mais de 25% da massa for sólida com realce: nesse caso é massa sólida."
        />
      </section>

      <ResultadoCalculo resultado={bosniak(e)} onLimpar={() => setE(VAZIO)} referencia="bosniak" />
    </div>
  )
}
