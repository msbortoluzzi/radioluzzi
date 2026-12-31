"use client"

import { useState } from "react"
import { pancreas, type EntradaPancreas } from "@/calculos/pancreas"
import { Caixa, Medida, Regras, Selecao } from "@/components/campos"
import ResultadoCalculo from "@/components/resultado-calculo"

const VAZIO: EntradaPancreas = { idade: "", diametro: "", ducto: "", multiplas: false, ductoDilatado: false, parede: false, noduloMural: false, solido: false, ictericia: false }

export default function IncidentalPancreasPage() {
  const [e, setE] = useState(VAZIO)
  const mudar = (parte: Partial<EntradaPancreas>) => setE((atual) => ({ ...atual, ...parte }))

  return (
    <div className="space-y-6 max-w-4xl text-texto">
      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">Cisto pancreático incidental (ACR)</h1>
        <p className="text-sm text-suave">ACR 2017, para cisto incidental em paciente assintomático.</p>
      </div>

      <section className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-linha bg-painel p-4 space-y-3 text-sm">
          <Medida rotulo="Idade (anos)" valor={e.idade} onMudar={(idade) => mudar({ idade })} />
          <Medida rotulo="Maior diâmetro (cm)" valor={e.diametro} onMudar={(diametro) => mudar({ diametro })} />
          <Selecao rotulo="Comunica com o ducto principal?" valor={e.ducto} onMudar={(ducto) => mudar({ ducto })} opcoes={[["", "Escolha…"], ["sim", "Sim"], ["nao", "Não ou indefinido"]]} />
          <Caixa rotulo="Múltiplos cistos" marcado={e.multiplas} onMudar={(multiplas) => mudar({ multiplas })} />
          <p className="font-semibold text-texto">Sinais de alarme</p>
          <Caixa rotulo="Ducto principal ≥7 mm" marcado={e.ductoDilatado} onMudar={(ductoDilatado) => mudar({ ductoDilatado })} />
          <Caixa rotulo="Parede espessa ou com realce" marcado={e.parede} onMudar={(parede) => mudar({ parede })} />
          <Caixa rotulo="Nódulo mural" marcado={e.noduloMural} onMudar={(noduloMural) => mudar({ noduloMural })} />
          <Caixa rotulo="Componente sólido com realce" marcado={e.solido} onMudar={(solido) => mudar({ solido })} />
          <Caixa rotulo="Icterícia obstrutiva" marcado={e.ictericia} onMudar={(ictericia) => mudar({ ictericia })} />
        </div>

        <Regras
          itens={[
            "<1,5 cm: antes dos 65 anos, anual por 5 anos e depois a cada 2 anos por 4 anos; de 65 a 79, a cada 2 anos.",
            "1,5 a 2,5 cm com comunicação: até 1,9 cm, anual por 5 anos e depois a cada 2 anos por 4; de 2,0 a 2,5 cm, a cada 6 meses por 2 anos, anual por 2 e a cada 2 anos por mais 6.",
            "1,5 a 2,5 cm sem comunicação definida: imagem a intervalos curtos ou ecoendoscopia com punção.",
            ">2,5 cm: com sinal de alarme, ecoendoscopia com punção e avaliação cirúrgica; sem sinal, seguimento cuidadoso.",
            "80 anos ou mais: decisão individual. Não seguir quem não seria tratado.",
            "Crescimento: 100% se <0,5 cm; 50% se 0,5 a <1,5 cm; 20% se ≥1,5 cm.",
          ]}
          nota="O seguimento termina por volta dos 80 anos ou com 9 a 10 anos de estabilidade. Cisto ≥3 cm também é achado preocupante. Para os intervalos que não aparecem aqui, ver os fluxogramas do ACR."
        />
      </section>

      <ResultadoCalculo resultado={pancreas(e)} onLimpar={() => setE(VAZIO)} referencia="pancreas" />
    </div>
  )
}
