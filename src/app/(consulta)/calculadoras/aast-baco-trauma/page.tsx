"use client"

import { useState } from "react"
import { aastBaco, type EntradaBaco } from "@/calculos/aast"
import ResultadoCalculo from "@/components/resultado-calculo"

const VAZIO: EntradaBaco = {
  hematoma: "nenhum",
  hematomaExpansivo: false,
  laceracao: "nenhuma",
  extravasamento: false,
  segmentar: false,
  hilar: false,
  destroco: false,
}

export default function AastBacoTraumaPage() {
  const [e, setE] = useState(VAZIO)
  const mudar = (parte: Partial<EntradaBaco>) => setE((atual) => ({ ...atual, ...parte }))

  return (
    <div className="space-y-6 max-w-4xl text-texto">
      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">AAST baço — trauma</h1>
        <p className="text-sm text-suave">Classificação simplificada (I–V) para lesão esplênica.</p>
      </div>

      <section className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-linha bg-painel p-4 space-y-3 text-sm">
          <div className="space-y-2">
            <p className="font-semibold text-texto">Hematoma</p>
            <select
              value={e.hematoma}
              onChange={(ev) => mudar({ hematoma: ev.target.value as EntradaBaco["hematoma"] })}
              className="w-full rounded-md border border-linha bg-fundo text-texto px-3 py-2"
            >
              <option value="nenhum">Nenhum</option>
              <option value="subcapsular<10">Subcapsular &lt;10%</option>
              <option value="subcapsular10-50">Subcapsular 10–50%</option>
              <option value="subcapsular>50/rupto">Subcapsular &gt;50% ou roto</option>
              <option value="intraparenquimatoso<5">Intraparenquimatoso &lt;5 cm</option>
              <option value="intraparenquimatoso>5">Intraparenquimatoso &gt;5 cm/expansivo</option>
            </select>
            {e.hematoma !== "nenhum" && (
              <label className="inline-flex items-center gap-2 text-texto">
                <input type="checkbox" checked={e.hematomaExpansivo} onChange={(ev) => mudar({ hematomaExpansivo: ev.target.checked })} />
                Expansivo?
              </label>
            )}
          </div>

          <div className="space-y-2">
            <p className="font-semibold text-texto">Laceração</p>
            <select
              value={e.laceracao}
              onChange={(ev) => mudar({ laceracao: ev.target.value as EntradaBaco["laceracao"] })}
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
            <p className="font-semibold text-texto">Vascular / hilar</p>
            <label className="inline-flex items-center gap-2 text-texto">
              <input type="checkbox" checked={e.segmentar} onChange={(ev) => mudar({ segmentar: ev.target.checked })} />
              Lesão vascular segmentar / infarto
            </label>
            <label className="inline-flex items-center gap-2 text-texto">
              <input type="checkbox" checked={e.hilar} onChange={(ev) => mudar({ hilar: ev.target.checked })} />
              Lesão hilar com devascularização
            </label>
            <label className="inline-flex items-center gap-2 text-texto">
              <input type="checkbox" checked={e.destroco} onChange={(ev) => mudar({ destroco: ev.target.checked })} />
              Baço destroçado
            </label>
          </div>
        </div>

        <div className="rounded-lg border border-linha bg-painel p-4 space-y-2 text-sm">
          <p className="font-semibold text-texto">Regras resumidas</p>
          <ul className="list-disc pl-5 text-suave text-sm space-y-1.5">
            <li>I: hematoma subcapsular &lt;10% ou laceração capsular &lt;1 cm.</li>
            <li>II: hematoma 10–50% ou intraparenquimatoso &lt;5 cm; laceração 1–3 cm.</li>
            <li>III: hematoma &gt;50%/roto/expansivo ou intraparenquimatoso &gt;5 cm; laceração &gt;3 cm ou extravasamento.</li>
            <li>IV: lesão vascular segmentar com infarto.</li>
            <li>V: baço destroçado ou lesão hilar com devascularização.</li>
          </ul>
          <p className="text-xs text-suave">Simplificado; correlacionar com hemodinâmica e protocolo de trauma.</p>
        </div>
      </section>

      <ResultadoCalculo resultado={aastBaco(e)} onLimpar={() => setE(VAZIO)} referencia="aastBaco" />
    </div>
  )
}
