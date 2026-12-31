import type { ReactNode } from "react"
import { CAMPO } from "@/components/resultado-calculo"

/** Peças repetidas nos formulários das calculadoras. */
export function Selecao<V extends string>({ rotulo, valor, opcoes, onMudar }: {
  rotulo: string
  valor: V
  opcoes: readonly (readonly [V, string])[]
  onMudar: (v: V) => void
}) {
  return (
    <label className="block space-y-1">
      <span className="text-texto">{rotulo}</span>
      <select value={valor} onChange={(ev) => onMudar(ev.target.value as V)} className={CAMPO}>
        {opcoes.map(([v, texto]) => (
          <option key={v} value={v}>{texto}</option>
        ))}
      </select>
    </label>
  )
}

export function Medida({ rotulo, valor, onMudar }: { rotulo: string; valor: string; onMudar: (v: string) => void }) {
  return (
    <label className="block space-y-1">
      <span className="text-texto">{rotulo}</span>
      <input inputMode="decimal" value={valor} onChange={(ev) => onMudar(ev.target.value)} className={CAMPO} />
    </label>
  )
}

export function Caixa({ rotulo, marcado, onMudar }: { rotulo: string; marcado: boolean; onMudar: (v: boolean) => void }) {
  return (
    <label className="flex items-center gap-2 text-texto">
      <input type="checkbox" checked={marcado} onChange={(ev) => onMudar(ev.target.checked)} />
      {rotulo}
    </label>
  )
}

export function Regras({ itens, nota }: { itens: string[]; nota: ReactNode }) {
  return (
    <div className="rounded-lg border border-linha bg-painel p-4 space-y-2 text-sm">
      <p className="font-semibold text-texto">Regras resumidas</p>
      <ul className="list-disc pl-5 text-suave text-sm space-y-1.5">
        {itens.map((i) => <li key={i}>{i}</li>)}
      </ul>
      <p className="text-xs text-suave">{nota}</p>
    </div>
  )
}
