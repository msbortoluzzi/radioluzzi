"use client"

import { useState } from "react"
import { pirads, type EntradaPirads } from "@/calculos/pirads"
import ResultadoCalculo from "@/components/resultado-calculo"

const VAZIO: EntradaPirads = {
  zona: "",
  t2: "",
  dwi: "",
  dce: false,
  tamanho: "",
  local: "",
}

export default function PiradsPage() {
  const [e, setE] = useState(VAZIO)
  const mudar = (parte: Partial<EntradaPirads>) => setE((atual) => ({ ...atual, ...parte }))

  return (
    <div className="space-y-6 max-w-4xl text-texto">
      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">PI-RADS (RM próstata)</h1>
        <p className="text-sm text-suave">Simplificado: zona dominante, escores T2/DWI/ADC e DCE.</p>
      </div>

      <section className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-linha bg-painel p-4 space-y-3 text-sm">
          <div className="space-y-1">
            <p className="font-semibold text-texto">Localização e tamanho</p>
            <select
              value={e.zona}
              onChange={(ev) => mudar({ zona: ev.target.value as EntradaPirads["zona"] })}
              className="w-full rounded-md border border-linha bg-fundo text-texto px-3 py-2"
            >
              <option value="">Zona…</option>
              <option value="periferica">Zona periférica (DWI domina)</option>
              <option value="transicional">Zona transicional (T2 domina)</option>
            </select>
            <input
              placeholder="Segmento/relógio (ex.: 4h PZ esquerda)"
              value={e.local}
              onChange={(ev) => mudar({ local: ev.target.value })}
              className="w-full rounded-md border border-linha bg-fundo text-texto px-3 py-2"
            />
            <input
              placeholder="Tamanho máximo (mm)"
              value={e.tamanho}
              onChange={(ev) => mudar({ tamanho: ev.target.value })}
              className="w-full rounded-md border border-linha bg-fundo text-texto px-3 py-2"
            />
          </div>

          <div className="space-y-1">
            <p className="font-semibold text-texto">Escores dominantes</p>
            <label className="flex items-center justify-between">
              <span className="text-texto">T2 (1–5)</span>
              <select
                value={e.t2}
                onChange={(ev) => mudar({ t2: ev.target.value })}
                className="rounded-md border border-linha bg-fundo text-texto px-2 py-1"
              >
                <option value="">Escolha…</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
              </select>
            </label>
            <label className="flex items-center justify-between">
              <span className="text-texto">DWI/ADC (1–5)</span>
              <select
                value={e.dwi}
                onChange={(ev) => mudar({ dwi: ev.target.value })}
                className="rounded-md border border-linha bg-fundo text-texto px-2 py-1"
              >
                <option value="">Escolha…</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
              </select>
            </label>
            <label className="flex items-center gap-2 text-texto">
              <input type="checkbox" checked={e.dce} onChange={(ev) => mudar({ dce: ev.target.checked })} />
              DCE focal positivo
            </label>
          </div>
        </div>

        <div className="rounded-lg border border-linha bg-painel p-4 space-y-2 text-sm">
          <p className="font-semibold text-texto">Regras (resumo)</p>
          <ul className="list-disc pl-5 text-suave text-sm space-y-1.5">
            <li>Zona periférica: vale o DWI. DWI 3 com DCE positivo = PI-RADS 4.</li>
            <li>Zona transicional: vale o T2. T2 2 com DWI 4 ou 5 = 3. T2 3 com DWI 5 = 4.</li>
            <li>Escore 4 na sequência dominante com lesão ≥15 mm = 5. Quem chegou a 4 pelo DCE ou pelo DWI continua 4.</li>
          </ul>
          <p className="text-xs text-suave">
            Para uso assistivo. Confirmar achados (ADC, b alto, morfologia) antes de fechar a categoria.
          </p>
        </div>
      </section>

      <ResultadoCalculo resultado={pirads(e)} onLimpar={() => setE(VAZIO)} referencia="pirads" />
    </div>
  )
}
