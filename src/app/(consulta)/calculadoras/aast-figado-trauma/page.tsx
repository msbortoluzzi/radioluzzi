"use client"

import { useState } from "react"
import { aastFigado, type EntradaFigado } from "@/calculos/aast"
import ResultadoCalculo from "@/components/resultado-calculo"

const VAZIO: EntradaFigado = {
  hematoma: "nenhum",
  laceracao: "nenhuma",
  extravasamento: false,
  disrupcao: "nenhuma",
  lesaoVascular: false,
}

export default function AastFigadoTraumaPage() {
  const [e, setE] = useState(VAZIO)
  const mudar = (parte: Partial<EntradaFigado>) => setE((atual) => ({ ...atual, ...parte }))

  return (
    <div className="space-y-6 max-w-4xl text-texto">
      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">AAST fígado — trauma</h1>
        <p className="text-sm text-suave">Classificação simplificada (I–VI) para lesão hepática.</p>
      </div>

      <section className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-linha bg-painel p-4 space-y-3 text-sm">
          <div className="space-y-2">
            <p className="font-semibold text-texto">Hematoma</p>
            <select
              value={e.hematoma}
              onChange={(ev) => mudar({ hematoma: ev.target.value as EntradaFigado["hematoma"] })}
              className="w-full rounded-md border border-linha bg-fundo text-texto px-3 py-2"
            >
              <option value="nenhum">Nenhum</option>
              <option value="subcapsular<10">Subcapsular &lt;10%</option>
              <option value="subcapsular10-50">Subcapsular 10–50%</option>
              <option value="subcapsular>50/expansivo">Subcapsular &gt;50%/expansivo</option>
              <option value="intraparenquimatoso">Intraparenquimatoso</option>
            </select>
          </div>

          <div className="space-y-2">
            <p className="font-semibold text-texto">Laceração</p>
            <select
              value={e.laceracao}
              onChange={(ev) => mudar({ laceracao: ev.target.value as EntradaFigado["laceracao"] })}
              className="w-full rounded-md border border-linha bg-fundo text-texto px-3 py-2"
            >
              <option value="nenhuma">Nenhuma</option>
              <option value="<1">&lt;1 cm</option>
              <option value="1-3">1–3 cm</option>
              <option value=">3">&gt;3 cm</option>
            </select>
            <label className="inline-flex items-center gap-2 text-texto">
              <input type="checkbox" checked={e.extravasamento} onChange={(ev) => mudar({ extravasamento: ev.target.checked })} />
              Extravasamento ativo
            </label>
          </div>

          <div className="space-y-2">
            <p className="font-semibold text-texto">Disrupção / vascular</p>
            <select
              value={e.disrupcao}
              onChange={(ev) => mudar({ disrupcao: ev.target.value as EntradaFigado["disrupcao"] })}
              className="w-full rounded-md border border-linha bg-fundo text-texto px-3 py-2"
            >
              <option value="nenhuma">Nenhuma</option>
              <option value="25-75">Disrupção 25–75% lobo / &gt;1 segmento</option>
              <option value=">75">Disrupção &gt;75% lobo</option>
              <option value="avulsao">Avulsão / desvascularização</option>
            </select>
            <label className="inline-flex items-center gap-2 text-texto">
              <input type="checkbox" checked={e.lesaoVascular} onChange={(ev) => mudar({ lesaoVascular: ev.target.checked })} />
              Lesão vascular/hilar
            </label>
          </div>
        </div>

        <div className="rounded-lg border border-linha bg-painel p-4 space-y-2 text-sm">
          <p className="font-semibold text-texto">Regras resumidas</p>
          <ul className="list-disc pl-5 text-suave text-sm space-y-1.5">
            <li>I: hematoma &lt;10% ou laceração &lt;1 cm.</li>
            <li>II: hematoma 10–50% ou intraparenquimatoso pequeno; laceração 1–3 cm sem extravasamento.</li>
            <li>III: hematoma &gt;50%/expansivo ou laceração &gt;3 cm; extravasamento.</li>
            <li>IV: disrupção 25–75% de um lobo ou &gt;1 segmento em um lobo.</li>
            <li>V/VI: disrupção &gt;75%, lesão hilar/vascular, ou avulsão.</li>
          </ul>
          <p className="text-xs text-suave">Simplificado; correlacionar com hemodinâmica e protocolo de trauma.</p>
        </div>
      </section>

      <ResultadoCalculo resultado={aastFigado(e)} onLimpar={() => setE(VAZIO)} referencia="aastFigado" />
    </div>
  )
}
