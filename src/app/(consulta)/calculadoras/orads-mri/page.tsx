"use client"

import { useState } from "react"
import { TIPOS_RM, oradsMri, type EntradaOradsMri } from "@/calculos/orads-mri"
import { Caixa, Medida, Regras, Selecao } from "@/components/campos"
import ResultadoCalculo from "@/components/resultado-calculo"

const VAZIO: EntradaOradsMri = { tipo: "", curva: "", tamanho: "", peritonio: false }

const TIPOS = [["", "Escolha…"], ...Object.entries(TIPOS_RM)] as [EntradaOradsMri["tipo"], string][]

export default function OradsMriPage() {
  const [e, setE] = useState(VAZIO)
  const mudar = (parte: Partial<EntradaOradsMri>) => setE((atual) => ({ ...atual, ...parte }))

  return (
    <div className="space-y-6 max-w-4xl text-texto">
      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">O-RADS MRI</h1>
        <p className="text-sm text-suave">O-RADS para ressonância de lesão anexial.</p>
      </div>

      <section className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-linha bg-painel p-4 space-y-3 text-sm">
          <Selecao rotulo="Tipo de lesão" valor={e.tipo} onMudar={(tipo) => mudar({ tipo })} opcoes={TIPOS} />
          {e.tipo === "solido" && <Selecao rotulo="Curva de realce do tecido sólido" valor={e.curva} onMudar={(curva) => mudar({ curva })} opcoes={[["", "Escolha…"], ["baixo", "DCE: baixo risco (sobe devagar, sem platô)"], ["intermediario", "DCE: intermediária (platô, sobe menos que o miométrio)"], ["alto", "DCE: alto risco (sobe mais rápido que o miométrio)"], ["sem_menor", "Sem DCE: realce ≤ miométrio em 30–40 s"], ["sem_maior", "Sem DCE: realce > miométrio em 30–40 s"]]} />}
          <Medida rotulo="Maior diâmetro (cm), opcional" valor={e.tamanho} onMudar={(tamanho) => mudar({ tamanho })} />
          <Caixa rotulo="Nodularidade ou espessamento irregular do peritônio, mesentério ou omento" marcado={e.peritonio} onMudar={(peritonio) => mudar({ peritonio })} />
        </div>

        <Regras
          itens={[
            "1: achado fisiológico na pré-menopausa.",
            "2 (<0,5% de malignidade): cisto sem realce da parede, cisto simples ou endometrioma, gordura sem tecido sólido, sólido escuro em T2 e DWI.",
            "3 (~5%): cisto proteináceo, hemorrágico ou mucinoso; multilocular liso; tecido sólido com curva de baixo risco.",
            "4 (~50%): tecido sólido com curva intermediária, ou realce até o do miométrio sem DCE; gordura com muito tecido sólido.",
            "5 (~90%): curva de alto risco, realce maior que o do miométrio sem DCE, ou doença peritoneal.",
          ]}
          nota="Contar papilas não muda o escore: o que decide é o tecido sólido com realce e a curva."
        />
      </section>

      <ResultadoCalculo resultado={oradsMri(e)} onLimpar={() => setE(VAZIO)} referencia="oradsMri" />
    </div>
  )
}
