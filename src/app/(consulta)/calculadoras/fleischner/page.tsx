"use client"

import { useState } from "react"
import { fleischner, type EntradaFleischner } from "@/calculos/fleischner"
import ResultadoCalculo from "@/components/resultado-calculo"

const VAZIO: EntradaFleischner = {
  tipo: "",
  diametro: "",
  solido: "",
  altoRisco: false,
}

export default function FleischnerPage() {
  const [e, setE] = useState(VAZIO)
  const mudar = (parte: Partial<EntradaFleischner>) => setE((atual) => ({ ...atual, ...parte }))

  return (
    <div className="space-y-6 max-w-4xl text-texto">
      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">Fleischner 2017</h1>
        <p className="text-sm text-suave">Nódulo pulmonar incidental único, versão simplificada. Ajustar para múltiplos conforme diretriz.</p>
      </div>

      <section className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-linha bg-painel p-4 space-y-3 text-sm">
          <div className="space-y-2">
            <p className="font-semibold text-texto">Tipo e medidas</p>
            <select
              value={e.tipo}
              onChange={(ev) => mudar({ tipo: ev.target.value as EntradaFleischner["tipo"] })}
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
          <label className="inline-flex items-center gap-2 text-texto">
            <input type="checkbox" checked={e.altoRisco} onChange={(ev) => mudar({ altoRisco: ev.target.checked })} />
            Paciente de alto risco (fumante pesado, histórico oncológico)
          </label>
        </div>

        <div className="rounded-lg border border-linha bg-painel p-4 space-y-2 text-sm">
          <p className="font-semibold text-texto">Regras resumidas</p>
          <ul className="list-disc pl-5 text-suave text-sm space-y-1.5">
            <li>Sólido: &lt;6 mm, sem rotina (TC em 12 meses opcional se alto risco); 6–8 mm, TC em 6–12 meses e depois 18–24 meses (considerar, se baixo risco); &gt;8 mm, considerar TC em 3 meses, PET/TC ou biópsia.</li>
            <li>Vidro fosco puro: &lt;6 mm, sem rotina; ≥6 mm, TC em 6–12 meses e, se persistir, a cada 2 anos até 5 anos.</li>
            <li>Part-sólido: &lt;6 mm, sem rotina; ≥6 mm, TC em 3–6 meses e, se persistir com componente sólido &lt;6 mm, TC anual por 5 anos. Componente sólido ≥6 mm é altamente suspeito.</li>
          </ul>
          <p className="text-xs text-suave">Aplicar contexto clínico e avaliação de múltiplos nódulos conforme o documento completo.</p>
        </div>
      </section>

      <ResultadoCalculo resultado={fleischner(e)} onLimpar={() => setE(VAZIO)} referencia="fleischner" />
    </div>
  )
}
