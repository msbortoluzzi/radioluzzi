"use client"

import { useState } from "react"
import { bosniak, type EntradaBosniak } from "@/calculos/bosniak"
import ResultadoCalculo from "@/components/resultado-calculo"

const VAZIO: EntradaBosniak = {
  realce: "",
  septo: false,
  numeroSeptos: "",
  espesso: false,
  nodulo: false,
  calcGrossa: false,
  tamanho: "",
}

export default function BosniakPage() {
  const [e, setE] = useState(VAZIO)
  const mudar = (parte: Partial<EntradaBosniak>) => setE((atual) => ({ ...atual, ...parte }))

  return (
    <div className="space-y-6 max-w-4xl text-texto">
      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">Bosniak v2019 (cisto renal)</h1>
        <p className="text-sm text-suave">Classificação simplificada — confirme no laudo completo.</p>
      </div>

      <section className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-linha bg-painel p-4 space-y-3 text-sm">
          <div className="space-y-2">
            <p className="font-semibold text-texto">Caracterização</p>
            <select
              aria-label="Realce"
              value={e.realce}
              onChange={(ev) => mudar({ realce: ev.target.value as EntradaBosniak["realce"] })}
              className="w-full rounded-md border border-linha bg-fundo text-texto px-3 py-2"
            >
              <option value="">Realce…</option>
              <option value="sim">Com realce perceptível</option>
              <option value="nao">Sem realce</option>
            </select>
            <label className="inline-flex items-center gap-2 text-texto">
              <input type="checkbox" checked={e.septo} onChange={(ev) => mudar({ septo: ev.target.checked })} />
              Septos
            </label>
            {e.septo && (
              <div className="grid grid-cols-2 gap-2">
                <label className="flex items-center justify-between">
                  <span className="text-texto">Nº de septos</span>
                  <input
                    type="number"
                    min={1}
                    max={12}
                    value={e.numeroSeptos}
                    onChange={(ev) => mudar({ numeroSeptos: ev.target.value })}
                    className="w-20 rounded-md border border-linha bg-fundo text-texto px-2 py-1 text-right"
                  />
                </label>
                <label className="inline-flex items-center gap-2 text-texto">
                  <input type="checkbox" checked={e.espesso} onChange={(ev) => mudar({ espesso: ev.target.checked })} />
                  Espessos
                </label>
              </div>
            )}
            <label className="inline-flex items-center gap-2 text-texto">
              <input type="checkbox" checked={e.calcGrossa} onChange={(ev) => mudar({ calcGrossa: ev.target.checked })} />
              Calcificação grosseira
            </label>
            <label className="inline-flex items-center gap-2 text-texto">
              <input type="checkbox" checked={e.nodulo} onChange={(ev) => mudar({ nodulo: ev.target.checked })} />
              Nódulo/parênquima realçando
            </label>
          </div>

          <div className="space-y-1">
            <p className="font-semibold text-texto">Tamanho</p>
            <input
              placeholder="Maior diâmetro (cm)"
              value={e.tamanho}
              onChange={(ev) => mudar({ tamanho: ev.target.value })}
              className="w-full rounded-md border border-linha bg-fundo text-texto px-3 py-2"
            />
          </div>
        </div>

        <div className="rounded-lg border border-linha bg-painel p-4 space-y-2 text-sm">
          <p className="font-semibold text-texto">Regras resumidas</p>
          <ul className="list-disc pl-5 text-suave text-sm space-y-1.5">
            <li>I/II: sem realce nodular; poucos septos finos ou calcificações grosseiras isoladas → sem seguimento.</li>
            <li>IIF: múltiplos septos finos, realce discreto, sem nódulo/espessamento → TC/RM 6–12m, depois anual até 5a.</li>
            <li>III: septos/parede espessos com realce; IV: nódulo/parênquima realçando.</li>
          </ul>
          <p className="text-xs text-suave">Simplificado; confirmar com critérios completos e correlacionar com URO/oncologia.</p>
        </div>
      </section>

      <ResultadoCalculo resultado={bosniak(e)} onLimpar={() => setE(VAZIO)} referencia="bosniak" />
    </div>
  )
}
