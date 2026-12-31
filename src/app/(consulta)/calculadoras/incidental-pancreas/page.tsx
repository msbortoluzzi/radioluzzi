"use client"

import { useState } from "react"
import { pancreas } from "@/calculos/pancreas"
import ResultadoCalculo from "@/components/resultado-calculo"

type Worrisome = {
  mainDuct: boolean
  muralNodule: boolean
  solid: boolean
  jaundice: boolean
}

const SEM_ALARME: Worrisome = { mainDuct: false, muralNodule: false, solid: false, jaundice: false }

export default function IncidentalPancreasPage() {
  const [diametro, setDiametro] = useState<string>("")
  const [multiplas, setMultiplas] = useState<boolean>(false)
  const [w, setW] = useState<Worrisome>(SEM_ALARME)

  const resultado = pancreas({ diametro, multiplas, alarme: Object.values(w).some(Boolean) })
  const limpar = () => {
    setDiametro("")
    setMultiplas(false)
    setW(SEM_ALARME)
  }

  return (
    <div className="space-y-6 max-w-4xl text-texto">
      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">Cisto pancreático incidental (ACR/consensos)</h1>
        <p className="text-sm text-suave">Simplificado para cistos assintomáticos em exame não dedicado.</p>
      </div>

      <section className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-linha bg-painel p-4 space-y-3 text-sm">
          <div className="space-y-1">
            <p className="font-semibold text-texto">Tamanho e número</p>
            <input
              placeholder="Maior diâmetro (cm)"
              value={diametro}
              onChange={(e) => setDiametro(e.target.value)}
              className="w-full rounded-md border border-linha bg-fundo text-texto px-3 py-2"
            />
            <label className="inline-flex items-center gap-2 text-texto">
              <input type="checkbox" checked={multiplas} onChange={(e) => setMultiplas(e.target.checked)} />
              Múltiplos cistos
            </label>
          </div>

          <div className="space-y-1">
            <p className="font-semibold text-texto">Sinais de alarme</p>
            {[
              { key: "mainDuct", label: "Dilatação do ducto principal" },
              { key: "muralNodule", label: "Nódulo mural" },
              { key: "solid", label: "Componente sólido" },
              { key: "jaundice", label: "Icterícia relacionada" }
            ].map((item) => (
              <label key={item.key} className="inline-flex items-center gap-2 text-texto">
                <input
                  type="checkbox"
                  checked={w[item.key as keyof Worrisome]}
                  onChange={(e) => setW((prev) => ({ ...prev, [item.key]: e.target.checked }))}
                />
                {item.label}
              </label>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-linha bg-painel p-4 space-y-2 text-sm">
          <p className="font-semibold text-texto">Regras resumidas</p>
          <ul className="list-disc pl-5 text-suave text-sm space-y-1.5">
            <li>&lt;1,5 cm sem sinais → imagem em 2 anos; se estável, alta.</li>
            <li>1,5–2,4 cm → RM/MRCP em 1 ano; depois cada 2 anos até 5 anos.</li>
            <li>≥2,5 cm → RM/TC em 6–12m; considerar EUS e avaliação especializada.</li>
            <li>Qualquer sinal de alarme → RM/TC + EUS, discussão multidisciplinar.</li>
          </ul>
          <p className="text-xs text-suave">Simplificado; confirmar diretrizes completas e contexto clínico.</p>
        </div>
      </section>

      <ResultadoCalculo resultado={resultado} onLimpar={limpar} referencia="pancreas" />
    </div>
  )
}
