"use client"

import { useState } from "react"
import { aastRim, type EntradaRim } from "@/calculos/aast"
import ResultadoCalculo from "@/components/resultado-calculo"

const VAZIO: EntradaRim = {
  hematoma: "nenhum",
  hematomaExpansivo: false,
  laceracao: false,
  profundidade: "",
  extravasamento: false,
  coletor: false,
  segmentar: false,
  hilar: false,
  destroco: false,
}

export default function AastRimTraumaPage() {
  const [e, setE] = useState(VAZIO)
  const mudar = (parte: Partial<EntradaRim>) => setE((atual) => ({ ...atual, ...parte }))

  return (
    <div className="space-y-6 max-w-4xl text-texto">
      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">AAST Rim — trauma (v2018)</h1>
        <p className="text-sm text-suave">Classificação simplificada de lesão renal traumática.</p>
      </div>

      <section className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-linha bg-painel p-4 space-y-3 text-sm">
          <div className="space-y-2">
            <p className="font-semibold text-texto">Hematoma</p>
            <select
              value={e.hematoma}
              onChange={(ev) => mudar({ hematoma: ev.target.value as EntradaRim["hematoma"] })}
              className="w-full rounded-md border border-linha bg-fundo text-texto px-3 py-2"
            >
              <option value="nenhum">Nenhum</option>
              <option value="subcapsular">Subcapsular</option>
              <option value="perirrenal">Perirrenal confinado</option>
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
            <label className="inline-flex items-center gap-2 text-texto">
              <input type="checkbox" checked={e.laceracao} onChange={(ev) => mudar({ laceracao: ev.target.checked })} />
              Laceração cortical
            </label>
            {e.laceracao && (
              <>
                <select
                  value={e.profundidade}
                  onChange={(ev) => mudar({ profundidade: ev.target.value as EntradaRim["profundidade"] })}
                  className="w-full rounded-md border border-linha bg-fundo text-texto px-3 py-2"
                >
                  <option value="">Profundidade…</option>
                  <option value="<1">&lt;1 cm</option>
                  <option value="1-10">1–10 cm</option>
                  <option value=">10">&gt;10 cm / profundo</option>
                </select>
                <label className="inline-flex items-center gap-2 text-texto">
                  <input type="checkbox" checked={e.extravasamento} onChange={(ev) => mudar({ extravasamento: ev.target.checked })} />
                  Extravasamento ativo
                </label>
              </>
            )}
          </div>

          <div className="space-y-1">
            <p className="font-semibold text-texto">Coletor / vascular</p>
            <label className="inline-flex items-center gap-2 text-texto">
              <input type="checkbox" checked={e.coletor} onChange={(ev) => mudar({ coletor: ev.target.checked })} />
              Lesão do sistema coletor (urinoma/uréter)
            </label>
            <label className="inline-flex items-center gap-2 text-texto">
              <input type="checkbox" checked={e.segmentar} onChange={(ev) => mudar({ segmentar: ev.target.checked })} />
              Infarto/lesão vascular segmentar
            </label>
            <label className="inline-flex items-center gap-2 text-texto">
              <input type="checkbox" checked={e.hilar} onChange={(ev) => mudar({ hilar: ev.target.checked })} />
              Lesão hilar (devascularização)
            </label>
            <label className="inline-flex items-center gap-2 text-texto">
              <input type="checkbox" checked={e.destroco} onChange={(ev) => mudar({ destroco: ev.target.checked })} />
              Rim destroçado
            </label>
          </div>
        </div>

        <div className="rounded-lg border border-linha bg-painel p-4 space-y-2 text-sm">
          <p className="font-semibold text-texto">Regras resumidas</p>
          <ul className="list-disc pl-5 text-suave text-sm space-y-1.5">
            <li>I: contusão/hematoma subcapsular não expansivo.</li>
            <li>II: hematoma perirrenal confinado ou laceração &lt;1 cm sem extravasamento.</li>
            <li>III: laceração &gt;1 cm sem extravasamento.</li>
            <li>IV: laceração com extravasamento/lesão coletor ou infarto segmentar.</li>
            <li>V: rim destroçado ou lesão hilar com devascularização.</li>
          </ul>
          <p className="text-xs text-suave">Simplificado; correlacionar com hemodinâmica e protocolo de trauma.</p>
        </div>
      </section>

      <ResultadoCalculo resultado={aastRim(e)} onLimpar={() => setE(VAZIO)} referencia="aastRim" />
    </div>
  )
}
