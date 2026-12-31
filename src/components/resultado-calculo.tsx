"use client"

import { REFERENCIAS } from "@/calculos/referencias"
import type { Resultado } from "@/calculos/base"

export const CAMPO = "w-full rounded-md border border-linha bg-fundo text-texto px-3 py-2"

export function FaltaPreencher({ campos }: { campos: string[] }) {
  return (
    <p role="status" className="text-sm text-suave">
      Falta preencher: <span className="text-texto">{campos.join(", ")}</span>.
    </p>
  )
}

/** Link da diretriz da página, para conferir a regra. */
export function Referencia({ id }: { id: keyof typeof REFERENCIAS }) {
  const { nome, url } = REFERENCIAS[id]
  return (
    <p className="text-xs text-suave">
      Confira na referência:{" "}
      <a href={url} target="_blank" rel="noreferrer" className="underline hover:text-texto">
        {nome}
      </a>
    </p>
  )
}

/** Categoria, conduta e pré-laudo. Com campo faltando, mostra só o que falta e não deixa copiar. */
export default function ResultadoCalculo({
  resultado,
  onLimpar,
  referencia,
}: {
  resultado: Resultado
  onLimpar: () => void
  referencia: keyof typeof REFERENCIAS
}) {
  const { faltam, rotulos, laudo } = resultado
  const pronto = faltam.length === 0
  return (
    <section className="rounded-lg border border-linha bg-painel p-4 space-y-3">
      {pronto ? (
        <>
          <div className="flex flex-wrap items-center gap-3 text-sm text-texto">
            {rotulos.map((r) => (
              <span key={r} className="px-3 py-1 rounded-md border border-linha">{r}</span>
            ))}
          </div>
          <label className="block space-y-1">
            <span className="text-xs text-suave">Pré-laudo</span>
            <textarea value={laudo} readOnly className={`${CAMPO} min-h-[120px] text-sm`} />
          </label>
        </>
      ) : (
        <FaltaPreencher campos={faltam} />
      )}
      <div className="flex gap-2">
        <button
          onClick={() => void navigator.clipboard.writeText(laudo)}
          disabled={!pronto}
          className="px-4 py-2 rounded-md bg-marca text-fundo text-sm hover:bg-marca/85 disabled:opacity-40"
        >
          Copiar
        </button>
        <button onClick={onLimpar} className="px-4 py-2 rounded-md border border-linha text-texto text-sm">
          Limpar
        </button>
      </div>
      <Referencia id={referencia} />
    </section>
  )
}
