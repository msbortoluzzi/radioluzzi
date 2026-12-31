"use client"

import { useState } from "react"
import { lirads, type EntradaLirads } from "@/calculos/lirads"
import ResultadoCalculo from "@/components/resultado-calculo"

const VAZIO: EntradaLirads = {
  tamanho: "",
  aphe: false,
  washout: false,
  capsula: false,
  crescimento: false,
  benigno: false,
  targetoide: false,
  tiv: false,
}

export default function LiradsPage() {
  const [e, setE] = useState(VAZIO)
  const mudar = (parte: Partial<EntradaLirads>) => setE((atual) => ({ ...atual, ...parte }))

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">LI-RADS (CT/RM)</h1>
        <p className="text-sm text-suave">Simplificado para fígado em risco de CHC (hepatopatia crônica).</p>
      </div>

      <section className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-linha bg-painel p-4 space-y-3">
          <h2 className="text-sm font-semibold text-texto">Dados principais</h2>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <input
              placeholder="Tamanho (mm)"
              value={e.tamanho}
              onChange={(ev) => mudar({ tamanho: ev.target.value })}
              className="rounded-md border border-linha bg-fundo text-texto px-3 py-2"
            />
            <label className="inline-flex items-center gap-2 text-texto">
              <input type="checkbox" checked={e.aphe} onChange={(ev) => mudar({ aphe: ev.target.checked })} />
              APHE (hiperrealce arterial não periférico)
            </label>
            <label className="inline-flex items-center gap-2 text-texto">
              <input type="checkbox" checked={e.washout} onChange={(ev) => mudar({ washout: ev.target.checked })} />
              Washout portal/tardio
            </label>
            <label className="inline-flex items-center gap-2 text-texto">
              <input type="checkbox" checked={e.capsula} onChange={(ev) => mudar({ capsula: ev.target.checked })} />
              Cápsula tardia
            </label>
            <label className="inline-flex items-center gap-2 text-texto">
              <input type="checkbox" checked={e.crescimento} onChange={(ev) => mudar({ crescimento: ev.target.checked })} />
              Crescimento limiar
            </label>
          </div>
          <div className="text-xs leading-relaxed text-suave space-y-1">
            <p>
              <strong>APHE:</strong> hiperrealce arterial maior que o parênquima, poupando periferia (não periférico, não “rim-like”).
            </p>
            <p>
              <strong>Washout:</strong> queda de sinal/atenuação portal/tardia versus fígado (não periférico; atenção à hipointensidade tardia em cirrose).
            </p>
            <p>
              <strong>Cápsula:</strong> realce periférico suave e tardio.
            </p>
            <p>
              <strong>Crescimento limiar:</strong> aumento ≥50% em até 6 meses ou ≥100% em 6–12 meses.
            </p>
          </div>
        </div>

        <div className="rounded-lg border border-linha bg-painel p-4 space-y-2 text-sm">
          <h2 className="text-sm font-semibold text-texto">Situações especiais</h2>
          <label className="inline-flex items-center gap-2 text-texto">
            <input type="checkbox" checked={e.benigno} onChange={(ev) => mudar({ benigno: ev.target.checked })} />
            Benigno: cisto simples, hemangioma, HNF típica
          </label>
          <p className="text-xs text-suave">Marca como LR-1/2 e dispensa seguimento.</p>

          <label className="inline-flex items-center gap-2 text-texto">
            <input type="checkbox" checked={e.targetoide} onChange={(ev) => mudar({ targetoide: ev.target.checked })} />
            Realce alvo / restrição difusa marcada (LR-M)
          </label>
          <p className="text-xs text-suave">
            Realce periférico progressivo (“target”), difusão/ADC muito restritos ou hipossinal T2 marcado → malignidade não HCC → biópsia/estadiar.
          </p>

          <label className="inline-flex items-center gap-2 text-texto">
            <input type="checkbox" checked={e.tiv} onChange={(ev) => mudar({ tiv: ev.target.checked })} />
            Tumor em veia (LR-TIV)
          </label>
          <p className="text-xs text-suave">Realce intraluminal em veia portal/hepática ou trombo expansivo com realce → tratar como doença avançada.</p>
        </div>
      </section>

      <ResultadoCalculo resultado={lirads(e)} onLimpar={() => setE(VAZIO)} referencia="lirads" />
    </div>
  )
}
