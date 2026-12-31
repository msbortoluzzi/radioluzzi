"use client"

import { useState } from "react"
import { lungRads, type EntradaLungRads } from "@/calculos/lung-rads"
import { Caixa, Medida, Regras, Selecao } from "@/components/campos"
import ResultadoCalculo from "@/components/resultado-calculo"

const VAZIO: EntradaLungRads = { tipo: "", situacao: "", diametro: "", solido: "", suspeito: false }

export default function LungRadsPage() {
  const [e, setE] = useState(VAZIO)
  const mudar = (parte: Partial<EntradaLungRads>) => setE((atual) => ({ ...atual, ...parte }))

  return (
    <div className="space-y-6 max-w-4xl text-texto">
      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">Lung-RADS (LDCT)</h1>
        <p className="text-sm text-suave">Lung-RADS v2022, para triagem de câncer de pulmão.</p>
      </div>

      <section className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-linha bg-painel p-4 space-y-3 text-sm">
          <Selecao rotulo="Tipo do nódulo" valor={e.tipo} onMudar={(tipo) => mudar({ tipo })} opcoes={[["", "Escolha…"], ["solido", "Sólido"], ["part-solido", "Part-sólido"], ["vidro-fosco", "Vidro fosco (puro)"]]} />
          <Selecao rotulo="Situação" valor={e.situacao} onMudar={(situacao) => mudar({ situacao })} opcoes={[["", "Escolha…"], ["basal", "Exame inicial (basal)"], ["estavel", "Estável ou menor no controle recomendado"], ["novo", "Novo"], ["cresceu", "Cresceu >1,5 mm em até 12 meses"]]} />
          <Medida rotulo="Diâmetro médio (mm)" valor={e.diametro} onMudar={(diametro) => mudar({ diametro })} />
          {e.tipo === "part-solido" && <Medida rotulo="Componente sólido, diâmetro médio (mm)" valor={e.solido} onMudar={(solido) => mudar({ solido })} />}
          <Caixa rotulo="Achado suspeito extra (espiculação, linfonodomegalia, metástase, vidro fosco que dobrou em 1 ano)" marcado={e.suspeito} onMudar={(suspeito) => mudar({ suspeito })} />
        </div>

        <Regras
          itens={[
            "Sólido basal: <6 mm = 2; 6 a <8 = 3; 8 a <15 = 4A; ≥15 = 4B.",
            "Sólido novo: <4 mm = 2; 4 a <6 = 3; 6 a <8 = 4A; ≥8 = 4B. Em crescimento: <8 = 4A; ≥8 = 4B.",
            "Part-sólido basal: total <6 mm = 2; componente sólido <6 = 3; 6 a <8 = 4A; ≥8 = 4B.",
            "Part-sólido novo com total <6 mm = 3. Componente sólido novo ou em crescimento: <4 mm = 4A; ≥4 = 4B.",
            "Vidro fosco: <30 mm = 2; ≥30 = 3 no basal ou se novo, 2 se estável ou de crescimento lento.",
            "Estável no controle: 3 passa a 2 e 4A passa a 3. Categoria 3 ou 4 com achado suspeito extra = 4X.",
          ]}
          nota="Não cobre nódulo de via aérea, cisto atípico nem achado inflamatório. Nódulo sólido ou part-sólido de crescimento lento pode ser 4B."
        />
      </section>

      <ResultadoCalculo resultado={lungRads(e)} onLimpar={() => setE(VAZIO)} referencia="lungRads" />
    </div>
  )
}
