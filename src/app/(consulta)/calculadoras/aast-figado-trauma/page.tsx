"use client"

import { useState } from "react"
import { aastFigado, type EntradaFigado } from "@/calculos/aast"
import { Caixa, Regras, Selecao } from "@/components/campos"
import ResultadoCalculo from "@/components/resultado-calculo"

const VAZIO: EntradaFigado = { hematoma: "nenhum", laceracao: "nenhuma", sangramento: "nao", disrupcao: "nenhuma", venosa: false }

export default function AastFigadoTraumaPage() {
  const [e, setE] = useState(VAZIO)
  const mudar = (parte: Partial<EntradaFigado>) => setE((atual) => ({ ...atual, ...parte }))

  return (
    <div className="space-y-6 max-w-4xl text-texto">
      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">AAST fígado: trauma</h1>
        <p className="text-sm text-suave">AAST 2018, graus I a V.</p>
      </div>

      <section className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-linha bg-painel p-4 space-y-3 text-sm">
          <Selecao rotulo="Hematoma" valor={e.hematoma} onMudar={(hematoma) => mudar({ hematoma })} opcoes={[["nenhum", "Nenhum"], ["subcapsular<10", "Subcapsular <10%"], ["subcapsular10-50", "Subcapsular 10–50%"], ["subcapsular>50/roto", "Subcapsular >50% ou roto"], ["intraparenquimatoso<10", "Intraparenquimatoso <10 cm"], ["intraparenquimatoso>10", "Intraparenquimatoso >10 cm ou roto"]]} />
          <Selecao rotulo="Laceração" valor={e.laceracao} onMudar={(laceracao) => mudar({ laceracao })} opcoes={[["nenhuma", "Nenhuma"], ["<1", "<1 cm"], ["1-3", "1–3 cm"], [">3", ">3 cm"]]} />
          <Selecao rotulo="Lesão vascular ou sangramento ativo" valor={e.sangramento} onMudar={(sangramento) => mudar({ sangramento })} opcoes={[["nao", "Não"], ["contido", "Contido no parênquima"], ["peritonio", "Para o peritônio"]]} />
          <Selecao rotulo="Disrupção do parênquima" valor={e.disrupcao} onMudar={(disrupcao) => mudar({ disrupcao })} opcoes={[["nenhuma", "Nenhuma"], ["25-75", "25–75% de um lobo"], [">75", ">75% de um lobo"]]} />
          <Caixa rotulo="Lesão venosa justa-hepática (cava retro-hepática, veias hepáticas)" marcado={e.venosa} onMudar={(venosa) => mudar({ venosa })} />
        </div>

        <Regras
          itens={[
            "I: hematoma subcapsular <10% ou laceração <1 cm.",
            "II: subcapsular 10–50%, intraparenquimatoso <10 cm ou laceração 1–3 cm.",
            "III: subcapsular >50% ou roto, intraparenquimatoso >10 cm, laceração >3 cm, ou sangramento contido no parênquima.",
            "IV: disrupção de 25–75% de um lobo ou sangramento para o peritônio.",
            "V: disrupção >75% de um lobo ou lesão venosa justa-hepática.",
          ]}
          nota="Não há grau VI na versão 2018. Com lesões múltiplas, subir um grau até o III. Correlacionar com a hemodinâmica."
        />
      </section>

      <ResultadoCalculo resultado={aastFigado(e)} onLimpar={() => setE(VAZIO)} referencia="aastFigado" />
    </div>
  )
}
