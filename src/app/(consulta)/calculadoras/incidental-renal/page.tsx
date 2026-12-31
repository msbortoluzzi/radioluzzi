"use client"

import { useState } from "react"
import { massaRenal, type EntradaMassaRenal } from "@/calculos/massa-renal"
import { Caixa, Medida, Regras, Selecao } from "@/components/campos"
import ResultadoCalculo from "@/components/resultado-calculo"

const VAZIO: EntradaMassaRenal = { tipo: "", realce: "", homogenea: "", uh: "", fase: "", tamanho: "", sintomas: false, trombose: false, metastatico: false }

export default function IncidentalRenalPage() {
  const [e, setE] = useState(VAZIO)
  const mudar = (parte: Partial<EntradaMassaRenal>) => setE((atual) => ({ ...atual, ...parte }))

  return (
    <div className="space-y-6 max-w-4xl text-texto">
      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">Massa renal incidental (ACR)</h1>
        <p className="text-sm text-suave">ACR 2018, para achado incidental em TC.</p>
      </div>

      <section className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-linha bg-painel p-4 space-y-3 text-sm">
          <Selecao rotulo="Tipo da lesão" valor={e.tipo} onMudar={(tipo) => mudar({ tipo })} opcoes={[["", "Escolha…"], ["indeterminado", "Ainda não caracterizada"], ["cisto", "Cística"], ["solido", "Sólida com realce"], ["gordura", "Com gordura macroscópica"]]} />
          {e.tipo === "cisto" && <Selecao rotulo="Realce" valor={e.realce} onMudar={(realce) => mudar({ realce })} opcoes={[["", "Escolha…"], ["sim", "Sim"], ["nao", "Não"]]} />}
          {e.tipo === "indeterminado" && <Selecao rotulo="Homogênea?" valor={e.homogenea} onMudar={(homogenea) => mudar({ homogenea })} opcoes={[["", "Escolha…"], ["sim", "Sim"], ["nao", "Não"]]} />}
          {e.tipo === "indeterminado" && e.homogenea === "sim" && (
            <>
              <Medida rotulo="Atenuação (UH)" valor={e.uh} onMudar={(uh) => mudar({ uh })} />
              <Selecao rotulo="Fase da medida" valor={e.fase} onMudar={(fase) => mudar({ fase })} opcoes={[["", "Escolha…"], ["sem", "Sem contraste"], ["com", "Com contraste"]]} />
            </>
          )}
          <Medida rotulo="Maior diâmetro (cm)" valor={e.tamanho} onMudar={(tamanho) => mudar({ tamanho })} />
          {e.tipo === "gordura" && <Caixa rotulo="Sintomática, crescimento rápido ou aneurisma >5 mm" marcado={e.sintomas} onMudar={(sintomas) => mudar({ sintomas })} />}
          <Caixa rotulo="Trombo em veia renal/VCI" marcado={e.trombose} onMudar={(trombose) => mudar({ trombose })} />
          <Caixa rotulo="Paciente oncológico (metástase possível)" marcado={e.metastatico} onMudar={(metastatico) => mudar({ metastatico })} />
        </div>

        <Regras
          itens={[
            "Homogênea de −10 a 20 UH, ou ≥70 UH sem contraste: benigna, sem seguimento.",
            "Homogênea de 21 a 69 UH, ou heterogênea: caracterizar com TC ou RM sem e com contraste.",
            "Cística com realce: classificar pelo Bosniak.",
            "Sólida <1 cm: controle semestral, depois anual, até passar de 1 cm. 1 a 4 cm: urologia, considerar biópsia. >4 cm: tratamento.",
            "Com gordura: <4 cm e assintomática, sem seguimento; ≥4 cm ou sintomática, urologia.",
            "Trombo ou paciente oncológico: estadiar e encaminhar.",
          ]}
          nota="Lesão muito pequena para caracterizar e com aspecto de cisto simples costuma ser benigna. Considerar expectativa de vida e comorbidades."
        />
      </section>

      <ResultadoCalculo resultado={massaRenal(e)} onLimpar={() => setE(VAZIO)} referencia="massaRenal" />
    </div>
  )
}
