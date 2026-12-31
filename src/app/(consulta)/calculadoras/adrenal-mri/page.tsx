'use client'

import { useState } from 'react'
import { adrenalRm } from '@/calculos/adrenal'
import { Referencia } from '@/components/resultado-calculo'

const fmt = (n: number | null, digs = 1) => (n === null || Number.isNaN(n) ? '—' : n.toFixed(digs))

export default function AdrenalMriPage() {
  const [inPhase, setInPhase] = useState('')
  const [opPhase, setOpPhase] = useState('')
  const [huNoContraste, setHuNoContraste] = useState('')
  const [huPortal, setHuPortal] = useState('')

  const r = adrenalRm({ emFase: inPhase, foraDeFase: opPhase, semContraste: huNoContraste })

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="space-y-1">
        <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">Adrenal RM (Chemical Shift)</h1>
        <p className="text-sm text-suave">Queda de sinal in/opposed-phase e, opcional, HU da TC para correlação.</p>
      </div>

      <section className="space-y-3 p-4 border border-linha rounded-lg bg-painel">
        <h2 className="text-base font-semibold text-texto">Sinal in/opposed-phase</h2>
        <div className="grid md:grid-cols-2 gap-3 text-sm">
          <label className="flex flex-col gap-1">
            <span className="text-sm text-texto">In-phase (SI)</span>
            <input
              value={inPhase}
              onChange={(e) => setInPhase(e.target.value)}
              className="border border-linha rounded-md p-2 bg-fundo text-texto"
              placeholder="ROI média"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm text-texto">Opposed-phase (SI)</span>
            <input
              value={opPhase}
              onChange={(e) => setOpPhase(e.target.value)}
              className="border border-linha rounded-md p-2 bg-fundo text-texto"
              placeholder="ROI média"
            />
          </label>
        </div>
        <div className="text-sm text-texto">
          <p>Queda de sinal: {fmt(r.queda)}%</p>
          <p className="text-xs text-suave">Fórmula: (In - Opposed) / In × 100. Queda maior que 16,5% favorece adenoma.</p>
        </div>
      </section>

      <section className="space-y-3 p-4 border border-linha rounded-lg bg-painel">
        <h2 className="text-base font-semibold text-texto">Correlação com TC (opcional)</h2>
        <div className="grid md:grid-cols-2 gap-3 text-sm">
          <label className="flex flex-col gap-1">
            <span className="text-sm text-texto">HU sem contraste</span>
            <input
              value={huNoContraste}
              onChange={(e) => setHuNoContraste(e.target.value)}
              className="border border-linha rounded-md p-2 bg-fundo text-texto"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm text-texto">HU fase portal (opcional)</span>
            <input
              value={huPortal}
              onChange={(e) => setHuPortal(e.target.value)}
              className="border border-linha rounded-md p-2 bg-fundo text-texto"
            />
          </label>
        </div>
        {r.tc && <p className="text-sm text-texto">{r.tc}</p>}
      </section>

      <section className="p-4 border border-linha rounded-lg bg-painel space-y-2">
        <h2 className="text-base font-semibold text-texto">Interpretação</h2>
        <p className="text-sm text-texto">{r.texto}</p>
        <p className="text-sm text-texto">{r.laudo}</p>
        <Referencia id="adrenalRm" />
      </section>
    </div>
  )
}
