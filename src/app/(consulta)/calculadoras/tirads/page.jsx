"use client"

import { useState } from "react"
import { FOCOS, OPCOES, tirads } from "@/calculos/tirads"
import ResultadoCalculo from "@/components/resultado-calculo"

const VAZIO = {
  composicao: null,
  ecogenicidade: null,
  margens: null,
  forma: null,
  focos: {},
  tamanho: "",
  lobo: "",
  istmo: "",
  observacao: ""
}

const Card = ({ title, children }) => (
  <div className="rounded-lg border border-linha bg-painel p-4 space-y-2">
    <p className="text-sm font-semibold text-texto">{title}</p>
    {children}
  </div>
)

const Chip = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    className={`px-3 py-2 text-sm rounded-md border ${
      active ? "bg-marca text-fundo border-marca" : "border-linha text-texto"
    }`}
  >
    {children}
  </button>
)

export default function TiradsPage() {
  const [selecoes, setSelecoes] = useState(VAZIO)

  const toggleFoco = (key) => {
    setSelecoes((prev) => ({
      ...prev,
      focos: { ...prev.focos, [key]: !prev.focos[key] }
    }))
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">TI-RADS</h1>
        <p className="text-sm text-suave">Some pontos, veja a categoria e conduta sugerida.</p>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <Card title="Composição">
          <div className="flex flex-wrap gap-2">
            {OPCOES.composicao.map((o) => (
              <Chip key={o.label} active={selecoes.composicao?.label === o.label} onClick={() => setSelecoes((p) => ({ ...p, composicao: o }))}>
                {o.label}
              </Chip>
            ))}
          </div>
        </Card>

        <Card title="Ecogenicidade">
          <div className="flex flex-wrap gap-2">
            {OPCOES.ecogenicidade.map((o) => (
              <Chip key={o.label} active={selecoes.ecogenicidade?.label === o.label} onClick={() => setSelecoes((p) => ({ ...p, ecogenicidade: o }))}>
                {o.label}
              </Chip>
            ))}
          </div>
        </Card>

        <Card title="Margens">
          <div className="flex flex-wrap gap-2">
            {OPCOES.margens.map((o) => (
              <Chip key={o.label} active={selecoes.margens?.label === o.label} onClick={() => setSelecoes((p) => ({ ...p, margens: o }))}>
                {o.label}
              </Chip>
            ))}
          </div>
        </Card>

        <Card title="Forma">
          <div className="flex flex-wrap gap-2">
            {OPCOES.forma.map((o) => (
              <Chip key={o.label} active={selecoes.forma?.label === o.label} onClick={() => setSelecoes((p) => ({ ...p, forma: o }))}>
                {o.label}
              </Chip>
            ))}
          </div>
        </Card>

        <Card title="Focos ecogênicos">
          <div className="flex flex-wrap gap-2">
            {FOCOS.map((f) => (
              <Chip key={f.key} active={!!selecoes.focos[f.key]} onClick={() => toggleFoco(f.key)}>
                {f.label}
              </Chip>
            ))}
          </div>
        </Card>

        <Card title="Localização e tamanho">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
            <input
              placeholder="Lobo (D/E)"
              value={selecoes.lobo}
              onChange={(e) => setSelecoes((p) => ({ ...p, lobo: e.target.value }))}
              className="rounded-md border border-linha bg-fundo text-texto px-3 py-2"
            />
            <input
              placeholder="Istmo (sim/não)"
              value={selecoes.istmo}
              onChange={(e) => setSelecoes((p) => ({ ...p, istmo: e.target.value }))}
              className="rounded-md border border-linha bg-fundo text-texto px-3 py-2"
            />
            <input
              placeholder="Tamanho (cm)"
              value={selecoes.tamanho}
              onChange={(e) => setSelecoes((p) => ({ ...p, tamanho: e.target.value }))}
              className="rounded-md border border-linha bg-fundo text-texto px-3 py-2"
            />
          </div>
          <input
            placeholder="Observação (opcional)"
            value={selecoes.observacao}
            onChange={(e) => setSelecoes((p) => ({ ...p, observacao: e.target.value }))}
            className="rounded-md border border-linha bg-fundo text-texto px-3 py-2 text-sm w-full"
          />
        </Card>
      </div>

      <ResultadoCalculo resultado={tirads(selecoes)} onLimpar={() => setSelecoes(VAZIO)} referencia="tirads" />
    </div>
  )
}
