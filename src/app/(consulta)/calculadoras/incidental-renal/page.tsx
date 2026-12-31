"use client"

import { useState } from "react"
import { massaRenal, type EntradaMassaRenal } from "@/calculos/massa-renal"
import ResultadoCalculo from "@/components/resultado-calculo"

const VAZIO: EntradaMassaRenal = {
  tipo: "",
  realce: "",
  tamanho: "",
  trombose: false,
  metastatico: false,
}

export default function IncidentalRenalPage() {
  const [e, setE] = useState(VAZIO)
  const mudar = (parte: Partial<EntradaMassaRenal>) => setE((atual) => ({ ...atual, ...parte }))

  return (
    <div className="space-y-6 max-w-4xl text-texto">
      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">Massa renal incidental (ACR)</h1>
        <p className="text-sm text-suave">Simplificado para achados incidentais em TC/RM/US.</p>
      </div>

      <section className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-linha bg-painel p-4 space-y-3 text-sm">
          <div className="space-y-1">
            <p className="font-semibold text-texto">Tipo e realce</p>
            <select
              value={e.tipo}
              onChange={(ev) => mudar({ tipo: ev.target.value as EntradaMassaRenal["tipo"] })}
              className="w-full rounded-md border border-linha bg-fundo text-texto px-3 py-2"
            >
              <option value="">Tipo da lesão…</option>
              <option value="indeterminado">Indeterminado</option>
              <option value="cisto">Cisto</option>
              <option value="solido">Sólido</option>
            </select>
            <select
              aria-label="Realce"
              value={e.realce}
              onChange={(ev) => mudar({ realce: ev.target.value as EntradaMassaRenal["realce"] })}
              className="w-full rounded-md border border-linha bg-fundo text-texto px-3 py-2"
            >
              <option value="">Realce…</option>
              <option value="sim">Com realce perceptível</option>
              <option value="nao">Sem realce</option>
            </select>
          </div>

          <div className="space-y-1">
            <p className="font-semibold text-texto">Tamanho / bandeiras</p>
            <input
              placeholder="Maior diâmetro (cm)"
              value={e.tamanho}
              onChange={(ev) => mudar({ tamanho: ev.target.value })}
              className="w-full rounded-md border border-linha bg-fundo text-texto px-3 py-2"
            />
            <label className="inline-flex items-center gap-2 text-texto">
              <input type="checkbox" checked={e.trombose} onChange={(ev) => mudar({ trombose: ev.target.checked })} />
              Trombo em veia renal/VCI
            </label>
            <label className="inline-flex items-center gap-2 text-texto">
              <input type="checkbox" checked={e.metastatico} onChange={(ev) => mudar({ metastatico: ev.target.checked })} />
              Paciente oncológico (metástase possível)
            </label>
          </div>
        </div>

        <div className="rounded-lg border border-linha bg-painel p-4 space-y-2 text-sm">
          <p className="font-semibold text-texto">Regras resumidas</p>
          <ul className="list-disc pl-5 text-suave text-sm space-y-1.5">
            <li>Cisto simples: sem seguimento.</li>
            <li>Sólido &lt;1 cm: TC/RM 6–12m; 1–2 cm: caracterizar (RM/TC) e seguir vs. biópsia; 2–4 cm: urologia (parcial/biópsia); &gt;4 cm: onco-urologia.</li>
            <li>Contexto oncológico ou trombo: estadiar/encaminhar.</li>
          </ul>
          <p className="text-xs text-suave">Simplificado; use critérios Bosniak para cistos complexos e fases multiparamétricas para sólidos.</p>
        </div>
      </section>

      <ResultadoCalculo resultado={massaRenal(e)} onLimpar={() => setE(VAZIO)} referencia="massaRenal" />
    </div>
  )
}
