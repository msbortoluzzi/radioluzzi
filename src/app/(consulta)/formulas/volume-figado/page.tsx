'use client'

import { useMemo, useState } from 'react'

export default function VolumeFigadoPage() {
  const [ml, setMl] = useState('')
  const [cc, setCc] = useState('')
  const [ap, setAp] = useState('')

  const volume = useMemo(() => {
    const ML = Number(ml.replace(',', '.'))
    const CC = Number(cc.replace(',', '.'))
    const AP = Number(ap.replace(',', '.'))
    if (Number.isNaN(ML) || Number.isNaN(CC) || Number.isNaN(AP)) return null
    // elipsoide aproximado para fígado
    return 0.52 * ML * CC * AP
  }, [ml, cc, ap])

  return (
    <div className="space-y-4 max-w-4xl text-texto">
      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">Volume hepático estimado</h1>
        <p className="text-sm text-suave">Elipsoide aproximado: 0,52 × ML × CC × AP (cm → mL).</p>
      </div>

      <section className="rounded-lg border border-linha bg-painel p-4 space-y-3 text-sm">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            placeholder="ML (cm)"
            value={ml}
            onChange={(e) => setMl(e.target.value)}
            className="rounded-md border border-linha bg-fundo text-texto px-3 py-2"
          />
          <input
            placeholder="CC (cm)"
            value={cc}
            onChange={(e) => setCc(e.target.value)}
            className="rounded-md border border-linha bg-fundo text-texto px-3 py-2"
          />
          <input
            placeholder="AP (cm)"
            value={ap}
            onChange={(e) => setAp(e.target.value)}
            className="rounded-md border border-linha bg-fundo text-texto px-3 py-2"
          />
        </div>
        <div className="text-sm text-texto">
          <p>Volume estimado: {volume !== null ? `${volume.toFixed(0)} mL` : '—'}</p>
          <p className="text-xs text-suave">Usar medidas máximas ortogonais em TC/RM; estimativa, não substitui volumetria segmentada.</p>
        </div>
      </section>
    </div>
  )
}
