'use client'

import { useMemo, useState } from 'react'

export default function DoseContrastePage() {
  const [peso, setPeso] = useState('')
  const [fator, setFator] = useState('1.5')

  const dose = useMemo(() => {
    const p = Number(peso.replace(',', '.'))
    const f = Number(fator.replace(',', '.'))
    if (Number.isNaN(p) || Number.isNaN(f)) return null
    return p * f
  }, [peso, fator])

  return (
    <div className="space-y-6 max-w-4xl text-texto">
      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">Dose de contraste</h1>
        <p className="text-sm text-suave">Cálculo simples: peso (kg) × fator (mL/kg).</p>
      </div>

      <section className="p-4 border border-linha rounded-lg bg-painel space-y-3">
        <div className="grid grid-cols-[1fr_auto] gap-3 items-center">
          <input
            placeholder="Peso (kg)"
            value={peso}
            onChange={(e) => setPeso(e.target.value)}
            className="w-full rounded-md border border-linha bg-fundo text-texto px-3 py-2 text-lg"
          />
          <input
            placeholder="Fator"
            value={fator}
            onChange={(e) => setFator(e.target.value)}
            className="w-24 rounded-md border border-linha bg-fundo text-texto px-3 py-2 text-lg text-center"
          />
        </div>
        <div className="text-sm text-texto">
          <p>Dose: {dose !== null ? `${dose.toFixed(1)} mL` : '—'}</p>
          <p className="text-xs text-suave">Ajuste o fator conforme o protocolo do serviço (ex.: 1,2–2 mL/kg).</p>
        </div>
      </section>
    </div>
  )
}
