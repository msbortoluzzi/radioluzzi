"use client"

import { useState } from "react"
import { aastRim, type EntradaRim } from "@/calculos/aast"
import { Caixa, Regras, Selecao } from "@/components/campos"
import ResultadoCalculo from "@/components/resultado-calculo"

const VAZIO: EntradaRim = { hematoma: "nenhum", laceracao: "nenhuma", sangramento: "nao", coletor: false, segmentar: false, hilar: false, destroco: false }

export default function AastRimTraumaPage() {
  const [e, setE] = useState(VAZIO)
  const mudar = (parte: Partial<EntradaRim>) => setE((atual) => ({ ...atual, ...parte }))

  return (
    <div className="space-y-6 max-w-4xl text-texto">
      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">AAST rim: trauma (2018)</h1>
        <p className="text-sm text-suave">AAST 2018, graus I a V. Existe revisão de 2025, ainda não usada aqui.</p>
      </div>

      <section className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-linha bg-painel p-4 space-y-3 text-sm">
          <Selecao rotulo="Hematoma" valor={e.hematoma} onMudar={(hematoma) => mudar({ hematoma })} opcoes={[["nenhum", "Nenhum"], ["subcapsular", "Subcapsular ou contusão"], ["perirrenal", "Perirrenal, confinado à fáscia de Gerota"]]} />
          <Selecao rotulo="Laceração" valor={e.laceracao} onMudar={(laceracao) => mudar({ laceracao })} opcoes={[["nenhuma", "Nenhuma"], ["<=1", "≤1 cm"], [">1", ">1 cm"]]} />
          <Selecao rotulo="Lesão vascular ou sangramento ativo" valor={e.sangramento} onMudar={(sangramento) => mudar({ sangramento })} opcoes={[["nao", "Não"], ["contido", "Contido na fáscia de Gerota"], ["alem", "Além da fáscia de Gerota"]]} />
          <Caixa rotulo="Lesão do sistema coletor (extravasamento urinário)" marcado={e.coletor} onMudar={(coletor) => mudar({ coletor })} />
          <Caixa rotulo="Infarto ou lesão vascular segmentar" marcado={e.segmentar} onMudar={(segmentar) => mudar({ segmentar })} />
          <Caixa rotulo="Lesão hilar com desvascularização" marcado={e.hilar} onMudar={(hilar) => mudar({ hilar })} />
          <Caixa rotulo="Rim destroçado" marcado={e.destroco} onMudar={(destroco) => mudar({ destroco })} />
        </div>

        <Regras
          itens={[
            "I: hematoma subcapsular ou contusão.",
            "II: hematoma perirrenal confinado à Gerota ou laceração ≤1 cm.",
            "III: laceração >1 cm sem lesão do coletor, ou sangramento contido na Gerota.",
            "IV: lesão do sistema coletor, lesão ou infarto segmentar, ou sangramento além da Gerota.",
            "V: rim destroçado ou lesão hilar com desvascularização.",
          ]}
          nota="Vale o maior grau presente em cada rim. As fontes divergem sobre subir um grau com lesões múltiplas. Correlacionar com a hemodinâmica."
        />
      </section>

      <ResultadoCalculo resultado={aastRim(e)} onLimpar={() => setE(VAZIO)} referencia="aastRim" />
    </div>
  )
}
