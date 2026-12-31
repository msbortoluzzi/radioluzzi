'use client'

import { useState } from 'react'
import { adrenalTc, type EntradaAdrenalTc } from '@/calculos/adrenal'
import { Referencia } from '@/components/resultado-calculo'

const fmt = (n: number | null, digs = 1) => (n === null || Number.isNaN(n) ? '—' : n.toFixed(digs))

export default function AdrenalPage() {
  const [diametro, setDiametro] = useState('')
  const [huSem, setHuSem] = useState('')
  const [homogeneo, setHomogeneo] = useState<EntradaAdrenalTc['homogeneo']>('')
  const [huPico, setHuPico] = useState('')
  const [huTardio, setHuTardio] = useState('')

  const r = adrenalTc({ diametro, semContraste: huSem, homogeneo, pico: huPico, tardio: huTardio })

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="space-y-1">
        <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">Adrenal — washout CT</h1>
        <p className="text-sm text-suave">Atenuação sem contraste + washout (APW/RPW) para sugerir adenoma.</p>
      </div>

      <section className="space-y-3 p-4 border border-linha rounded-lg bg-painel">
        <h2 className="text-base font-semibold text-texto">1) Avaliação inicial</h2>
        <div className="grid md:grid-cols-4 gap-3 text-sm">
          <label className="flex flex-col gap-1">
            <span className="text-sm text-texto">Maior diâmetro (cm)</span>
            <input
              type="number"
              step="0.1"
              className="border border-linha rounded-md p-2 bg-fundo text-texto"
              value={diametro}
              onChange={(e) => setDiametro(e.target.value)}
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm text-texto">Sem contraste (HU)</span>
            <input
              type="number"
              step="1"
              className="border border-linha rounded-md p-2 bg-fundo text-texto"
              value={huSem}
              onChange={(e) => setHuSem(e.target.value)}
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm text-texto">Homogênea?</span>
            <select
              className="border border-linha rounded-md p-2 bg-fundo text-texto"
              value={homogeneo}
              onChange={(e) => setHomogeneo(e.target.value as EntradaAdrenalTc['homogeneo'])}
            >
              <option value="">Escolha…</option>
              <option value="sim">Sim</option>
              <option value="nao">Não</option>
            </select>
          </label>
        </div>
        <p className="text-sm text-texto">{r.inicial}</p>
        {r.avisoTamanho ? <p className="text-xs text-amber-400">{r.avisoTamanho}</p> : null}
      </section>

      <section className="space-y-3 p-4 border border-linha rounded-lg bg-painel">
        <h2 className="text-base font-semibold text-texto">2) Washout (opcional)</h2>
        <div className="grid md:grid-cols-3 gap-3 text-sm">
          <label className="flex flex-col gap-1">
            <span className="text-sm text-texto">Pico (HU)</span>
            <input
              type="number"
              className="border border-linha rounded-md p-2 bg-fundo text-texto"
              value={huPico}
              onChange={(e) => setHuPico(e.target.value)}
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm text-texto">Tardio (HU)</span>
            <input
              type="number"
              className="border border-linha rounded-md p-2 bg-fundo text-texto"
              value={huTardio}
              onChange={(e) => setHuTardio(e.target.value)}
            />
          </label>
        </div>

        <div className="text-sm text-texto">
          <p>Interpretação: {r.interpretacao}</p>
          <div className="flex gap-4 text-xs text-suave">
            <span>APW: {fmt(r.apw)}</span>
            <span>RPW: {fmt(r.rpw)}</span>
          </div>
          <p className="text-xs text-suave">
            APW = (Pico − Tardio) / (Pico − Sem contraste) × 100. RPW = (Pico − Tardio) / Pico × 100. Padrões usuais: APW ≥60% ou RPW ≥40%
            sugerem adenoma pobre em lipídios, com evidência muito baixa (ESE/ENSAT 2023). Homogênea e ≤10 UH dispensa novos exames em qualquer tamanho.
          </p>
        </div>
      </section>

      <section className="p-4 border border-linha rounded-lg bg-painel space-y-2">
        <h2 className="text-base font-semibold text-texto">Pré-laudo sugerido</h2>
        <p className="text-sm text-texto">{r.laudo || 'Preencha os campos para sugerir laudo.'}</p>
        <Referencia id="adrenal" />
      </section>
    </div>
  )
}
