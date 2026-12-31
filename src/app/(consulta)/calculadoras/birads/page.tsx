"use client"

import React, { useState } from "react"
import { achadoVazio, faltamBirads, fraseBirads, sugerirBirads, type AchadoMama, type BiradsCat } from "@/calculos/birads"
import { FaltaPreencher, Referencia } from "@/components/resultado-calculo"

const margensOpcoes = ["circunscritas", "indistintas", "angular", "microlobuladas", "espiculadas", "regulares"]

const Chip: React.FC<{
  active: boolean
  onClick: () => void
  children: React.ReactNode
  title?: string
}> = ({ active, onClick, children, title }) => (
  <button
    type="button"
    onClick={onClick}
    title={title}
    className={`px-3 py-2 text-sm rounded-md border ${
      active ? "bg-marca text-fundo border-marca" : "border-linha text-texto"
    }`}
  >
    {children}
  </button>
)

export default function BiradsPage() {
  const [achados, setAchados] = useState<AchadoMama[]>([achadoVazio()])

  const atualizarAchado = (i: number, patch: Partial<AchadoMama>) => {
    setAchados((prev) => {
      const next = [...prev]
      next[i] = { ...next[i], ...patch }
      return next
    })
  }

  const alternarMargem = (i: number, margem: string) => {
    const atuais = achados[i].margens
    atualizarAchado(i, { margens: atuais.includes(margem) ? atuais.filter((m) => m !== margem) : [...atuais, margem] })
  }

  const remover = (i: number) => {
    setAchados((prev) => prev.filter((_, idx) => idx !== i))
  }

  const copiarTudo = () => {
    const texto = achados.map((a) => fraseBirads(a)).join("\n")
    void navigator.clipboard.writeText(texto)
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">BIRADS - mamografia/US</h1>
        <p className="text-sm text-suave">Monte achados de mama e gere BI-RADS rapidamente.</p>
      </div>

      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setAchados((prev) => [...prev, achadoVazio()])}
          className="px-4 py-2 rounded-md border border-linha text-texto"
        >
          + Adicionar achado
        </button>
        <button
          onClick={() => setAchados([achadoVazio()])}
          className="px-4 py-2 rounded-md border border-linha text-texto"
        >
          Limpar
        </button>
      </div>

      {achados.map((a, idx) => {
        const sugestao = sugerirBirads(a)
        const frase = fraseBirads(a)
        return (
          <div key={idx} className="border border-linha bg-painel rounded-lg p-4 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-texto">Achado {idx + 1}</h3>
              <button
                onClick={() => remover(idx)}
                className="text-xs text-red-400 hover:text-red-200 px-3 py-1 rounded-md border border-linha"
              >
                Remover
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
              <select
                value={a.tipo}
                onChange={(e) => {
                  const tipo = e.target.value as AchadoMama["tipo"]
                  // "Anecoico" só existe para cisto.
                  atualizarAchado(idx, tipo === "nódulo" && a.ecogenicidade === "anecoico" ? { tipo, ecogenicidade: "" } : { tipo })
                }}
                className="rounded-md border border-linha bg-fundo text-texto px-3 py-2"
              >
                <option value="nódulo">Nódulo</option>
                <option value="cisto">Cisto</option>
              </select>
              <input
                placeholder="Mama (D/E)"
                value={a.mama}
                onChange={(e) => atualizarAchado(idx, { mama: e.target.value })}
                className="rounded-md border border-linha bg-fundo text-texto px-3 py-2"
              />
              <input
                placeholder="Relógio (ex: 4h)"
                value={a.hora}
                onChange={(e) => atualizarAchado(idx, { hora: e.target.value })}
                className="rounded-md border border-linha bg-fundo text-texto px-3 py-2"
              />
              <input
                placeholder="Distância pele (cm)"
                value={a.distPele}
                onChange={(e) => atualizarAchado(idx, { distPele: e.target.value })}
                className="rounded-md border border-linha bg-fundo text-texto px-3 py-2"
              />
              <input
                placeholder="Distância papila (cm)"
                value={a.distPapila}
                onChange={(e) => atualizarAchado(idx, { distPapila: e.target.value })}
                className="rounded-md border border-linha bg-fundo text-texto px-3 py-2"
              />
              {a.medidas.map((m, i) => (
                <input
                  key={i}
                  placeholder={`Medida ${i + 1} (cm)`}
                  value={m}
                  onChange={(e) => {
                    const med = [...a.medidas]
                    med[i] = e.target.value
                    atualizarAchado(idx, { medidas: med })
                  }}
                  className="rounded-md border border-linha bg-fundo text-texto px-3 py-2"
                />
              ))}
            </div>

            <div className="space-y-2">
              <p className="text-xs text-suave">Forma / Orientação</p>
              <div className="flex flex-wrap gap-2">
                {["oval", "redonda", "irregular"].map((f) => (
                  <Chip key={f} active={a.forma === f} onClick={() => atualizarAchado(idx, { forma: f })}>
                    {f}
                  </Chip>
                ))}
                {["paralela", "não paralela"].map((o) => (
                  <Chip key={o} active={a.orientacao === o} onClick={() => atualizarAchado(idx, { orientacao: o })}>
                    {o}
                  </Chip>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs text-suave">Margens</p>
              <div className="flex flex-wrap gap-2">
                {margensOpcoes.map((m) => (
                  <Chip key={m} active={a.margens.includes(m)} onClick={() => alternarMargem(idx, m)}>
                    {m}
                  </Chip>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs text-suave">Ecogenicidade / acústica / calcificações</p>
              <div className="flex flex-wrap gap-2">
                {[...(a.tipo === "cisto" ? ["anecoico"] : []), "isoecogênico", "hipoecoico", "hiperecogênico", "heterogêneo", "complexo"].map((e) => (
                  <Chip key={e} active={a.ecogenicidade === e} onClick={() => atualizarAchado(idx, { ecogenicidade: e })}>
                    {e}
                  </Chip>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {["sem alterações acústicas posteriores", "reforço", "atenuação", "misto"].map((e) => (
                  <Chip key={e} active={a.acustica === e} onClick={() => atualizarAchado(idx, { acustica: e })}>
                    {e}
                  </Chip>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {["sem calcificações", "microcalcificações", "macrocalcificações", "calcificações ductais"].map((c) => (
                  <Chip key={c} active={a.calcificacoes === c} onClick={() => atualizarAchado(idx, { calcificacoes: c })}>
                    {c}
                  </Chip>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs text-suave">Observação / mamografia</p>
              <div className="flex flex-wrap gap-2">
                {["estável", "novo", "em crescimento"].map((o) => (
                  <Chip key={o} active={a.observacao === o} onClick={() => atualizarAchado(idx, { observacao: o })}>
                    {o}
                  </Chip>
                ))}
              </div>
              <input
                placeholder="Correlação mamográfica (opcional)"
                value={a.correlacaoMammo}
                onChange={(e) => atualizarAchado(idx, { correlacaoMammo: e.target.value })}
                className="rounded-md border border-linha bg-fundo text-texto px-3 py-2 w-full text-sm"
              />
            </div>

            <div className="space-y-2">
              <p className="text-xs text-suave">Achados associados / axila</p>
              <div className="flex flex-wrap gap-2">
                {[
                  { key: "lnSus", label: "Linfonodo suspeito" },
                  { key: "distorcao", label: "Distorção arquitetural" },
                  { key: "espDuctal", label: "Espessamento ductal" }
                ].map((flag) => (
                  <Chip
                    key={flag.key}
                    active={a.associados[flag.key as keyof AchadoMama["associados"]]}
                    onClick={() =>
                      atualizarAchado(idx, {
                        associados: {
                          ...a.associados,
                          [flag.key]: !a.associados[flag.key as keyof AchadoMama["associados"]]
                        }
                      })
                    }
                  >
                    {flag.label}
                  </Chip>
                ))}
                {[
                  { key: "cortical", label: "Axila cortical" },
                  { key: "hilo", label: "Axila sem hilo" },
                  { key: "arredondado", label: "Axila arredondado" }
                ].map((flag) => (
                  <Chip
                    key={flag.key}
                    active={a.axila[flag.key as keyof AchadoMama["axila"]]}
                    onClick={() =>
                      atualizarAchado(idx, {
                        axila: {
                          ...a.axila,
                          [flag.key]: !a.axila[flag.key as keyof AchadoMama["axila"]]
                        }
                      })
                    }
                  >
                    {flag.label}
                  </Chip>
                ))}
              </div>
            </div>

            {!sugestao && !a.birads && faltamBirads(a).length > 0 && <FaltaPreencher campos={faltamBirads(a)} />}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
              <div className="space-y-1">
                <p className="text-xs text-suave">Sugestão automática</p>
                <div className="px-3 py-2 rounded-md border border-linha text-sm text-texto">{sugestao ? `BI-RADS ${sugestao}` : "—"}</div>
                {sugestao === "4" && <p className="text-xs text-suave">Há achado suspeito. Defina A, B, C ou 5 ao lado.</p>}
                {!sugestao && !faltamBirads(a).length && <p className="text-xs text-suave">Fora do padrão típico: defina a categoria ao lado.</p>}
              </div>
              <div className="space-y-1">
                <label className="text-xs text-suave">Definir BI-RADS</label>
                <select
                  value={a.birads}
                  onChange={(e) => atualizarAchado(idx, { birads: e.target.value as BiradsCat })}
                  className="rounded-md border border-linha bg-fundo text-texto px-3 py-2 text-sm"
                >
                  {["", "0", "2", "3", "4", "4A", "4B", "4C", "5"].map((c) => (
                    <option key={c} value={c}>
                      {c === "" ? "Usar sugestão" : `BI-RADS ${c}`}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <p className="text-xs text-suave">Pré-laudo</p>
              <textarea
                value={frase}
                onChange={(e) => atualizarAchado(idx, { texto: e.target.value })}
                className="w-full rounded-md border border-linha bg-fundo text-texto px-3 py-2 text-sm min-h-[120px]"
              />
            </div>
          </div>
        )
      })}

      {achados.length > 0 && (
        <div className="border border-linha rounded-md bg-painel p-4 space-y-2">
          <h3 className="text-sm font-semibold text-texto">Copiar todas as frases</h3>
          <button
            onClick={copiarTudo}
            className="px-4 py-2 rounded-md bg-marca text-fundo text-sm hover:bg-marca/85"
          >
            Copiar tudo
          </button>
        </div>
      )}

      <div className="text-xs text-suave space-y-1">
        <p>Sugestão para ultrassom: 2 = cisto simples; 3 = nódulo oval, paralelo, circunscrito, iso ou hipoecoico; 4 = qualquer achado suspeito.</p>
        <p>Não há soma de pontos. A subdivisão do 4 e a categoria 5 são do radiologista.</p>
      </div>
      <Referencia id="birads" />
    </div>
  )
}
