"use client"

import { useState } from "react"
import { TIPOS_US, usaColor, usaPapilas, usaSombra, oradsUs, type EntradaOradsUs } from "@/calculos/orads-us"
import { Caixa, Medida, Regras, Selecao } from "@/components/campos"
import ResultadoCalculo from "@/components/resultado-calculo"

const VAZIO: EntradaOradsUs = { tipo: "", menopausa: "", tamanho: "", color: "", papilas: "", sombra: "", ascite: false, bilateral: false }

const TIPOS = [["", "Escolha…"], ...Object.entries(TIPOS_US)] as [EntradaOradsUs["tipo"], string][]

export default function OradsUsPage() {
  const [e, setE] = useState(VAZIO)
  const mudar = (parte: Partial<EntradaOradsUs>) => setE((atual) => ({ ...atual, ...parte }))

  return (
    <div className="space-y-6 max-w-4xl text-texto">
      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">O-RADS US</h1>
        <p className="text-sm text-suave">O-RADS para ultrassom de lesão anexial.</p>
      </div>

      <section className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-linha bg-painel p-4 space-y-3 text-sm">
          <Selecao rotulo="Menopausa" valor={e.menopausa} onMudar={(menopausa) => mudar({ menopausa })} opcoes={[["", "Escolha…"], ["pre", "Pré-menopausa"], ["pos", "Pós-menopausa"]]} />
          <Selecao rotulo="Tipo de lesão" valor={e.tipo} onMudar={(tipo) => mudar({ tipo })} opcoes={TIPOS} />
          <Medida rotulo="Maior diâmetro (cm)" valor={e.tamanho} onMudar={(tamanho) => mudar({ tamanho })} />
          {usaColor(e.tipo) && <Selecao rotulo="Color score" valor={e.color} onMudar={(color) => mudar({ color })} opcoes={[["", "Escolha…"], ["1", "1: sem fluxo"], ["2", "2: escasso"], ["3", "3: moderado"], ["4", "4: abundante"]]} />}
          {usaPapilas(e.tipo) && <Selecao rotulo="Projeções papilares" valor={e.papilas} onMudar={(papilas) => mudar({ papilas })} opcoes={[["", "Escolha…"], ["0-3", "Nenhuma a 3"], ["4+", "4 ou mais"]]} />}
          {usaSombra(e) && <Selecao rotulo="Sombra acústica" valor={e.sombra} onMudar={(sombra) => mudar({ sombra })} opcoes={[["", "Escolha…"], ["sim", "Sim"], ["nao", "Não"]]} />}
          <Caixa rotulo="Ascite ou nódulos peritoneais" marcado={e.ascite} onMudar={(ascite) => mudar({ ascite })} />
          <Caixa rotulo="Bilateral" marcado={e.bilateral} onMudar={(bilateral) => mudar({ bilateral })} />
        </div>

        <Regras
          itens={[
            "1: cisto simples ≤3 cm na pré-menopausa.",
            "2: cisto simples, unilocular liso ou bilocular liso <10 cm; lesão benigna típica <10 cm.",
            "3: os mesmos com ≥10 cm; unilocular irregular; multilocular liso <10 cm com color 1–3; sólida lisa com color 1, ou 2–3 com sombra.",
            "4: multilocular liso ≥10 cm ou color 4; bi ou multilocular irregular; unilocular com sólido e até 3 papilas; bi ou multilocular com sólido e color 1–2; sólida lisa com color 2–3.",
            "5: 4 ou mais papilas; bi ou multilocular com sólido e color 3–4; sólida lisa com color 4; sólida irregular; ascite ou nódulos peritoneais.",
          ]}
          nota="Papila: projeção sólida de pelo menos 3 mm para dentro do cisto. Confirmar com a tabela completa do ACR."
        />
      </section>

      <ResultadoCalculo resultado={oradsUs(e)} onLimpar={() => setE(VAZIO)} referencia="oradsUs" />
    </div>
  )
}
