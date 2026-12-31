"use client"

import { useState } from "react"
import { oradsUs, type EntradaOradsUs } from "@/calculos/orads-us"
import ResultadoCalculo from "@/components/resultado-calculo"

const VAZIO: EntradaOradsUs = {
  tipo: "",
  papilas: "",
  solido: false,
  ascite: false,
  color: "",
  tamanho: "",
  bilateral: false,
}

export default function OradsUsPage() {
  const [e, setE] = useState(VAZIO)
  const mudar = (parte: Partial<EntradaOradsUs>) => setE((atual) => ({ ...atual, ...parte }))

  return (
    <div className="space-y-6 max-w-4xl text-texto">
      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">O-RADS US</h1>
        <p className="text-sm text-suave">Versão simplificada (componentes principais). Uso assistivo.</p>
      </div>

      <section className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-linha bg-painel p-4 space-y-3 text-sm">
          <div className="space-y-2">
            <p className="font-semibold text-texto">Morfologia</p>
            <select
              value={e.tipo}
              onChange={(ev) => mudar({ tipo: ev.target.value as EntradaOradsUs["tipo"] })}
              className="w-full rounded-md border border-linha bg-fundo text-texto px-3 py-2"
            >
              <option value="">Morfologia…</option>
              <option value="simples">Cisto simples</option>
              <option value="unilocular">Unilocular (sem sólido)</option>
              <option value="multilocular">Multilocular (sem sólido)</option>
              <option value="complexo">Complexo (outros)</option>
            </select>
            <label className="inline-flex items-center gap-2 text-texto">
              <input type="checkbox" checked={e.solido} onChange={(ev) => mudar({ solido: ev.target.checked })} />
              Componente sólido presente
            </label>
            <label className="inline-flex items-center gap-2 text-texto">
              <input type="checkbox" checked={e.ascite} onChange={(ev) => mudar({ ascite: ev.target.checked })} />
              Ascite
            </label>
            <label className="inline-flex items-center gap-2 text-texto">
              <input type="checkbox" checked={e.bilateral} onChange={(ev) => mudar({ bilateral: ev.target.checked })} />
              Bilateral
            </label>
          </div>

          <div className="space-y-2">
            <p className="font-semibold text-texto">Papilas / Color score</p>
            <label className="flex items-center justify-between">
              <span className="text-texto">Número de papilas</span>
              <input
                type="number"
                min={0}
                max={5}
                value={e.papilas}
                onChange={(ev) => mudar({ papilas: ev.target.value })}
                className="w-24 rounded-md border border-linha bg-fundo text-texto px-2 py-1 text-right"
              />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-texto">Color score (1–4)</span>
              <select
                value={e.color}
                onChange={(ev) => mudar({ color: ev.target.value })}
                className="rounded-md border border-linha bg-fundo text-texto px-2 py-1"
              >
                <option value="">Escolha…</option>
                <option value="1">1 – sem fluxo</option>
                <option value="2">2 – escasso</option>
                <option value="3">3 – moderado</option>
                <option value="4">4 – abundante</option>
              </select>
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
            <li>Simples/unilocular &lt;10 cm, color ≤2 → O-RADS 2 (baixo risco).</li>
            <li>Multilocular sem sólido/papila → O-RADS 3 (se &lt;10 cm) ou 4 (≥10 cm).</li>
            <li>Qualquer sólido/papila ou color ≥3 → O-RADS 4; se achados francamente suspeitos (ascite, ≥4 papilas, color 4) → O-RADS 5.</li>
          </ul>
          <div className="text-xs text-suave space-y-1">
            <p>
              <strong>Papilas:</strong> projeções no interior do cisto. Quanto mais papilas (≥4) e vascularizadas, maior o risco.
            </p>
            <p>
              <strong>Color score:</strong> 1 = sem fluxo; 2 = escasso; 3 = moderado; 4 = abundante/central. Scores 3–4 aumentam a suspeição.
            </p>
            Simplificado para apoio. Confirmar com protocolo O-RADS US completo (septo, sombra, volume, idade/menopausa).
          </div>
        </div>
      </section>

      <ResultadoCalculo resultado={oradsUs(e)} onLimpar={() => setE(VAZIO)} referencia="oradsUs" />
    </div>
  )
}
