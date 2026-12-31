"use client"

import { useState } from "react"
import { lungRads, type EntradaLungRads } from "@/calculos/lung-rads"
import ResultadoCalculo from "@/components/resultado-calculo"

const VAZIO: EntradaLungRads = {
  tipo: "",
  diametro: "",
  solido: "",
  novo: false,
  cresceu: false,
}

export default function LungRadsPage() {
  const [e, setE] = useState(VAZIO)
  const mudar = (parte: Partial<EntradaLungRads>) => setE((atual) => ({ ...atual, ...parte }))

  return (
    <div className="space-y-6 max-w-4xl text-texto">
      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">Lung-RADS (LDCT)</h1>
        <p className="text-sm text-suave">Versão simplificada (baseada em v2022) para triagem de câncer de pulmão.</p>
      </div>

      <section className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-linha bg-painel p-4 space-y-3 text-sm">
          <div className="space-y-2">
            <p className="font-semibold text-texto">Tipo e tamanhos</p>
            <select
              value={e.tipo}
              onChange={(ev) => mudar({ tipo: ev.target.value as EntradaLungRads["tipo"] })}
              className="w-full rounded-md border border-linha bg-fundo text-texto px-3 py-2"
            >
              <option value="">Tipo do nódulo…</option>
              <option value="solido">Sólido</option>
              <option value="part-solido">Part-sólido</option>
              <option value="vidro-fosco">Vidro fosco (puro)</option>
            </select>
            <input
              placeholder="Maior diâmetro (mm)"
              value={e.diametro}
              onChange={(ev) => mudar({ diametro: ev.target.value })}
              className="w-full rounded-md border border-linha bg-fundo text-texto px-3 py-2"
            />
            {e.tipo === "part-solido" && (
              <input
                placeholder="Componente sólido (mm)"
                value={e.solido}
                onChange={(ev) => mudar({ solido: ev.target.value })}
                className="w-full rounded-md border border-linha bg-fundo text-texto px-3 py-2"
              />
            )}
          </div>

          <div className="space-y-2">
            <p className="font-semibold text-texto">Comportamento</p>
            <label className="inline-flex items-center gap-2 text-texto">
              <input type="checkbox" checked={e.novo} onChange={(ev) => mudar({ novo: ev.target.checked })} />
              Nódulo novo
            </label>
            <label className="inline-flex items-center gap-2 text-texto">
              <input type="checkbox" checked={e.cresceu} onChange={(ev) => mudar({ cresceu: ev.target.checked })} />
              Cresceu ≥ 1,5 mm
            </label>
          </div>
        </div>

        <div className="rounded-lg border border-linha bg-painel p-4 space-y-2 text-sm">
          <p className="font-semibold text-texto">Regras resumidas</p>
          <ul className="list-disc pl-5 text-suave text-sm space-y-1.5">
            <li>Sólido: &lt;6 mm → 2; 6–7.9 → 3; 8–14.9 → 4A; ≥15 → 4B (novo/cresceu → subir).</li>
            <li>Part-sólido: componente sólido &lt;4 mm → 3; 4–5.9 → 4A; ≥6 → 4B.</li>
            <li>Vidro fosco: &lt;30 mm → 2; ≥30 mm → 3.</li>
          </ul>
          <p className="text-xs text-suave">Simplificado; ver Lung-RADS v2022 para cenários múltiplos/níveis de suspeição adicionais.</p>
        </div>
      </section>

      <ResultadoCalculo resultado={lungRads(e)} onLimpar={() => setE(VAZIO)} referencia="lungRads" />
    </div>
  )
}
