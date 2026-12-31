'use client'

import { useMemo, useState } from 'react'
import { egfr, type Sexo } from '@/calculos/medidas'
import { Referencia } from '@/components/resultado-calculo'

export default function GfrContrastePage() {
  const [creatinina, setCreatinina] = useState('')
  const [idade, setIdade] = useState('')
  const [sexo, setSexo] = useState<Sexo | ''>('')

  const taxa = egfr(creatinina, idade, sexo)

  const risco = useMemo(() => {
    if (taxa === null) return { nivel: 'Informe dados', plano: 'Preencha creatinina, idade e sexo.' }
    if (taxa >= 60) return { nivel: 'Baixo', plano: 'Risco baixo para nefropatia por contraste. Proceder conforme rotina.' }
    if (taxa >= 30) return { nivel: 'Moderado', plano: 'Avaliar hidratação, limitar dose; considerar profilaxia conforme protocolo local.' }
    return { nivel: 'Alto', plano: 'Evitar contraste iodado se possível; discutir benefícios/risco, hidratação e alternativa de imagem.' }
  }, [taxa])

  return (
    <div className="space-y-6 max-w-4xl text-texto">
      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">eGFR para contraste (CKD-EPI 2021)</h1>
        <p className="text-sm text-suave">Entrada: creatinina (mg/dL), idade e sexo. Saída: mL/min/1,73 m².</p>
      </div>

      <section className="rounded-lg border border-linha bg-painel p-4 space-y-3 text-sm">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="space-y-1">
            <span className="text-texto">Creatinina (mg/dL)</span>
            <input
              value={creatinina}
              onChange={(e) => setCreatinina(e.target.value)}
              className="w-full rounded-md border border-linha bg-fundo text-texto px-3 py-2"
              placeholder="Ex.: 1.0"
            />
          </label>
          <label className="space-y-1">
            <span className="text-texto">Idade (anos)</span>
            <input
              value={idade}
              onChange={(e) => setIdade(e.target.value.replace(/[^0-9]/g, ''))}
              className="w-full rounded-md border border-linha bg-fundo text-texto px-3 py-2"
              placeholder="Ex.: 65"
            />
          </label>
          <label className="space-y-1">
            <span className="text-texto">Sexo</span>
            <select
              value={sexo}
              onChange={(e) => setSexo(e.target.value as Sexo | '')}
              className="w-full rounded-md border border-linha bg-fundo text-texto px-3 py-2"
            >
              <option value="">Escolha…</option>
              <option value="F">Feminino</option>
              <option value="M">Masculino</option>
            </select>
          </label>
        </div>

        <div className="text-sm text-texto">
          <p>eGFR: {taxa !== null ? `${taxa.toFixed(1)} mL/min/1,73 m²` : '—'}</p>
          <p className="text-xs text-suave">Fórmula CKD-EPI 2021 (sem raça). Usar valores laboratoriais confiáveis.</p>
        </div>
      </section>

      <section className="rounded-lg border border-linha bg-painel p-4 space-y-2 text-sm">
        <p className="font-semibold text-texto">Risco para contraste iodado</p>
        <p className="text-sm text-texto">{risco.nivel}</p>
        <p className="text-sm text-texto">{risco.plano}</p>
        <p className="text-xs text-suave">Seguir protocolo institucional de profilaxia/hidratação e considerar contraste iso/baixa osmolaridade.</p>
        <Referencia id="contraste" />
      </section>
    </div>
  )
}
