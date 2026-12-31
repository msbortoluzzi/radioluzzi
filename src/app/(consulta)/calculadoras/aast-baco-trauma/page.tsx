"use client"

import { useState } from "react"
import { aastBaco, type EntradaBaco } from "@/calculos/aast"
import { Caixa, Regras, Selecao } from "@/components/campos"
import ResultadoCalculo from "@/components/resultado-calculo"

const VAZIO: EntradaBaco = { hematoma: "nenhum", hematomaExpansivo: false, laceracao: "nenhuma", sangramento: "nao", segmentar: false, hilar: false, destroco: false }

export default function AastBacoTraumaPage() {
  const [e, setE] = useState(VAZIO)
  const mudar = (parte: Partial<EntradaBaco>) => setE((atual) => ({ ...atual, ...parte }))

  return (
    <div className="space-y-6 max-w-4xl text-texto">
      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">AAST baço: trauma</h1>
        <p className="text-sm text-suave">AAST 2018, graus I a V.</p>
      </div>

      <section className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-linha bg-painel p-4 space-y-3 text-sm">
          <Selecao rotulo="Hematoma" valor={e.hematoma} onMudar={(hematoma) => mudar({ hematoma })} opcoes={[["nenhum", "Nenhum"], ["subcapsular<10", "Subcapsular <10%"], ["subcapsular10-50", "Subcapsular 10–50%"], ["subcapsular>50/rupto", "Subcapsular >50% ou roto"], ["intraparenquimatoso<5", "Intraparenquimatoso <5 cm"], ["intraparenquimatoso>5", "Intraparenquimatoso ≥5 cm ou roto"]]} />
          {e.hematoma !== "nenhum" && <Caixa rotulo="Hematoma expansivo" marcado={e.hematomaExpansivo} onMudar={(hematomaExpansivo) => mudar({ hematomaExpansivo })} />}
          <Selecao rotulo="Laceração" valor={e.laceracao} onMudar={(laceracao) => mudar({ laceracao })} opcoes={[["nenhuma", "Nenhuma"], ["<1", "<1 cm"], ["1-3", "1–3 cm"], [">3", ">3 cm"]]} />
          <Selecao rotulo="Lesão vascular ou sangramento ativo" valor={e.sangramento} onMudar={(sangramento) => mudar({ sangramento })} opcoes={[["nao", "Não"], ["contido", "Contido na cápsula"], ["peritonio", "Para o peritônio"]]} />
          <Caixa rotulo="Laceração de vasos segmentares ou hilares, >25% desvascularizado" marcado={e.segmentar} onMudar={(segmentar) => mudar({ segmentar })} />
          <Caixa rotulo="Lesão hilar com desvascularização do baço" marcado={e.hilar} onMudar={(hilar) => mudar({ hilar })} />
          <Caixa rotulo="Baço destroçado" marcado={e.destroco} onMudar={(destroco) => mudar({ destroco })} />
        </div>

        <Regras
          itens={[
            "I: hematoma subcapsular <10% ou laceração <1 cm.",
            "II: subcapsular 10–50%, intraparenquimatoso <5 cm ou laceração 1–3 cm.",
            "III: subcapsular >50% ou roto, intraparenquimatoso ≥5 cm ou laceração >3 cm.",
            "IV: lesão vascular ou sangramento contido na cápsula, ou >25% desvascularizado.",
            "V: sangramento para o peritônio, baço destroçado ou desvascularizado.",
          ]}
          nota="Com lesões múltiplas, subir um grau até o III. Correlacionar com a hemodinâmica."
        />
      </section>

      <ResultadoCalculo resultado={aastBaco(e)} onLimpar={() => setE(VAZIO)} referencia="aastBaco" />
    </div>
  )
}
