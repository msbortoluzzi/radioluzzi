"use client"

import { useState } from "react"
import { oradsMri, type EntradaOradsMri } from "@/calculos/orads-mri"
import ResultadoCalculo from "@/components/resultado-calculo"

const VAZIO: EntradaOradsMri = {
  morf: "",
  restricao: false,
  tic: "",
  tamanho: "",
  papilas: "",
  muralEnh: false,
}

export default function OradsMriPage() {
  const [e, setE] = useState(VAZIO)
  const mudar = (parte: Partial<EntradaOradsMri>) => setE((atual) => ({ ...atual, ...parte }))

  return (
    <div className="space-y-6 max-w-4xl text-texto">
      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">O-RADS MRI</h1>
        <p className="text-sm text-suave">Versão simplificada para apoio na estratificação de risco de massa anexial.</p>
      </div>

      <section className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-linha bg-painel p-4 space-y-3 text-sm">
          <div className="space-y-2">
            <p className="font-semibold text-texto">Morfologia / realce</p>
            <select
              value={e.morf}
              onChange={(ev) => mudar({ morf: ev.target.value as EntradaOradsMri["morf"] })}
              className="w-full rounded-md border border-linha bg-fundo text-texto px-3 py-2"
            >
              <option value="">Morfologia…</option>
              <option value="cisto_simples">Cisto simples (sem realce)</option>
              <option value="hemorragico">Cisto hemorrágico típico</option>
              <option value="endometrioma">Endometrioma típico</option>
              <option value="mural">Cisto com realce mural focal</option>
              <option value="solido_enh">Lesão sólida realçando</option>
            </select>
            <label className="inline-flex items-center gap-2 text-texto">
              <input type="checkbox" checked={e.muralEnh} onChange={(ev) => mudar({ muralEnh: ev.target.checked })} />
              Realce mural/papilar focal
            </label>
          </div>

          <div className="space-y-2">
            <p className="font-semibold text-texto">Difusão / TIC</p>
            <label className="inline-flex items-center gap-2 text-texto">
              <input type="checkbox" checked={e.restricao} onChange={(ev) => mudar({ restricao: ev.target.checked })} />
              Restrição de difusão (alto b / ADC baixo)
            </label>
            <label className="flex items-center justify-between">
              <span className="text-texto">TIC (1–3)</span>
              <select
                value={e.tic}
                onChange={(ev) => mudar({ tic: ev.target.value as EntradaOradsMri["tic"] })}
                className="rounded-md border border-linha bg-fundo text-texto px-2 py-1"
              >
                <option value="">Escolha…</option>
                <option value="1">Tipo 1 (ascendente lenta)</option>
                <option value="2">Tipo 2 (platô)</option>
                <option value="3">Tipo 3 (washout rápido)</option>
              </select>
            </label>
          </div>

          <div className="space-y-2">
            <p className="font-semibold text-texto">Papilas / Tamanho</p>
            <label className="flex items-center justify-between">
              <span className="text-texto">Número de papilas</span>
              <input
                type="number"
                min={0}
                max={5}
                value={e.papilas}
                onChange={(ev) => mudar({ papilas: ev.target.value })}
                className="w-20 rounded-md border border-linha bg-fundo text-texto px-2 py-1 text-right"
              />
            </label>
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
            <li>Cistos simples/hemorrágicos típicos → O-RADS MRI 2.</li>
            <li>Endometrioma típico → O-RADS MRI 3 (baixo risco).</li>
            <li>Realce sólido/mural + restrição/TIC3 ou papilas numerosas → O-RADS MRI 5.</li>
            <li>Realce sólido/mural isolado ou restrição/TIC3 isolados → O-RADS MRI 4.</li>
          </ul>
          <p className="text-xs text-suave">
            Simplificado para apoio. Confirmar curva TIC, ADC, morfologia e critérios completos O-RADS MRI antes de decisão.
          </p>
        </div>
      </section>

      <ResultadoCalculo resultado={oradsMri(e)} onLimpar={() => setE(VAZIO)} referencia="oradsMri" />
    </div>
  )
}
